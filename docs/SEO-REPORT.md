# KMC website — SEO setup report

Scope: SEO setup for the static website of Kassem Mansour Co.
Date: 1 December 2026 · Status: **live on www.kmc-lb.com** since 1 December 2026 · Search Console verified, sitemap submitted

## 1. What was wrong

Checked on the live site (www.kmc-lb.com) before any change:

| Problem | Effect on search |
|---|---|
| Every page was served as the same empty HTML shell; all text was drawn by JavaScript | Crawlers that do not run JavaScript saw about 50 characters of text. Google can render JavaScript, but slower and less reliably |
| All six pages shared one title and one description | Google could not tell the pages apart or show a relevant result for each |
| `/robots.txt` and `/sitemap.xml` returned the home page | No sitemap for Google to follow |
| Any made-up address returned "200 OK" | "Soft 404": junk URLs can be indexed |
| `kmc-lb.com` and `www.kmc-lb.com` both answered | Two copies of the whole site competing with each other |
| No canonical link, share image, or structured data | Poor previews on WhatsApp / LinkedIn / Facebook, no business details for Google |
| Contact page had no main heading | Weak page topic signal |

## 2. What was done

### Crawlable pages
- Each page is now built as its own static HTML file with the full content inside (`npm run build`).
  The site still behaves as before in the browser: same design, same animations, same navigation.
- The 85 projects of the ledger are now in the HTML of `/work` instead of loading afterwards.
- Home page counters carry their real values in the HTML instead of "0".

### Titles and descriptions (one unique pair per page)

| Page | Title | Target search intent |
|---|---|---|
| `/` | Waterproofing Company in Lebanon Since 1971 \| KMC | waterproofing company Lebanon, waterproofing Beirut |
| `/services` | Waterproofing Services: Roofs, Basements, Leaks \| KMC | roof / basement waterproofing, leak detection, membranes |
| `/work` | Waterproofing Projects in Lebanon \| KMC Project Ledger | waterproofing projects, references, client names |
| `/sectors` | Waterproofing for Hospitals, Banks & Public Buildings \| KMC | sector-specific searches |
| `/about` | About Eng. Kassem Mansour \| KMC Waterproofing Lebanon | brand and founder name searches |
| `/contact` | Contact KMC \| Waterproofing Consultation in Beirut | waterproofing consultant Beirut, contact searches |

All titles are 49–59 characters and all descriptions 137–152 characters, so they display without being cut.
They live in one file, `src/seo/routes.ts`, and can be edited there.

### Indexing
- `robots.txt` (allows everything, points to the sitemap).
- `sitemap.xml`, generated on every build from the same page list.
- Canonical link on every page, always on `https://www.kmc-lb.com`.
- `kmc-lb.com` now redirects (301) to `www.kmc-lb.com`.
- `/about/` and `/about.html` redirect to `/about`.
- Unknown addresses return a real 404 status with a branded "not found" page (set to `noindex`).

### Structured data (schema.org JSON-LD)
- Business: name, KMC alias, phone, email, Beirut / Lebanon, founded 1971, service area, specialities.
- Founder: Eng. Kassem Mansour, university, professional membership, languages.
- Website, page type and breadcrumbs on every page; the three service groups on `/services`.
- Only facts already published on the site are used. No reviews, opening hours or street address were invented.

### Sharing and icons
- Share image (`og-image.jpg`, 1200×630) with Open Graph and Twitter Card tags, so links preview properly on WhatsApp, LinkedIn, Facebook and X.
- Standard favicon sizes (`favicon-48.png`, `apple-touch-icon.png`) next to the existing WebP icon.

### Headings and accessibility
- One main heading (H1) per page. On Home, Services and Sectors the small label above the headline is now part of the H1.
- Contact page gained a heading, a short intro and clickable phone and email.
- Descriptive image alt text, image dimensions (less layout shift), lazy loading for below-the-fold images, labels on the menu and WhatsApp buttons.
- Each page preloads its own script so it becomes interactive sooner.

### Visible text changes (please confirm)

| Page | Before | After |
|---|---|---|
| Home, label above headline | A Monograph · Since 1971 | Waterproofing in Lebanon · Since 1971 |
| Services, label above headline | Capabilities | Waterproofing Services |
| Sectors, label above headline | Sectors | Waterproofing by Sector |
| Contact | (form only) | New heading "Start the conversation." with intro, phone and email |

Headlines themselves ("Five Decades. Still dry." etc.) are unchanged.

## 3. How it was tested

| Check | Result |
|---|---|
| Type check and production build | Pass |
| 7 HTML files: unique title, description, one H1, valid JSON-LD | Pass |
| Rewrite rules on a local Apache server (same `.htaccess` as Hostinger) | Clean URLs 200, unknown URLs 404, redirects 301 |
| Pages in headless Chrome, desktop and mobile (local server) | Interactive in about 0.4 s, no console errors, same first-paint timing as the old build |
| Client-side navigation | Title, description, canonical and structured data update on each page |

### On the live site, after deployment

| Check on www.kmc-lb.com | Result |
|---|---|
| Six pages: own title, canonical, H1, structured data and full text in the HTML | Pass |
| `/work` contains the 85 ledger projects in the HTML | Pass |
| `/robots.txt`, `/sitemap.xml`, share image and icons | Served as real files |
| Unknown addresses (`/anything-wrong`, `/legal`) | 404 status with the branded page |
| `kmc-lb.com` to `www.kmc-lb.com` | 301 |
| `/about/`, `/about.html`, `/index.html` | 301 to the clean address |
| Home and Contact in Chrome | Interactive, no failed requests |

The rewrite rules behave on Hostinger exactly as they did on the local Apache server.

## 4. Go-live record

| Step | Status |
|---|---|
| Build from `main` and publish to the live site | Done, 1 December 2026 |
| Live checks (section 3) | Done |
| Google Search Console: Domain property `kmc-lb.com`, verified by DNS record | Done |
| Sitemap `https://www.kmc-lb.com/sitemap.xml` submitted | Done: status Success, 6 pages discovered |
| Bing Webmaster Tools: import from Search Console | Open |
| Google Rich Results Test, LinkedIn / Facebook share debuggers | Open |
| Give the client access to the Search Console property (Settings > Users and permissions) | Open |

### How this deployment was done

The site runs as a Hostinger web app (framework: Vite, Node 22) that used to build automatically from the GitHub `main` branch. That Git connection is currently disconnected, so merging to `main` no longer deploys.

For this release the output of `npm run build` (the contents of `dist/`) was uploaded straight into `public_html` with the hPanel File Manager: the `assets/` files first, then the pages and `.htaccess`.

### Keep in mind

- **Do not remove the DNS TXT record** on the root of `kmc-lb.com` that starts with `google-site-verification`. Search Console ownership depends on it.
- **The Hostinger dashboard still shows the August deployment as "Current".** The files on the server are newer. Using "Roll back" there would restore the old, unoptimised site.
- **Reconnecting GitHub is safe.** A build from `main` runs the same `npm run build` and produces the same output. It has to be done by the hosting account owner.
- **Leftover files.** The previous build's `_redirects` file and 13 unused files in `assets/` are still on the server. They are not referenced and can be deleted at any time.
- Google usually starts crawling within a few days. Search Console performance data appears after about a week.

### To deploy again

1. `npm run build`.
2. Upload the contents of `dist/` into `public_html`, `assets/` first, replacing existing files and including the hidden `.htaccess`. Or reconnect the Git provider in hPanel and deploy `main`.
3. Check: `/about` opens, a made-up address shows the 404 page, `kmc-lb.com` jumps to `www.kmc-lb.com`.

## 5. Recommendations (outside this setup)

1. **Google Business Profile** for "Kassem Mansour Co." in Beirut with the same name, phone and website. For a local contractor this is usually the largest single visibility gain. Once the street address is confirmed, add it to `src/seo/site.ts` too.
2. **Arabic pages.** The site is English only. Searches such as «عزل مائي لبنان», «شركة عزل اسطح بيروت», «كشف تسربات المياه» and «عزل خزانات» cannot be matched today. An Arabic version of Home, Services and Contact is the next step with the most upside.
3. **One page per service.** Roof waterproofing, basement waterproofing, leak detection and injection are currently short bullets on one page. A page each, with the relevant projects from the ledger, gives every search a landing page.
4. **Project case studies.** AUBMC, the Palaces of Justice and Régie are strong references. A page each (problem, system, area, year) builds authority and earns links.
5. **Social profiles.** When Instagram, Facebook, LinkedIn and TikTok are live, add their URLs to `sameAs` in `src/seo/site.ts` so Google connects them to the business.
6. **Footer links "Legal" and "Privacy"** point to pages that do not exist. They now show the 404 page. Either write the two pages or remove the links.
7. **Photography.** Real project photos would add image search visibility and a stronger share image.
8. **Performance option.** Page content is in the HTML but stays invisible until the entrance animation starts (as before). Showing it immediately on first load would improve Google's "Largest Contentful Paint" score at the cost of the first fade-in. A design decision, left unchanged.

Search volumes for the keywords above were not measured: that needs a keyword tool (Ahrefs, Semrush or Google Keyword Planner) and belongs to the separate market analysis.

## 6. Where things are

| File | Purpose |
|---|---|
| `src/seo/routes.ts` | Titles and descriptions per page; drives the sitemap and the static build |
| `src/seo/site.ts` | Business facts: phone, email, social profiles |
| `src/seo/schema.ts` | Structured data |
| `scripts/prerender.mjs` | Writes the static HTML files and `sitemap.xml` |
| `public/.htaccess` | Clean URLs, redirects, 404 |
| `public/robots.txt`, `public/og-image.jpg` | Robots file and share image |
