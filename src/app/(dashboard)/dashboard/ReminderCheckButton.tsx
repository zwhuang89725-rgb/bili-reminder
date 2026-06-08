"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export function ReminderCheckButton() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const router = useRouter()

  async function handleCheck() {
    setLoading(true)
    setMessage("")

    const res = await fetch("/api/reminders/check", { method: "POST" })
    const data = await res.json()

    if (data.count > 0) {
      setMessage(`生成了 ${data.count} 条新提醒 💌`)
    } else {
      setMessage("暂无新提醒")
    }

    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex items-center gap-3">
      {message && <span className="text-xs text-warm-600">{message}</span>}
      <button
        onClick={handleCheck}
        disabled={loading}
        className="rounded-lg bg-warm-800 px-4 py-2 text-xs font-semibold text-warm-50 transition-all hover:bg-warm-900 disabled:opacity-50"
      >
        {loading ? "检查中…" : "检查提醒"}
      </button>
    </div>
  )
}
