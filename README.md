# RMP Online News — রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল

A modern Vite, React, and Tailwind CSS frontend for the Rajshahi Metropolitan Police (RMP) Online News Portal.

## Features

- Modern **RMP Police Navy & Teal** visual design with official RMP logo and emblem.
- Sticky navigation with all 14 official RMP news categories plus Photo Gallery, Video Gallery, and Archive Calendar.
- Dismissible **Breaking News Ticker** (`ব্রেকিং নিউজ`) with pause-on-hover.
- Full page parity with `bdnews24`: Home, Category, Article Reader (with AI summary & audio playback), Search/Archive, Today's News, Calendar Archive, Photo Gallery, Video Gallery, Info pages, and Admin Dashboard (`/admin/*`).
- Official RMP Editorial Leadership board in the footer.
- Ready for the Django `newspaper` multi-tenant backend via `NEWS_API_BASE_URL` and `NEWS_TENANT_SLUG=rmp`.

## Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

`npm run build` creates the site in `dist/`. The checked-in `vercel.json` selects Vite, serves the React app at the existing public and admin URLs, and forwards the existing public `/api/news/*` reads and tracking calls to Django through Vercel routing.

The browser loads live news from Django and uses the existing admin API and authentication. Keep the two public settings in `.env.example` when deploying the RMP tenant. If you point the frontend at a different Django instance or tenant, update the API rewrite destinations and `X-Tenant-Slug` in `vercel.json` as well. For local production-style testing, run `npm run build` and then `npm start`.

A Vercel Function adds the article title, description, and featured image to the initial HTML for `/news/:id` and `/article/:id`. Vite development and preview serve the same metadata locally. React updates it during client-side navigation.

## Verification Commands

```bash
npm test
npm run lint
npm run build
```
