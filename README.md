# Opinions

Opinions is a Next.js game directory and reading archive. The home page lists games, and `/posts` provides search, topic filters, and pagination for the summaries in `app/db/stories.json`.

## 添加游戏

编辑 `app/db/games.json`，把空数组替换为以下格式。每项只需要游戏名称和完整的 HTTP 或 HTTPS 链接，首页按列表顺序显示。

```json
[
  { "name": "游戏名称", "url": "https://example.com/game" }
]
```

添加多款游戏时，用逗号分隔各项。列表为空时，首页显示「暂无游戏」。

## Getting started

Node.js 22.13 or newer in the 22.x line, or Node.js 24 or newer, is required.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a production build.

The archive and GitHub Issues feedback links work without environment variables. To enable Supabase sign-in and registration, copy `.env.example` to `.env.local` and set the project URL and publishable key (or legacy anon key). For email confirmation, set the site's URL in the Supabase Auth URL configuration.
