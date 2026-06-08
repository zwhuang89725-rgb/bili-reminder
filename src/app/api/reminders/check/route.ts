import { auth } from "@/lib/auth"
import { checkAndGenerateReminders } from "@/lib/reminders"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const reminders = await checkAndGenerateReminders(session.user.id)

  return NextResponse.json({ count: reminders.length, reminders })
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const logs = await prisma.reminderLog.findMany({
    where: { userId: session.user.id },
    orderBy: { sentAt: "desc" },
    take: 50,
    include: {
      video: { select: { title: true, bvid: true, cover: true, creatorName: true } },
    },
  })

  return NextResponse.json({ reminders: logs })
}
