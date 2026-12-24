# 11 11 Digital Solutions

Website for **11 11 Digital Solutions** — Website Development, Digital Marketing, Reels Production, and Video Editing.

## 1. Run Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## 2. Add a Project

1. Add your project screenshot to `src/assets/projects/` (recommended: **1600×1000 px**, WebP or compressed JPG/PNG).
2. Open `src/data/projects.js` and add a new object to `PROJECTS` with `id`, `slug`, `title`, `industry`, `tagline`, `image`, `liveUrl`, `challenge`, `solution`, and `deliverables`.
3. Set `verified: true` only if `results`/`stats` are confirmed.
4. Add `/work/<your-slug>` to `public/sitemap.xml`.

## 3. Change Prices

Open `src/data/packages.js` and edit `PRICING_PACKAGES` (`websites`, `marketing`, `reels`), `ESTIMATOR_SERVICES`, or `ESTIMATOR_ADDONS`.

## 4. Add a Verified Testimonial

Open `src/data/testimonials.js`, add an entry to `TESTIMONIALS`, and set `isPlaceholder: false`. When two or more entries have `isPlaceholder: false`, carousel arrows and dots appear automatically.

## 5. Replace Logo & Founder Video

- **Logos:** Replace `src/assets/logo-clean.png` and `src/assets/logo-dark-bg.png` (keep `public/logo-credit.png` and `public/logo-credit-light.png` untouched).
- **Founder Video:** Replace `public/founder-video/founder_intro.mp4` (keep under ~5 MB, H.264 MP4).

## 6. Deploy to Vercel

Push to your connected Git branch or run `vercel --prod`. `vercel.json` handles SPA routing and security headers.
