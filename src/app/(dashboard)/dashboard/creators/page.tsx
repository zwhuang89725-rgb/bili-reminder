import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function CreatorsPage() {
  const session = await auth()
  if (!session?.user?.id) return null

  const creators = await prisma.followedCreator.findMany({
    where: { userId: session.user.id },
    orderBy: { followedAt: "desc" },
  })

  const videoCounts = await prisma.video.groupBy({
    by: ["creatorMid"],
    where: { userId: session.user.id },
    _count: true,
  })

  const countMap = new Map(videoCounts.map((c) => [c.creatorMid, c._count]))

  const activeCreators = creators.filter((c) => c.status === "active").length
  const inactiveCreators = creators.filter((c) => c.status === "inactive").length
  const lostCreators = creators.filter((c) => c.status === "lost").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-warm-900">关注的UP主</h1>
          <p className="mt-1 text-sm text-warm-600">共 {creators.length} 位</p>
        </div>
        <Link
          href="/dashboard"
          className="rounded-lg border border-warm-300 px-3 py-1.5 text-xs font-medium text-warm-700 hover:border-warm-500"
        >
          返回看板
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-green-50 p-4 text-center">
          <div className="text-lg font-extrabold text-green-700">{activeCreators}</div>
          <div className="text-xs text-green-600">活跃</div>
        </div>
        <div className="rounded-2xl bg-warm-100 p-4 text-center">
          <div className="text-lg font-extrabold text-warm-700">{inactiveCreators}</div>
          <div className="text-xs text-warm-600">不活跃</div>
        </div>
        <div className="rounded-2xl bg-red-50 p-4 text-center">
          <div className="text-lg font-extrabold text-red-600">{lostCreators}</div>
          <div className="text-xs text-red-500">已失联</div>
        </div>
      </div>

      {creators.length === 0 ? (
        <div className="rounded-2xl bg-warm-50 p-12 text-center">
          <div className="text-3xl">👤</div>
          <p className="mt-3 text-sm text-warm-600">还没有同步关注的UP主</p>
          <Link
            href="/dashboard/settings"
            className="mt-4 inline-block rounded-lg bg-warm-800 px-5 py-2 text-sm font-semibold text-warm-50 hover:bg-warm-900"
          >
            绑定B站账号同步数据
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {creators.map((c) => {
            const daysSince = Math.floor(
              (Date.now() - new Date(c.followedAt).getTime()) / (1000 * 60 * 60 * 24)
            )
            const watchedCount = countMap.get(c.mid) || 0

            const statusConfig = {
              active: { label: "活跃", class: "bg-green-100 text-green-700", icon: "🟢" },
              inactive: { label: "不活跃", class: "bg-warm-200 text-warm-600", icon: "🟡" },
              lost: { label: "已失联", class: "bg-red-100 text-red-600", icon: "🔴" },
            }

            const config = statusConfig[c.status as keyof typeof statusConfig] || statusConfig.active

            return (
              <div
                key={c.id}
                className="flex items-center gap-3 rounded-2xl bg-warm-50 p-4 transition-colors hover:bg-warm-100"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm-200 text-sm font-bold text-warm-600">
                  {c.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold text-warm-900">{c.name}</span>
                    <span className="text-xs">{config.icon}</span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-warm-500">
                    <span>关注 {daysSince} 天</span>
                    <span>{watchedCount} 个收藏</span>
                    <span>{`上次检查: ${c.lastCheckedAt ? new Date(c.lastCheckedAt).toLocaleDateString("zh-CN") : "尚未检查"}`}</span>
                  </div>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.class}`}>
                  {config.label}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
