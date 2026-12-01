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

const {render, ROUTES, NOT_FOUND, getSeo, renderHeadTags, absoluteUrl, heroPreloadTags} = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
if (!HEAD_BLOCK.test(template)) throw new Error('index.html is missing the <!--seo:start--> block');
if (!template.includes(ROOT_DIV)) throw new Error('index.html is missing the empty #root element');

const fileFor = (routePath) => (routePath === '/' ? 'index.html' : `${routePath.slice(1)}.html`);

// Each page is a lazy-loaded chunk. Preloading it from the HTML lets the browser
// fetch it in parallel with the main bundle instead of after it.
const PAGE_SOURCES = {
  '/': 'src/pages/Home.tsx',
  '/about': 'src/pages/About.tsx',
  '/work': 'src/pages/Work.tsx',
  '/services': 'src/pages/Services.tsx',
  '/sectors': 'src/pages/Sectors.tsx',
  '/contact': 'src/pages/Contact.tsx',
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

  const html = template
    .replace(HEAD_BLOCK, () =>
      [
        renderHeadTags(getSeo(route.path)),
        // Home opens on a full-width photograph: fetch it straight away.
        ...(route.path === '/' ? heroPreloadTags() : []),
        ...preloadTags(route.path),
      ].join('\n    '),
    )
    .replace(ROOT_DIV, () => `<div id="root">${appHtml}</div>`);

  const file = fileFor(route.path);
  await fs.writeFile(path.join(distDir, file), html);
  console.log(`  prerendered ${route.path.padEnd(10)} -> dist/${file}  (${(html.length / 1024).toFixed(1)} kB)`);
}

// sitemap.xml: indexable pages only.
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...ROUTES.filter((r) => !r.noindex).map(
    (r) => `  <url>\n    <loc>${absoluteUrl(r.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  ),
  '</urlset>',
  '',
].join('\n');
await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`  wrote dist/sitemap.xml (${ROUTES.filter((r) => !r.noindex).length} URLs)`);

// Build-only files that must not be deployed.
await fs.rm(ssrDir, {recursive: true, force: true});
await fs.rm(path.join(distDir, '.vite'), {recursive: true, force: true});
