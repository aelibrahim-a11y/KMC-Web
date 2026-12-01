/**
 * IndexNow: tells Bing (and Yandex, Seznam, Naver) that pages have changed,
 * so they re-crawl them within hours instead of waiting for the sitemap.
 *
 *   npm run indexnow            all pages in the sitemap
 *   npm run indexnow -- /work   only the pages given
 *
 * Run it after a release is live on www.kmc-lb.com, not before: the engines
 * fetch the pages straight away. The key is the 32-character name of the
 * public/<key>.txt file; IndexNow keys are public by design, the file proves
 * the site owner sent the ping.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'www.kmc-lb.com';
const SITE = `https://${HOST}`;

const keyFile = (await fs.readdir(path.join(root, 'public'))).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (public/<32 hex characters>.txt) found.');
const key = keyFile.slice(0, -4);

// Make sure the key file is live first, otherwise the engines reject the ping.
const live = await fetch(`${SITE}/${keyFile}`, {headers: {'cache-control': 'no-cache'}});
const liveText = (await live.text()).trim();
if (!live.ok || liveText !== key) {
  throw new Error(`${SITE}/${keyFile} is not live yet (HTTP ${live.status}). Upload the release first.`);
}

const args = process.argv.slice(2);
let urlList;
if (args.length) {
  urlList = args.map((p) => (p.startsWith('http') ? p : SITE + (p.startsWith('/') ? p : '/' + p)));
} else {
  const sitemap = await (await fetch(`${SITE}/sitemap.xml`, {headers: {'cache-control': 'no-cache'}})).text();
  urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urlList.length) throw new Error('No URLs to submit.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {'content-type': 'application/json; charset=utf-8'},
  body: JSON.stringify({host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList}),
});
// 200 = accepted, 202 = accepted, key check pending. Anything else is an error.
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
urlList.forEach((u) => console.log('  ' + u));
if (![200, 202].includes(res.status)) {
  console.error(await res.text());
  process.exit(1);
}
