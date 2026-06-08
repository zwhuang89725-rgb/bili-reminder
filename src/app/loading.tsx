export default function RootLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-50">
      <div className="text-center">
        <div className="text-4xl animate-pulse">⌛</div>
        <p className="mt-4 text-sm text-warm-500">加载中…</p>
      </div>
    </div>
  )
}
