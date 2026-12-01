/**
 * Prerender: turns the single-page app into one static HTML file per route,
 * each with its own content, <title>, meta tags and structured data.
 * Also writes sitemap.xml. Runs as the last step of `npm run build`.
 *
 *   dist/index.html   /            dist/work.html      /work
 *   dist/about.html   /about       dist/404.html       any unknown URL
 *
 * Clean URLs (/about -> about.html) are mapped by public/.htaccess.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const HEAD_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';

const {render, ROUTES, NOT_FOUND, getSeo, renderHeadTags, absoluteUrl, heroPreloadTags, publicPath, langOf} = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
if (!HEAD_BLOCK.test(template)) throw new Error('index.html is missing the <!--seo:start--> block');
if (!template.includes(ROOT_DIV)) throw new Error('index.html is missing the empty #root element');

const fileFor = (route) => route.file ?? (route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`);

// Each page is a lazy-loaded chunk. Preloading it from the HTML lets the browser
// fetch it in parallel with the main bundle instead of after it.
const PAGE_SOURCES = {
  '/': 'src/pages/Home.tsx',
  '/about': 'src/pages/About.tsx',
  '/work': 'src/pages/Work.tsx',
  '/services': 'src/pages/Services.tsx',
  '/sectors': 'src/pages/Sectors.tsx',
  '/contact': 'src/pages/Contact.tsx',
  '/roof-waterproofing': 'src/pages/ServicePage.tsx',
  '/basement-waterproofing': 'src/pages/ServicePage.tsx',
  '/leak-detection': 'src/pages/ServicePage.tsx',
  '/projects/aubmc': 'src/pages/CaseStudy.tsx',
  '/projects/palais-de-justice': 'src/pages/CaseStudy.tsx',
  '/projects/starco': 'src/pages/CaseStudy.tsx',
  '/projects/regie-liban': 'src/pages/CaseStudy.tsx',
  '/ar': 'src/pages/ArHome.tsx',
  '/ar/roof-waterproofing': 'src/pages/ServicePage.tsx',
  '/ar/damp-treatment': 'src/pages/ServicePage.tsx',
  '/ar/leak-detection': 'src/pages/ServicePage.tsx',
  '/ar/contact': 'src/pages/ArContact.tsx',
  '/legal': 'src/pages/Legal.tsx',
  '/privacy': 'src/pages/Privacy.tsx',
  '/404': 'src/pages/NotFound.tsx',
};
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
const mainEntry = Object.keys(manifest).find((key) => manifest[key].isEntry);

function preloadTags(routePath) {
  const files = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || key === mainEntry || files.has(chunk.file)) return;
    files.add(chunk.file);
    (chunk.imports ?? []).forEach(visit);
  };
  visit(PAGE_SOURCES[routePath]);
  return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`);
}

const HTML_OPEN = '<html lang="en" class="first-paint">';
if (!template.includes(HTML_OPEN)) throw new Error(`index.html must open with ${HTML_OPEN}`);
// Arabic body and heading faces; Latin text on those pages keeps the brand fonts.
const ARABIC_FONT_PRELOADS = ['/fonts/readex-pro-arabic-variable.woff2', '/fonts/alexandria-arabic-variable.woff2'].map(
  (href) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin />`,
);

const pages = [...ROUTES, NOT_FOUND];
for (const route of pages) {
  const appHtml = await render(route.path);
  if (!/<h1[\s>]/.test(appHtml)) throw new Error(`${route.path}: rendered page has no <h1>`);
  // The content must be in place, not deferred behind a loading placeholder
  // (see progressiveChunkSize in src/entry-server.tsx).
  for (const [marker, what] of [
    ['<template id="B:', 'a pending Suspense placeholder'],
    ['<div hidden id="S:', 'content parked in a hidden segment'],
    ['<!--$?-->', 'an unresolved Suspense boundary'],
    ['$RC(', 'a script that swaps content in after load'],
  ]) {
    if (appHtml.includes(marker)) throw new Error(`${route.path}: prerendered HTML contains ${what}`);
  }

  const isArabic = langOf(route) === 'ar';
  const html = template
    // Arabic pages are right-to-left from the first byte, not after JavaScript runs.
    .replace(HTML_OPEN, isArabic ? '<html lang="ar" dir="rtl" class="first-paint">' : HTML_OPEN)
    .replace(HEAD_BLOCK, () =>
      [
        renderHeadTags(getSeo(route.path)),
        // Pages that open on the full-width photograph: fetch it straight away.
        ...(route.path === '/' || route.path === '/ar' ? heroPreloadTags() : []),
        ...(isArabic ? ARABIC_FONT_PRELOADS : []),
        ...preloadTags(route.path),
      ].join('\n    '),
    )
    .replace(ROOT_DIV, () => `<div id="root">${appHtml}</div>`);

  const file = fileFor(route);
  await fs.mkdir(path.dirname(path.join(distDir, file)), {recursive: true});
  await fs.writeFile(path.join(distDir, file), html);
  console.log(`  prerendered ${route.path.padEnd(10)} -> dist/${file}  (${(html.length / 1024).toFixed(1)} kB)`);
}

// sitemap.xml: indexable pages only.
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...ROUTES.filter((r) => !r.noindex).map(
    (r) => `  <url>\n    <loc>${absoluteUrl(publicPath(r))}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  ),
  '</urlset>',
  '',
].join('\n');
await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`  wrote dist/sitemap.xml (${ROUTES.filter((r) => !r.noindex).length} URLs)`);

// llms.txt: a plain-text summary for AI assistants, built from the same page list
// and project ledger as the site, so it cannot drift out of date.
const splitCsv = (line) => {
  const out = []; let cur = ''; let quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === ',' && !quoted) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  out.push(cur.trim());
  return out;
};
const ledger = (await fs.readFile(path.join(root, 'public', 'kmc_projects.csv'), 'utf8'))
  .split(/\r?\n/).slice(1).filter((l) => l.trim()).map(splitCsv);
const ledgerYears = ledger.map((r) => Number(r[2])).filter((y) => y > 1900);
const ledgerArea = ledger.reduce((sum, r) => sum + (Number(String(r[4]).replace(/\D/g, '')) || 0), 0);
const llms = [
  '# Kassem Mansour Co. (KMC)',
  '',
  '> Architect-led waterproofing consultancy and contractor in Beirut, Lebanon, led by Eng. Kassem Mansour. Waterproofing in Lebanon since 1971.',
  '',
  '## Key facts',
  '',
  '- Full name: Kassem Mansour Co. Short name: KMC. Website: https://www.kmc-lb.com',
  '- Location: Beirut, Lebanon. Works across Lebanon.',
  '- Founder: Eng. Kassem Mansour, architect (B.Arch, Beirut Arab University), member of the Order of Engineers and Architects, Beirut.',
  "- Independent: not a manufacturer's agent; chooses the waterproofing system for each building on its technical merit.",
  '- Services: consultancy and specification; application and site supervision; leak diagnosis, flood testing and lifecycle audits.',
  '- Systems: bituminous and self-adhered membranes, liquid-applied roofing, PVC and TPO membranes, bentonite, crystalline systems, epoxy and PU coatings, injection and crack repair.',
  '- Sectors: healthcare, education, banking, government, commercial, hospitality, industrial and residential buildings; investigation of failed waterproofing.',
  `- Project ledger: ${ledger.length} documented projects from ${Math.min(...ledgerYears)} to ${Math.max(...ledgerYears)}, about ${ledgerArea.toLocaleString('en-US')} m² of recorded area.`,
  '- Landmark projects: AUBMC (American University of Beirut Medical Center); Palais de Justice courthouses in Beirut, Tripoli and Zahleh; the Starco building, Beirut; Régie Liban sites.',
  '- Languages: Arabic, French, English.',
  `- Contact: ${'+961 76 717 161'} (phone and WhatsApp), contact@kmc-lb.com`,
  '',
  '## Pages',
  '',
  ...ROUTES.filter((r) => !r.noindex && langOf(r) === 'en').map((r) => `- [${r.label}](${absoluteUrl(publicPath(r))}): ${r.description}`),
  '',
  '## Pages in Arabic',
  '',
  ...ROUTES.filter((r) => !r.noindex && langOf(r) === 'ar').map((r) => `- [${r.label}](${absoluteUrl(publicPath(r))}): ${r.description}`),
  '',
].join('\n');
await fs.writeFile(path.join(distDir, 'llms.txt'), llms);
console.log(`  wrote dist/llms.txt (${ledger.length} projects)`);

// Build-only files that must not be deployed.
await fs.rm(ssrDir, {recursive: true, force: true});
await fs.rm(path.join(distDir, '.vite'), {recursive: true, force: true});
