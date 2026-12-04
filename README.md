# Opinions

Opinions is a Next.js reading archive. The site uses the article summaries in `app/db/stories.json` for search, topic filters, pagination, and individual article pages.

## Getting started

Node.js 22.13 or newer in the 22.x line, or Node.js 24 or newer, is required.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a production build.

The archive and GitHub Issues feedback links work without environment variables. To enable Supabase sign-in and registration, copy `.env.example` to `.env.local` and set the project URL and publishable key (or legacy anon key). For email confirmation, set the site's URL in the Supabase Auth URL configuration.
