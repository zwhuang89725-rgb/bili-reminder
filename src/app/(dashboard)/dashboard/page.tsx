import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { ReminderCheckButton } from "./ReminderCheckButton"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const userId = session.user.id

  const [videoCount, unwatchedCount, creatorCount, unreadCount, recentReminders] =
    await Promise.all([
      prisma.video.count({ where: { userId } }),
      prisma.video.count({ where: { userId, status: "unwatched" } }),
      prisma.followedCreator.count({ where: { userId } }),
      prisma.reminderLog.count({ where: { userId, read: false } }),
      prisma.reminderLog.findMany({
        where: { userId },
        orderBy: { sentAt: "desc" },
        take: 3,
      }),
    ])

  const oldVideos = await prisma.video.findMany({
    where: { userId, status: "unwatched" },
    orderBy: { collectedAt: "asc" },
    take: 6,
  })

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-warm-900">看板</h1>
          <p className="mt-1 text-sm text-warm-600">你的收藏概览</p>
        </div>
        <ReminderCheckButton />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-warm-50 p-6">
          <div className="text-3xl font-extrabold text-warm-800">{videoCount}</div>
          <div className="mt-1 text-sm text-warm-600">总收藏</div>
        </div>
        <div className="rounded-2xl bg-warm-50 p-6">
          <div className="text-3xl font-extrabold text-warm-800">{unwatchedCount}</div>
          <div className="mt-1 text-sm text-warm-600">待看</div>
        </div>
        <div className="rounded-2xl bg-warm-50 p-6">
          <div className="text-3xl font-extrabold text-warm-800">{creatorCount}</div>
          <div className="mt-1 text-sm text-warm-600">关注的UP主</div>
        </div>
        <div className="rounded-2xl bg-warm-50 p-6">
          <div className="text-3xl font-extrabold text-warm-800">{unreadCount}</div>
          <div className="mt-1 text-sm text-warm-600">未读提醒</div>
        </div>
      </div>

      {recentReminders.length > 0 && (
        <div className="rounded-2xl bg-warm-50 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-warm-900">最近提醒</h2>
            <Link href="/dashboard/reminders" className="text-xs font-medium text-warm-600 hover:text-warm-800">
              查看全部 →
            </Link>
          </div>
          <div className="mt-3 space-y-2">
            {recentReminders.map((r) => (
              <div key={r.id} className="flex items-start gap-2 text-sm text-warm-700">
                <span>💌</span>
                <p className="flex-1 leading-relaxed">{r.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-warm-900">吃灰中的视频</h2>
          <Link href="/dashboard/videos" className="text-xs font-medium text-warm-600 hover:text-warm-800">
            查看全部 →
          </Link>
        </div>

        {oldVideos.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-warm-50 p-12 text-center">
            <div className="text-3xl">🎉</div>
            <p className="mt-3 text-sm text-warm-600">暂无吃灰视频，你的收藏管理得不错！</p>
            <Link
              href="/dashboard/settings"
              className="mt-4 inline-block rounded-lg bg-warm-800 px-5 py-2 text-sm font-semibold text-warm-50 hover:bg-warm-900"
            >
              绑定B站账号开始同步
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {oldVideos.map((v) => {
              const daysSince = Math.floor(
                (Date.now() - new Date(v.collectedAt).getTime()) / (1000 * 60 * 60 * 24)
              )
              let summaryText: string | null = null
              if (v.aiSummary) {
                try {
                  const parsed = JSON.parse(v.aiSummary)
                  summaryText = parsed.one_line || null
                } catch {
                  summaryText = v.aiSummary.substring(0, 80)
                }
              }

              return (
                <div key={v.id} className="rounded-2xl bg-warm-50 p-4 transition-colors hover:bg-warm-100">
                  <div className="flex items-start gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-warm-200 text-lg">
                      🎬
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-warm-900">{v.title}</div>
                      <div className="mt-0.5 text-xs text-warm-500">{v.creatorName}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          daysSince < 7 ? "bg-warm-200 text-warm-700" :
                          daysSince < 30 ? "bg-warm-300 text-warm-700" :
                          daysSince < 90 ? "bg-warm-400 text-warm-50" :
                          "bg-warm-800 text-warm-50"
                        }`}>
                          {daysSince} 天
                        </span>
                      </div>
                      {summaryText && (
                        <p className="mt-1.5 text-xs leading-relaxed text-warm-500">
                          🤖 {summaryText}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
