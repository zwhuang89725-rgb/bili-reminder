"use client"

import { useState } from "react"

export default function SettingsPage() {
  const [sessdata, setSessdata] = useState("")
  const [biliJct, setBiliJct] = useState("")
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle")

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setStatus("saving")

    const res = await fetch("/api/bilibili/bind", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessdata, biliJct }),
    })

    if (res.ok) {
      setStatus("done")
    } else {
      setStatus("error")
    }
  }

  return (
    <div className="max-w-lg space-y-8">
      <div>
        <h1 className="text-xl font-bold text-warm-900">设置</h1>
        <p className="mt-1 text-sm text-warm-600">管理你的B站账号绑定</p>
      </div>

      <div className="rounded-2xl bg-warm-50 p-6">
        <h2 className="text-base font-bold text-warm-900">绑定B站账号</h2>
        <p className="mt-1 text-xs text-warm-600">
          在浏览器登录 B站 后，从开发者工具的 Cookie 中获取 SESSDATA
        </p>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div>
            <label className="text-sm font-medium text-warm-700">SESSDATA</label>
            <input
              type="password"
              value={sessdata}
              onChange={(e) => setSessdata(e.target.value)}
              className="mt-1 w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 outline-none transition-colors focus:border-warm-500"
              placeholder="从B站Cookie中获取"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-warm-700">bili_jct（可选）</label>
            <input
              type="password"
              value={biliJct}
              onChange={(e) => setBiliJct(e.target.value)}
              className="mt-1 w-full rounded-xl border border-warm-300 bg-white px-4 py-3 text-sm text-warm-900 outline-none transition-colors focus:border-warm-500"
              placeholder="从B站Cookie中获取"
            />
          </div>

          {status === "done" && <p className="text-sm text-green-600">绑定成功！正在同步数据…</p>}
          {status === "error" && <p className="text-sm text-red-500">绑定失败，请检查凭据是否正确</p>}

          <button
            type="submit"
            disabled={status === "saving"}
            className="w-full rounded-xl bg-warm-800 px-4 py-3 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900 disabled:opacity-50"
          >
            {status === "saving" ? "保存中…" : "保存并同步"}
          </button>
        </form>
      </div>

      <div className="rounded-2xl bg-warm-100 p-6">
        <h3 className="text-sm font-bold text-warm-900">如何获取 SESSDATA？</h3>
        <ol className="mt-3 space-y-2 text-xs text-warm-700">
          <li>1. 在浏览器中打开 bilibili.com 并登录</li>
          <li>2. 按 F12 打开开发者工具</li>
          <li>3. 进入 Application → Cookies → bilibili.com</li>
          <li>4. 复制 SESSDATA 的值粘贴到上方</li>
        </ol>
      </div>
    </div>
  )
}
