// Tells Bing and other IndexNow search engines about every sitemap page. Run after dist/ is live.
//   node scripts/indexnow.mjs
import { readFileSync } from 'node:fs';
const { indexNowKey: key } = JSON.parse(readFileSync('site.config.json', 'utf8'));
const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);
const { origin, host } = new URL(urlList[0]);
const keyLocation = `${origin}/${key}.txt`;
const get = async (url) => { const r = await fetch(url, { cache: 'no-store' }); return r.ok ? r.text() : ''; };
if ((await get(keyLocation)).trim() !== key || !(await get(`${origin}/`)).includes(`rel="canonical" href="${origin}/"`)) {
  console.error(`IndexNow skipped: the new site is not live at ${origin} yet.`);
  process.exit(1);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} pages${res.ok ? ', accepted' : ` - ${await res.text()}`}`);
process.exit(res.ok ? 0 : 1);
