# RMP Online News — রাজশাহী মেট্রোপলিটন পুলিশ অনলাইন নিউজ পোর্টাল

A modern Next.js and Tailwind CSS frontend for the Rajshahi Metropolitan Police (RMP) Online News Portal.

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

## Verification Commands

```bash
npm test
npm run lint
npm run build
```
