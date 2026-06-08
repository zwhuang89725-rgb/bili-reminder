import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { BilibiliClient } from "@/lib/bilibili/client"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  try {
    const { sessdata, biliJct } = await req.json()

    if (!sessdata) {
      return NextResponse.json({ error: "SESSDATA 不能为空" }, { status: 400 })
    }

    const client = new BilibiliClient(sessdata, biliJct || "")
    const userInfo = await client.getUserInfo()

    await prisma.bilibiliAccount.upsert({
      where: { id: session.user.id },
      create: {
        userId: session.user.id,
        mid: userInfo.mid,
        nickname: userInfo.name,
        avatar: userInfo.face,
        sessdataEncrypted: sessdata,
        biliJctEncrypted: biliJct || "",
        buvid3Encrypted: "",
      },
      update: {
        mid: userInfo.mid,
        nickname: userInfo.name,
        avatar: userInfo.face,
        sessdataEncrypted: sessdata,
        biliJctEncrypted: biliJct || "",
      },
    })

    return NextResponse.json({ success: true, user: userInfo })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "绑定失败" }, { status: 500 })
  }
}
