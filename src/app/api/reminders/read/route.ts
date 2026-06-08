import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const { id } = await req.json()
  if (!id) {
    return NextResponse.json({ error: "缺少 id" }, { status: 400 })
  }

  await prisma.reminderLog.update({
    where: { id },
    data: { read: true },
  })

  return NextResponse.json({ success: true })
}
