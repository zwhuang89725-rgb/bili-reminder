async function callTongyi(subtitle: string, title: string): Promise<string | null> {
  const apiKey = process.env.TONGYI_API_KEY
  if (!apiKey) return null

  const prompt = `请总结以下B站视频的字幕内容，输出JSON格式（不要其他文字）：
{
  "one_line": "一句话概括",
  "key_points": [{"timestamp": "MM:SS", "content": "要点"}],
  "difficulty": "入门级|进阶级|高级",
  "is_worth_watching": true/false,
  "reason": "理由"
}

视频标题：${title}
字幕内容：${subtitle.substring(0, 8000)}`

  try {
    const res = await fetch(
      "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "qwen-plus",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.3,
        }),
      }
    )
    const data = await res.json()
    return data.choices?.[0]?.message?.content || null
  } catch {
    return null
  }
}

async function callDeepSeek(subtitle: string, title: string): Promise<string | null> {
  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) return null

  const prompt = `请总结以下B站视频的字幕内容，输出JSON格式（不要其他文字）：
{
  "one_line": "一句话概括",
  "key_points": [{"timestamp": "MM:SS", "content": "要点"}],
  "difficulty": "入门级|进阶级|高级",
  "is_worth_watching": true/false,
  "reason": "理由"
}

视频标题：${title}
字幕内容：${subtitle.substring(0, 8000)}`

  try {
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
      }),
    })
    const data = await res.json()
    return data.choices?.[0]?.message?.content || null
  } catch {
    return null
  }
}

export async function generateSummary(subtitle: string, title: string): Promise<{
  summary: string | null
  source: "tongyi" | "deepseek" | null
}> {
  let result = await callTongyi(subtitle, title)
  if (result) return { summary: result, source: "tongyi" }

  result = await callDeepSeek(subtitle, title)
  if (result) return { summary: result, source: "deepseek" }

  return { summary: null, source: null }
}

export async function processSummaryQueue() {
  const { prisma } = await import("./prisma")
  const { BilibiliClient } = await import("./bilibili/client")

  const queueItem = await prisma.summaryQueue.findFirst({
    where: { status: "pending" },
    orderBy: [{ priority: "asc" }, { createdAt: "asc" }],
    include: { video: true },
  })

  if (!queueItem) return null

  await prisma.summaryQueue.update({
    where: { id: queueItem.id },
    data: { status: "processing" },
  })

  try {
    const account = await prisma.bilibiliAccount.findFirst({
      where: { userId: queueItem.video.userId },
    })

    let subtitle = queueItem.video.subtitleText

    if (!subtitle && account) {
      const client = new BilibiliClient(
        account.sessdataEncrypted,
        account.biliJctEncrypted || ""
      )

      if (queueItem.video.aid) {
        subtitle = await client.getVideoSubtitle(
          queueItem.video.bvid,
          parseInt(queueItem.video.aid)
        )
      }
    }

    if (subtitle) {
      const result = await generateSummary(subtitle, queueItem.video.title)

      await prisma.video.update({
        where: { id: queueItem.video.id },
        data: {
          subtitleText: subtitle,
          aiSummary: result.summary,
          summaryStatus: result.summary ? "done" : "failed",
          summaryGeneratedAt: new Date(),
        },
      })
    } else {
      await prisma.video.update({
        where: { id: queueItem.video.id },
        data: { summaryStatus: "failed" },
      })
    }
  } catch {
    await prisma.video.update({
      where: { id: queueItem.video.id },
      data: { summaryStatus: "failed" },
    })
  }

  await prisma.summaryQueue.update({
    where: { id: queueItem.id },
    data: { status: "done" },
  })

  return queueItem
}
