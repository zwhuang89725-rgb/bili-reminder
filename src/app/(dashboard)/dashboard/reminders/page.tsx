import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function RemindersPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const reminders = await prisma.reminderLog.findMany({
    where: { userId: session.user.id },
    orderBy: { sentAt: "desc" },
    include: {
      video: { select: { title: true, bvid: true, creatorName: true, cover: true } },
    },
  })

  const unreadCount = reminders.filter((r) => !r.read).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-warm-900">温馨提醒</h1>
          <p className="mt-1 text-sm text-warm-600">
            {unreadCount > 0 ? `有 ${unreadCount} 条未读提醒` : "暂无未读提醒"}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="rounded-lg border border-warm-300 px-3 py-1.5 text-xs font-medium text-warm-700 hover:border-warm-500"
        >
          返回看板
        </Link>
      </div>

      {reminders.length === 0 ? (
        <div className="rounded-2xl bg-warm-50 p-12 text-center">
          <div className="text-3xl">💌</div>
          <p className="mt-3 text-sm text-warm-600">还没有提醒</p>
          <p className="mt-1 text-xs text-warm-400">同步B站数据后，提醒会自动生成</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reminders.map((r) => (
            <div
              key={r.id}
              className={`rounded-2xl border-l-4 p-4 ${
                r.read
                  ? "border-warm-200 bg-warm-50 opacity-60"
                  : "border-warm-600 bg-warm-50"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-xl">{r.type === "days_180" ? "😱" : r.type === "days_90" ? "🍄" : r.type === "days_30" ? "😢" : r.type === "days_7" ? "🫣" : "💌"}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-relaxed text-warm-900">{r.message}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-warm-500">
                    {r.video && (
                      <span className="truncate">{r.video.creatorName}</span>
                    )}
                    <span>{new Date(r.sentAt).toLocaleString("zh-CN")}</span>
                    {!r.read && (
                      <span className="rounded-full bg-warm-600 px-2 py-0.5 text-xs text-warm-50">
                        新
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
