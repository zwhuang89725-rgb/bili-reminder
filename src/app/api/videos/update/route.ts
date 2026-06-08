import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const { videoId, status, notes, userRating } = await req.json()

  const video = await prisma.video.findFirst({
    where: { id: videoId, userId: session.user.id },
  })

  if (!video) {
    return NextResponse.json({ error: "视频不存在" }, { status: 404 })
  }

  const data: Record<string, unknown> = {}
  if (status) data.status = status
  if (notes !== undefined) data.notes = notes
  if (userRating !== undefined) data.userRating = userRating

  await prisma.video.update({
    where: { id: videoId },
    data,
  })

  return NextResponse.json({ success: true })
}
