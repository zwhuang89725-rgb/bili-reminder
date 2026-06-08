import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { VideosClient } from "./VideosClient"

export default async function VideosPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const rawVideos = await prisma.video.findMany({
    where: { userId: session.user.id },
    orderBy: { collectedAt: "desc" },
  })

  const videos = rawVideos.map((v) => ({
    ...v,
    collectedAt: v.collectedAt.toISOString(),
    createdAt: v.createdAt.toISOString(),
    updatedAt: v.updatedAt.toISOString(),
    summaryGeneratedAt: v.summaryGeneratedAt?.toISOString() || null,
  }))

  const pendingSummaryCount = rawVideos.filter((v) => v.summaryStatus === "pending").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-warm-900">视频</h1>
          <p className="mt-1 text-sm text-warm-600">共 {videos.length} 个收藏</p>
        </div>
        <div className="flex items-center gap-2">
          {pendingSummaryCount > 0 && (
            <SummaryQueueButtonInline />
          )}
          <Link
            href="/dashboard"
            className="rounded-lg border border-warm-300 px-3 py-1.5 text-xs font-medium text-warm-700 hover:border-warm-500"
          >
            返回看板
          </Link>
        </div>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-2xl bg-warm-50 p-12 text-center">
          <div className="text-3xl">📥</div>
          <p className="mt-3 text-sm text-warm-600">还没有收藏</p>
          <Link
            href="/dashboard/settings"
            className="mt-4 inline-block rounded-lg bg-warm-800 px-5 py-2 text-sm font-semibold text-warm-50 hover:bg-warm-900"
          >
            绑定B站账号同步数据
          </Link>
        </div>
      ) : (
        <VideosClient initialVideos={videos} />
      )}
    </div>
  )
}

function SummaryQueueButtonInline() {
  return (
    <form action="/api/summary/queue" method="POST" className="inline">
      <button
        type="submit"
        className="rounded-lg border border-warm-300 px-3 py-1.5 text-xs font-medium text-warm-700 transition-all hover:border-warm-500"
      >
        🤖 一键总结
      </button>
    </form>
  )
}
