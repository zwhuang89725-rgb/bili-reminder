const reminderTemplates = [
  {
    daysMin: 0,
    daysMax: 2,
    messages: [
      "刚收藏不久，还记得它吗？趁热打铁看看吧 🎯",
    ],
  },
  {
    daysMin: 3,
    daysMax: 6,
    messages: [
      "这个视频已经等你 {days} 天啦，还在等什么？",
      "收藏了 {days} 天，当初的心动还在吗？",
    ],
  },
  {
    daysMin: 7,
    daysMax: 13,
    messages: [
      "一周了！这个视频在收藏夹里都落灰了 🫣",
      "{days} 天了，你收藏它的时候一定很想学吧？",
    ],
  },
  {
    daysMin: 14,
    daysMax: 29,
    messages: [
      "已经 {days} 天了……再不看就要被新收藏挤到后面了 😢",
      "它在你收藏夹里躺了 {days} 天，要不要翻个牌子？",
    ],
  },
  {
    daysMin: 30,
    daysMax: 89,
    messages: [
      "{days} 天！它已经等你一个多月了，今天花15分钟看看？",
      "收藏了 {days} 天，你确定还记得它讲的是什么吗？🤔",
    ],
  },
  {
    daysMin: 90,
    daysMax: 179,
    messages: [
      "三个月了……它在收藏夹里都快长蘑菇了！🍄",
      "已收藏 {days} 天，再不看真的要忘了当初为什么收藏了",
    ],
  },
  {
    daysMin: 180,
    daysMax: Infinity,
    messages: [
      "半年了！！你对它做了什么 😱 快去看看吧！",
      "已经 {days} 天了，这份收藏值得被重新打开",
    ],
  },
]

function getTemplate(days: number) {
  return reminderTemplates.find((t) => days >= t.daysMin && days <= t.daysMax) || reminderTemplates[reminderTemplates.length - 1]
}

export function generateReminderMessage(title: string, days: number): string {
  const template = getTemplate(days)
  const msg = template.messages[Math.floor(Math.random() * template.messages.length)]
  return `「${title}」${msg.replace(/\{days\}/g, String(days))}`
}

export function getReminderType(days: number): string {
  if (days <= 2) return "days_0"
  if (days <= 6) return "days_3"
  if (days <= 13) return "days_7"
  if (days <= 29) return "days_14"
  if (days <= 89) return "days_30"
  if (days <= 179) return "days_90"
  return "days_180"
}

export async function checkAndGenerateReminders(userId: string) {
  const { prisma } = await import("./prisma")

  const videos = await prisma.video.findMany({
    where: { userId, status: "unwatched" },
  })

  const reminders: { userId: string; videoId: string; type: string; message: string }[] = []

  for (const video of videos) {
    const daysSince = Math.floor(
      (Date.now() - new Date(video.collectedAt).getTime()) / (1000 * 60 * 60 * 24)
    )

    const type = getReminderType(daysSince)

    const existing = await prisma.reminderLog.findFirst({
      where: { userId, videoId: video.id, type },
    })

    if (existing) continue

    reminders.push({
      userId,
      videoId: video.id,
      type,
      message: generateReminderMessage(video.title, daysSince),
    })
  }

  if (reminders.length > 0) {
    await prisma.reminderLog.createMany({ data: reminders })
  }

  return reminders
}
