import Link from "next/link"

export default function Home() {
  return (
    <>
      <header className="border-b border-warm-200">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="text-lg font-bold tracking-wider text-warm-600">
            ⌛ 收藏<span className="text-warm-400">拾光</span>
          </div>
          <nav className="flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-warm-700 transition-colors hover:text-warm-900">
              功能
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-warm-300 px-5 py-2 text-sm font-semibold text-warm-800 transition-all hover:border-warm-500"
            >
              登录
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-warm-800 px-5 py-2 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900"
            >
              开始使用
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid max-w-5xl items-center gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-warm-900 md:text-5xl">
              别让收藏<br />
              成为时间的 <span className="text-warm-500">过客</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-warm-700">
              每一份收藏都承载着当时的兴趣与好奇心。我们帮你记住它们，
              用恰到好处的方式提醒你——"嘿，这个你曾经想学的东西，还在等你。"
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                href="/register"
                className="rounded-xl bg-warm-800 px-8 py-3.5 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900"
              >
                绑定B站开始
              </Link>
              <Link
                href="/features"
                className="rounded-xl border border-warm-300 bg-transparent px-8 py-3.5 text-sm font-semibold text-warm-800 transition-all hover:border-warm-500"
              >
                了解更多
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-warm-100 p-8">
            <div className="flex items-center gap-4 rounded-xl bg-warm-50 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-warm-300 text-base">🎮</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-warm-900">GODOT 零基础入门教程</div>
                <div className="mt-0.5 text-xs text-warm-600">已收藏 · 23 天</div>
              </div>
              <span className="whitespace-nowrap text-xs font-semibold text-warm-500">⏳ 23天</span>
            </div>
            <div className="mt-3 flex items-center gap-4 rounded-xl border-l-3 border-warm-400 bg-warm-50 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-warm-300 text-base">🎨</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-warm-900">2D 游戏美术从入门到放弃</div>
                <div className="mt-0.5 text-xs text-warm-600">已收藏 · 7 天</div>
              </div>
              <span className="whitespace-nowrap text-xs font-semibold text-warm-500">⏳ 7天</span>
            </div>
            <div className="mt-3 flex items-center gap-4 rounded-xl border-l-3 border-warm-600 bg-warm-100 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-warm-300 text-base">📐</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-warm-900">Unity 实战：平台跳跃游戏</div>
                <div className="mt-0.5 text-xs text-warm-600">已收藏 · 68 天 · 即将枯萎</div>
              </div>
              <span className="whitespace-nowrap text-xs font-semibold text-warm-600">🥀 68天</span>
            </div>
          </div>
        </section>

        <section className="border-t border-warm-200 py-8">
          <div className="mx-auto flex max-w-5xl justify-around px-6">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-warm-800">2,847</div>
              <div className="mt-1 text-xs text-warm-600">收藏在等待</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-extrabold text-warm-800">893</div>
              <div className="mt-1 text-xs text-warm-600">已被拾起</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-extrabold text-warm-800">89%</div>
              <div className="mt-1 text-xs text-warm-600">不再遗忘</div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl font-bold text-warm-900">拾光能做什么</h2>
            <p className="mt-2 text-sm text-warm-700">安静地记录，温柔地提醒</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { icon: "🔗", title: "同步B站数据", desc: "绑定账号后自动拉取收藏夹、稍后再看和关注列表，数据加密存储，安全放心。" },
                { icon: "📋", title: "AI 摘要", desc: "每个视频自动提取字幕，生成结构化要点。不点开也能知道值不值得花时间。" },
                { icon: "⏰", title: "时间感知提醒", desc: "不是死板的通知，而是根据等待天数递进式的温柔文案——3天、7天、30天……" },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl bg-warm-50 p-8 transition-colors hover:bg-warm-100">
                  <div className="text-2xl">{item.icon}</div>
                  <h3 className="mt-4 text-base font-bold text-warm-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-warm-100 py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl font-bold text-warm-900">时间线</h2>
            <p className="mt-2 text-sm text-warm-700">一份收藏的完整旅程</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { num: "01", title: "收藏时刻", desc: "「这个有用，先码住」—— 每一份收藏都是一个开始。" },
                { num: "02", title: "等待期", desc: "3天提醒 → 7天提醒 → 30天提醒，伴随 AI 摘要辅助决策。" },
                { num: "03", title: "拾起或放下", desc: "看完标记「已掌握」，或确认不需要后「释放」，清爽归档。" },
              ].map((step) => (
                <div key={step.num} className="rounded-2xl bg-warm-50 p-7">
                  <div className="text-4xl font-extrabold text-warm-300">{step.num}</div>
                  <h4 className="mt-3 text-base font-bold text-warm-900">{step.title}</h4>
                  <p className="mt-2 text-sm text-warm-700">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 rounded-2xl bg-warm-50 p-12">
              <h3 className="text-center text-lg font-bold text-warm-900">⏳ 一个视频的时间之旅</h3>
              <div className="mx-auto mt-8 max-w-lg">
                {[
                  { days: "D+0", dot: "bg-warm-800", title: "收藏了「GODOT 零基础教程」", msg: "\"这个看起来不错，以后学\"" },
                  { days: "D+3", dot: "bg-warm-400", title: "第一条提醒", msg: "\"这个 GODOT 教程还在等你打开哦\"" },
                  { days: "D+7", dot: "bg-warm-400", title: "第二条提醒 + AI 摘要", msg: "\"一周了！AI 说核心干货在 02:15 开始\"" },
                  { days: "D+30", dot: "bg-warm-600", title: "深度提醒", msg: "\"它已经等你一个月了，要不今天花15分钟看看？\"" },
                  { days: "✓", dot: "bg-warm-800", title: "已看完 · 归档", msg: "\"完成了！收获了一份新技能\"" },
                ].map((item) => (
                  <div key={item.days} className="flex gap-4 border-b border-warm-200 py-3 last:border-0">
                    <div className="w-10 shrink-0 pt-0.5 text-xs font-bold text-warm-600">{item.days}</div>
                    <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-warm-900">{item.title}</div>
                      <div className="mt-0.5 text-xs text-warm-700">{item.msg}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 text-center">
          <h2 className="text-3xl font-extrabold text-warm-900">时间不等人，但收藏可以等</h2>
          <p className="mt-3 text-sm text-warm-700">让每一份收藏都在对的时间被重新打开。</p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-warm-800 px-8 py-3.5 text-sm font-semibold text-warm-50 transition-all hover:bg-warm-900"
          >
            开始拾光 →
          </Link>
        </section>
      </main>

      <footer className="border-t border-warm-200 py-6 text-center text-xs text-warm-400">
        ⌛ 收藏拾光 · 每一份收藏都值得被再次打开
      </footer>
    </>
  )
}
