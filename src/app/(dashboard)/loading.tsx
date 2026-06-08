export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8 h-7 w-40 animate-pulse rounded-lg bg-warm-200" />
      <div className="grid gap-4 md:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-warm-200" />
        ))}
      </div>
      <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-warm-200" />
        ))}
      </div>
    </div>
  )
}
