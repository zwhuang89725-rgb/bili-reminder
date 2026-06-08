"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export function SummaryQueueButton() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const router = useRouter()

  async function handleQueue() {
    setLoading(true)
    setMessage("")

    const res = await fetch("/api/summary/queue", { method: "POST" })
    const data = await res.json()

    setMessage(`已加入 ${data.queued} 个视频到总结队列`)
    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex items-center gap-2">
      {message && <span className="text-xs text-warm-600">{message}</span>}
      <button
        onClick={handleQueue}
        disabled={loading}
        className="rounded-lg border border-warm-300 px-3 py-1.5 text-xs font-medium text-warm-700 transition-all hover:border-warm-500 disabled:opacity-50"
      >
        {loading ? "处理中…" : "🤖 一键总结"}
      </button>
    </div>
  )
}
