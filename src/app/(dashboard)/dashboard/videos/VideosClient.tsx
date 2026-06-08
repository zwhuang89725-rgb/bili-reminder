"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

interface Video {
  id: string
  bvid: string
  title: string
  creatorName: string
  collectedAt: string
  status: string
  summaryStatus: string
  aiSummary: string | null
  notes: string | null
  userRating: number | null
}

export function VideosClient({ initialVideos }: { initialVideos: Video[] }) {
  const [videos, setVideos] = useState(initialVideos)
  const [search, setSearch] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editNote, setEditNote] = useState("")
  const router = useRouter()

  const filtered = search
    ? videos.filter(
        (v) =>
          v.title.toLowerCase().includes(search.toLowerCase()) ||
          v.creatorName.toLowerCase().includes(search.toLowerCase())
      )
    : videos

  async function handleStatus(videoId: string, status: string) {
    await fetch("/api/videos/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ videoId, status }),
    })
    setVideos((prev) => prev.map((v) => (v.id === videoId ? { ...v, status } : v)))
    router.refresh()
  }

  async function handleSaveNote(videoId: string) {
    await fetch("/api/videos/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ videoId, notes: editNote }),
    })
    setVideos((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, notes: editNote } : v))
    )
    setExpandedId(null)
  }

  function getDays(collectedAt: string) {
    return Math.floor((Date.now() - new Date(collectedAt).getTime()) / (1000 * 60 * 60 * 24))
  }

  function getSummaryOneLine(v: Video): string | null {
    if (!v.aiSummary) return null
    try {
      const parsed = JSON.parse(v.aiSummary)
      return parsed.one_line || null
    } catch {
      return v.aiSummary.substring(0, 80) + (v.aiSummary.length > 80 ? "…" : "")
    }
  }

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="搜索视频或UP主…"
        className="w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 placeholder-warm-400 outline-none transition-colors focus:border-warm-500"
      />

      <div className="flex flex-wrap gap-2 text-xs">
        <span className="text-warm-500">筛选：</span>
        {["全部", "未看", "已看", "已归档"].map((label) => {
          const statusMap: Record<string, string | undefined> = {
            "全部": undefined,
            "未看": "unwatched",
            "已看": "finished",
            "已归档": "archived",
          }
          return (
            <button
              key={label}
              onClick={() => {
                const s = statusMap[label]
                if (!s) setVideos(initialVideos)
                else setVideos(initialVideos.filter((v) => v.status === s))
              }}
              className="rounded-lg border border-warm-300 px-3 py-1 font-medium text-warm-700 transition-colors hover:border-warm-500"
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v) => {
          const daysSince = getDays(v.collectedAt)
          const summaryText = getSummaryOneLine(v)
          const statusColor =
            daysSince < 7 ? "bg-warm-200 text-warm-700" :
            daysSince < 30 ? "bg-warm-300 text-warm-700" :
            daysSince < 90 ? "bg-warm-400 text-warm-50" :
            "bg-warm-800 text-warm-50"

          return (
            <div key={v.id} className="rounded-2xl bg-warm-50 p-4 transition-colors hover:bg-warm-100">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-warm-200 text-lg">
                  🎬
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-warm-900">{v.title}</div>
                  <div className="mt-0.5 text-xs text-warm-500">{v.creatorName}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}>
                      {daysSince} 天
                    </span>
                    <span className="rounded-full bg-warm-200 px-2.5 py-0.5 text-xs text-warm-600">
                      {v.status === "unwatched" ? "未看" : v.status === "finished" ? "已看" : "已归档"}
                    </span>
                  </div>

                  {summaryText && (
                    <p className="mt-1.5 text-xs leading-relaxed text-warm-500">
                      🤖 {summaryText}
                    </p>
                  )}

                  {v.notes && (
                    <p className="mt-1 text-xs text-warm-400">📝 {v.notes}</p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-2">
                    {v.status === "unwatched" && (
                      <button
                        onClick={() => handleStatus(v.id, "finished")}
                        className="rounded-lg bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 transition-colors hover:bg-green-200"
                      >
                        ✓ 标记已看
                      </button>
                    )}
                    {v.status !== "archived" && (
                      <button
                        onClick={() => handleStatus(v.id, "archived")}
                        className="rounded-lg bg-warm-200 px-2.5 py-1 text-xs font-medium text-warm-600 transition-colors hover:bg-warm-300"
                      >
                        归档
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setExpandedId(expandedId === v.id ? null : v.id)
                        setEditNote(v.notes || "")
                      }}
                      className="rounded-lg border border-warm-300 px-2.5 py-1 text-xs font-medium text-warm-600 transition-colors hover:border-warm-400"
                    >
                      📝 笔记
                    </button>
                  </div>

                  {expandedId === v.id && (
                    <div className="mt-3 space-y-2">
                      <textarea
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        placeholder="添加笔记…"
                        rows={2}
                        className="w-full rounded-lg border border-warm-300 bg-white px-3 py-2 text-xs text-warm-900 placeholder-warm-400 outline-none focus:border-warm-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSaveNote(v.id)}
                          className="rounded-lg bg-warm-800 px-3 py-1 text-xs font-medium text-warm-50"
                        >
                          保存
                        </button>
                        <button
                          onClick={() => setExpandedId(null)}
                          className="rounded-lg border border-warm-300 px-3 py-1 text-xs font-medium text-warm-600"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-warm-500">
          {search ? "没有找到匹配的视频" : "暂无视频"}
        </div>
      )}
    </div>
  )
}
