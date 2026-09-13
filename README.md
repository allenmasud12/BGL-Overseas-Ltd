# BGL Group — Static Website

English-only multi-page static site for **BGL Overseas Ltd.** and sister companies, built from the business profile PDF.

## Stack

- [Astro](https://astro.build) 7
- Tailwind CSS 4
- TypeScript

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Output is pure static HTML in `dist/`.

## Deploy

Connect the repo to **Cloudflare Pages**, **Netlify**, or **GitHub Pages**:

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22+ |

Point `www.bgloverseasltd.com` at the host after DNS is ready.

## Content

Structured copy lives in `src/data/`. Images from the profile PDF are under `public/images/`.
