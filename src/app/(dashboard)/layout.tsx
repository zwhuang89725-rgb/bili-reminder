import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { MobileNav } from "./MobileNav"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect("/login")

  const unreadReminders = session.user?.id
    ? await prisma.reminderLog.count({ where: { userId: session.user.id, read: false } })
    : 0

  return (
    <>
      <header className="border-b border-warm-200 bg-warm-50">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/dashboard" className="text-base font-bold tracking-wider text-warm-600">
            ⌛ 收藏<span className="text-warm-400">拾光</span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            <Link href="/dashboard" className="font-medium text-warm-700 hover:text-warm-900">
              看板
            </Link>
            <Link href="/dashboard/videos" className="font-medium text-warm-700 hover:text-warm-900">
              视频
            </Link>
            <Link href="/dashboard/creators" className="font-medium text-warm-700 hover:text-warm-900">
              UP主
            </Link>
            <Link href="/dashboard/reminders" className="relative font-medium text-warm-700 hover:text-warm-900">
              提醒
              {unreadReminders > 0 && (
                <span className="absolute -right-3 -top-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-warm-800 px-1 text-[10px] font-bold text-warm-50">
                  {unreadReminders}
                </span>
              )}
            </Link>
            <Link href="/dashboard/settings" className="font-medium text-warm-700 hover:text-warm-900">
              设置
            </Link>
            <span className="text-xs text-warm-300">|</span>
            <span className="text-xs text-warm-500">{session.user?.name || session.user?.email}</span>
          </nav>

          <MobileNav unreadReminders={unreadReminders} userName={session.user?.name || session.user?.email || ""} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </>
  )
}
