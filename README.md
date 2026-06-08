# ⌛ 收藏拾光

B站收藏温馨管理站 —— 同步你的收藏夹、稍后再看和关注的UP主，用温暖的提醒帮你重拾当时收藏时的心动瞬间。

## 功能

| 功能 | 说明 |
|------|------|
| **B站同步** | 绑定B站账号，自动同步收藏夹、稍后再看、关注UP主 |
| **AI总结** | 自动提取视频字幕，生成结构化摘要（支持通义千问 / DeepSeek） |
| **遗忘度看板** | 按等待天数排序，视觉显示"吃灰"程度 |
| **温馨提醒** | 递进式文案（3天→7天→30天→90天→180天），像朋友一样温柔催促 |
| **视频管理** | 搜索、标记已看、归档、写笔记 |
| **UP主看板** | 活跃度追踪，标记活跃/不活跃/已失联 |
| **定时任务** | 自动检查提醒、自动处理AI总结队列 |

## 技术栈

- **框架**: Next.js 16 (App Router) + TypeScript
- **样式**: Tailwind CSS 4（暖灰拾光风格）
- **数据库**: SQLite (开发) / PostgreSQL (生产)
- **ORM**: Prisma 5
- **认证**: NextAuth.js (邮箱+密码)
- **AI**: 通义千问 / DeepSeek API

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 初始化数据库
npx prisma migrate dev --name init

# 3. 配置环境变量（可选，不配AI也能用）
# 编辑 .env 文件
TONGYI_API_KEY=sk-xxx          # 通义千问（推荐）
DEEPSEEK_API_KEY=sk-xxx        # DeepSeek（备选）
NEXTAUTH_SECRET=your-secret    # 任意随机字符串

# 4. 启动
npm run dev
```

打开 `http://localhost:3000` 即可使用。

## Docker 部署

```bash
docker compose up -d
```

## 项目结构

```
src/
├── app/
│   ├── page.tsx                    # 落地页
│   ├── (auth)/                     # 登录 / 注册
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx      # 看板
│   │   ├── videos/page.tsx         # 视频管理
│   │   ├── creators/page.tsx       # UP主管理
│   │   ├── reminders/page.tsx      # 提醒消息
│   │   └── settings/page.tsx       # B站绑定设置
│   └── api/
│       ├── auth/                   # NextAuth
│       ├── bilibili/               # B站同步
│       ├── reminders/              # 提醒引擎
│       ├── summary/                # AI总结
│       └── videos/                 # 视频管理
├── lib/
│   ├── prisma.ts                   # 数据库
│   ├── auth.ts                     # 认证配置
│   ├── reminders.ts                # 提醒文案
│   ├── ai-summary.ts               # AI总结服务
│   └── bilibili/client.ts          # B站API客户端
└── server/scheduler.ts             # 定时任务
```

## 提醒文案体系

| 等待时间 | 语气 |
|---------|------|
| 3天 | "收藏了3天，当初的心动还在吗？" |
| 7天 | "一周了，这个视频在收藏夹里都落灰了" |
| 14天 | "已经14天了……再不看就要被挤到后面了" |
| 30天 | "30天！它已经等你一个多月了" |
| 90天 | "三个月了……它在收藏夹里都快长蘑菇了" |
| 180天+ | "半年了！！你对它做了什么 😱" |

## B站凭据获取

1. 在浏览器打开 `bilibili.com` 并登录
2. 按 F12 打开开发者工具
3. 进入 Application → Cookies → bilibili.com
4. 复制 `SESSDATA` 的值

## License

MIT
