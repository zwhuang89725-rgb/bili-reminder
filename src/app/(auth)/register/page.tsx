"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { signIn } from "next-auth/react"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name: name || undefined }),
    })

    if (!res.ok) {
      const data = await res.json()
      setError(data.error || "注册失败")
      setLoading(false)
      return
    }

    await signIn("credentials", { email, password, redirect: false })
    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="text-lg font-bold tracking-wider text-warm-600">
            ⌛ 收藏<span className="text-warm-400">拾光</span>
          </Link>
          <h1 className="mt-6 text-xl font-bold text-warm-900">创建账号</h1>
          <p className="mt-1 text-sm text-warm-600">开始管理你的收藏</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-warm-700">昵称（可选）</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 placeholder-warm-400 outline-none transition-colors focus:border-warm-500"
              placeholder="你的昵称"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-warm-700">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 placeholder-warm-400 outline-none transition-colors focus:border-warm-500"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-warm-700">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 placeholder-warm-400 outline-none transition-colors focus:border-warm-500"
              placeholder="至少6个字符"
              minLength={6}
              required
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-warm-800 px-4 py-3 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900 disabled:opacity-50"
          >
            {loading ? "注册中…" : "注册"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-warm-600">
          已有账号？
          <Link href="/login" className="ml-1 font-semibold text-warm-800 underline underline-offset-2">
            登录
          </Link>
        </p>
      </div>
    </div>
  )
}
