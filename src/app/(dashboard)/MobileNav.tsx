"use client"

import { useState } from "react"
import Link from "next/link"

export function MobileNav({ unreadReminders, userName }: { unreadReminders: number; userName: string }) {
  const [open, setOpen] = useState(false)

  const links = [
    { href: "/dashboard", label: "看板" },
    { href: "/dashboard/videos", label: "视频" },
    { href: "/dashboard/creators", label: "UP主" },
    { href: "/dashboard/reminders", label: "提醒", badge: unreadReminders },
    { href: "/dashboard/settings", label: "设置" },
  ]

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-warm-600 transition-colors hover:bg-warm-200"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-14 z-50 border-b border-warm-200 bg-warm-50 px-4 pb-4 pt-2 shadow-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="relative flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-warm-700 transition-colors hover:bg-warm-200"
            >
              {link.label}
              {link.badge && link.badge > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-warm-800 px-1 text-[10px] font-bold text-warm-50">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          <div className="mt-2 border-t border-warm-200 pt-2 px-3 text-xs text-warm-400">{userName}</div>
        </div>
      )}
    </div>
  )
}
