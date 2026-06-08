"use client"

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-warm-50 px-4">
      <div className="text-5xl">😅</div>
      <h1 className="mt-6 text-xl font-bold text-warm-900">出了点小问题</h1>
      <p className="mt-2 text-sm text-warm-600">{error.message || "请稍后重试"}</p>
      <button
        onClick={reset}
        className="mt-6 rounded-xl bg-warm-800 px-6 py-3 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900"
      >
        再试一次
      </button>
    </div>
  )
}
