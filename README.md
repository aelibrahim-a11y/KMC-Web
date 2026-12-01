# Kassem Mansour Co. — Website Refactor (2026)

A production-quality architectural marketing website for KMC Lebanon.

## Tech Stack
- **Framework:** React 19 + Vite (High-performance SPA)
- **Styling:** Tailwind CSS 4.0
- **Animations:** motion (Framer Motion)
- **Typography:** Fraunces (Display) & Manrope (Body) via Google Fonts
- **Routing:** React Router v7

## Project Structure
- `/src/pages`: Individual route components (Home, About, Work, etc.)
- `/src/components`: Shared UI elements (Header, Footer, CustomCursor, WhatsAppButton)
- `/src/lib/utils.ts`: Tailwind CSS utility helpers
- `/src/index.css`: Global styles, brand colors, and typography integration

## Customization

### Swapping Images
Images currently use high-quality Unsplash placeholders. To swap with professional photography:
1. Open the relevant page in `/src/pages/`
2. Locate the `img` tags or project data arrays
3. Replace the `src` URLs with your local assets or CDN links

### Updating Case Studies
Project data for the portfolio modal is located in `/src/pages/Work.tsx`. You can add or modify projects in the `PROJECTS` array.

### Colors
Brand colors are defined as CSS variables in `/src/index.css` under `@theme`. Modifying these will update the entire site's palette instantly.

## SEO & Static Build
`npm run build` produces one static HTML file per page (prerendered), each with its own
title, description, canonical link and structured data, plus `sitemap.xml`.

- **Titles / descriptions:** `src/seo/routes.ts`
- **Business facts & social profiles:** `src/seo/site.ts`
- **Adding a page:** add the route in `src/App.tsx`, an entry in `src/seo/routes.ts`,
  and its source file in `PAGE_SOURCES` inside `scripts/prerender.mjs`
- **Project ledger:** `public/kmc_projects.csv` is inlined at build time, so rebuild after editing it
- Full details: `docs/SEO-REPORT.md`

## Deployment
For Hostinger (static hosting):
1. `npm install`
2. `npm run build`
3. Upload the **contents of `dist/`** to `public_html`, including the hidden `.htaccess` file.
   It maps clean URLs (`/about` → `about.html`), redirects `kmc-lb.com` to `www.kmc-lb.com`
   and returns a real 404 page for unknown addresses.

`npm start` with `NODE_ENV=production` serves the same `dist/` folder through Node (`server.ts`).

---
© Kassem Mansour Co. · Beirut · Lebanon
