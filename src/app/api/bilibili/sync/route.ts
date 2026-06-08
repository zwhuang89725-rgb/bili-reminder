import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { BilibiliClient } from "@/lib/bilibili/client"
import { NextResponse } from "next/server"

export async function POST() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未登录" }, { status: 401 })
  }

  try {
    const account = await prisma.bilibiliAccount.findUnique({ where: { id: session.user.id } })
    if (!account) {
      return NextResponse.json({ error: "未绑定B站账号" }, { status: 400 })
    }

    const client = new BilibiliClient(account.sessdataEncrypted, account.biliJctEncrypted || "")

    // 1. Sync favorite folders
    const folders = await client.getFavoriteFolders()
    for (const folder of folders) {
      await prisma.favoriteFolder.upsert({
        where: { id: String(folder.id) },
        create: {
          id: String(folder.id),
          bilibiliAccountId: account.id,
          folderId: String(folder.id),
          title: folder.title,
          cover: folder.cover,
          videoCount: folder.media_count,
        },
        update: {
          title: folder.title,
          cover: folder.cover,
          videoCount: folder.media_count,
          lastSyncAt: new Date(),
        },
      })

      // Sync videos in folder
      let page = 1
      let hasMore = true
      while (hasMore) {
        const data = await client.getFavoriteVideos(folder.id, page)
        if (!data.medias?.length) break

        for (const v of data.medias) {
          await prisma.video.upsert({
            where: { id: v.bvid },
            create: {
              id: v.bvid,
              userId: session.user.id,
              bilibiliAccountId: account.id,
              folderId: String(folder.id),
              bvid: v.bvid,
              aid: String(v.id),
              title: v.title,
              cover: v.cover,
              duration: v.duration,
              creatorName: v.owner.name,
              creatorMid: String(v.owner.mid),
              source: "favorite",
              collectedAt: new Date(v.ctime * 1000),
            },
            update: {
              title: v.title,
              cover: v.cover,
              duration: v.duration,
              creatorName: v.owner.name,
              creatorMid: String(v.owner.mid),
            },
          })
        }

        hasMore = data.has_more
        page++
      }
    }

    // 2. Sync watch later
    try {
      const watchLater = await client.getWatchLater()
      for (const v of watchLater) {
        await prisma.video.upsert({
          where: { id: v.bvid },
          create: {
            id: v.bvid,
            userId: session.user.id,
            bilibiliAccountId: account.id,
            bvid: v.bvid,
            aid: String(v.id),
            title: v.title,
            cover: v.pic,
            duration: v.duration,
            creatorName: v.owner.name,
            creatorMid: String(v.owner.mid),
            source: "watch_later",
            collectedAt: new Date(v.ctime * 1000),
          },
          update: {
            title: v.title,
            cover: v.pic,
            duration: v.duration,
            creatorName: v.owner.name,
            creatorMid: String(v.owner.mid),
          },
        })
      }
    } catch {
      // watch later may fail silently
    }

    // 3. Sync followed creators
    try {
      const following = await client.getFollowings()
      for (const f of following.list) {
        await prisma.followedCreator.upsert({
          where: { id: String(f.mid) },
          create: {
            id: String(f.mid),
            userId: session.user.id,
            bilibiliAccountId: account.id,
            mid: String(f.mid),
            name: f.uname,
            avatar: f.face,
            followedAt: new Date(f.mtime * 1000),
          },
          update: {
            name: f.uname,
            avatar: f.face,
            lastCheckedAt: new Date(),
          },
        })
      }
    } catch {
      // followings may fail silently
    }

    await prisma.bilibiliAccount.update({
      where: { id: account.id },
      data: { lastSyncAt: new Date() },
    })

    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "同步失败" }, { status: 500 })
  }
}
