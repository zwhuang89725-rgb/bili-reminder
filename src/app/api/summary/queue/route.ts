import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const videos = await prisma.video.findMany({
    where: {
      userId: session.user.id,
      summaryStatus: "pending",
    },
    take: 20,
  })

  let queued = 0
  for (const v of videos) {
    const exists = await prisma.summaryQueue.findUnique({ where: { videoId: v.id } })
    if (!exists) {
      const daysSince = Math.floor(
        (Date.now() - new Date(v.collectedAt).getTime()) / (1000 * 60 * 60 * 24)
      )
      await prisma.summaryQueue.create({
        data: {
          videoId: v.id,
          priority: Math.max(1, 10 - Math.floor(daysSince / 30)),
        },
      })
      queued++
    }
  }

  return NextResponse.json({ queued })
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const queue = await prisma.summaryQueue.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { video: { select: { title: true, bvid: true, summaryStatus: true, userId: true } } },
  })

  const userId = session.user!.id
  const filtered = queue.filter((q) => q.video?.userId === userId)

  return NextResponse.json({ queue: filtered })
}
