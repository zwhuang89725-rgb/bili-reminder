import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") || ""
  const source = searchParams.get("source") || ""
  const status = searchParams.get("status") || ""

  const where: Record<string, unknown> = { userId: session.user.id }

  if (q) {
    where.OR = [
      { title: { contains: q } },
      { creatorName: { contains: q } },
    ]
  }

  if (source) where.source = source
  if (status) where.status = status

  const videos = await prisma.video.findMany({
    where: where as any,
    orderBy: { collectedAt: "desc" },
  })

  return NextResponse.json({ videos })
}
