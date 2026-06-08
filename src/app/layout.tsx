import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "收藏拾光 · 每一份收藏都值得被再次打开",
  description: "同步B站收藏夹、稍后再看、关注的UP主，用温暖的提醒帮你重拾收藏时的那个心动瞬间。",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-warm-50 text-warm-800">{children}</body>
    </html>
  )
}
