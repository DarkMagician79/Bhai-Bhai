// Builds the static site from data/platforms.json, site.config.json and src/.
//   node build.mjs               -> preview/ (noindex, localhost origin)
//   node build.mjs --production  -> dist/    (fails until site.config.json is complete)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout } from './src/layout.mjs';
import { pages } from './src/pages.mjs';
import { platformPages } from './src/platforms.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(path.join(here, p));
const production = process.argv.includes('--production');
const config = JSON.parse(read('site.config.json'));
if (process.env.SITE_ORIGIN) config.origin = process.env.SITE_ORIGIN;
if (process.env.CONTACT_EMAIL) config.contactEmail = process.env.CONTACT_EMAIL;
if (process.env.OPERATOR_NAME) config.operatorName = process.env.OPERATOR_NAME;

const platforms = JSON.parse(read('data/platforms.json'));
const facts = JSON.parse(read('data/platform-facts.json'));

if (production) {
  const problems = [];
  if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(config.origin)) problems.push('origin must be a final https:// origin with no trailing slash');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(config.contactEmail)) problems.push('contactEmail must be a monitored inbox');
  if (!config.operatorName) problems.push('operatorName is empty');
  if (config.locationAndAudienceConfirmed !== true) problems.push('locationAndAudienceConfirmed must be true once you have confirmed that promoting these platforms is lawful for your audience');
  if (problems.length) {
    console.error('Production build stopped. Fix site.config.json:\n - ' + problems.join('\n - '));
    process.exit(1);
  }
  const open = platforms.filter((p) => p.reviewStatus !== 'confirmed');
  if (open.length) console.warn(`Warning: ${open.length} listings are not marked "confirmed" in data/platforms.json.`);
} else {
  config.origin = process.env.SITE_ORIGIN || 'http://localhost:4173';
}

// Derived listing fields: hostname, alphabetical position and shared-link notes.
const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const collator = new Intl.Collator('en', { numeric: true });
const code = (p) => new URL(p.url).searchParams.get('code');
for (const p of platforms) {
  p.host = new URL(p.url).hostname;
  p.facts = facts.platforms[p.id];
  const others = platforms.filter((o) => o !== p);
  const logo = `src/assets/logos/${p.id}.webp`;
  p.logo = existsSync(path.join(here, logo)) ? `/assets/logos/${p.id}.webp?v=${createHash('sha256').update(read(logo)).digest('hex').slice(0, 10)}` : '';
  const same = others.filter((o) => o.url === p.url);
  const near = others.filter((o) => o.url !== p.url && new URL(o.url).hostname === p.host && code(o) === code(p));
  p.shared = same.length ? `Same link as ${same.map((o) => o.name).join(', ')}`
    : near.length ? `Same site and referral code as ${near.map((o) => o.name).join(', ')}` : '';
}
platforms.sort((a, b) => collator.compare(key(a.name), key(b.name)));
platforms.forEach((p, i) => { p.order = i; });

const outDir = path.join(here, production ? 'dist' : 'preview');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(path.join(outDir, 'assets'), { recursive: true });
cpSync(path.join(here, 'src/assets'), path.join(outDir, 'assets'), { recursive: true });
if (!existsSync(path.join(outDir, 'assets/yono-bhai-guide.jpg'))) console.warn('Warning: social image missing. Run npm run social-image.');

const version = (f) => createHash('sha256').update(read(`src/assets/${f}`)).digest('hex').slice(0, 10);
const assets = { css: `/assets/style.css?v=${version('style.css')}`, js: `/assets/app.js?v=${version('app.js')}` };

const site = { config, platforms, checked: facts.checked, assets, production, year: new Date().getFullYear() };
const all = [...pages(site), ...platformPages(site)];
for (const page of all) {
  const html = layout(site, page);
  if (/\{\{|undefined|\[object Object\]/.test(html)) { console.error(`Unresolved placeholder in ${page.path}`); process.exit(1); }
  const file = page.path.endsWith('/') ? `${page.path}index.html` : page.path;
  mkdirSync(path.dirname(path.join(outDir, file)), { recursive: true });
  writeFileSync(path.join(outDir, file), html);
}

const urls = all.filter((p) => !p.noindex);
writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${config.origin}${p.path}</loc><lastmod>${p.updated || config.contentUpdated}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.origin}/sitemap.xml\n`);
const plain = (s) => s.replace(/ \| Yono Bhai$/, '');
const entry = (p) => `- [${plain(p.title)}](${config.origin}${p.path}): ${p.description}`;
const [homePage, ...rest] = urls;
writeFileSync(path.join(outDir, 'llms.txt'), `# Yono Bhai

> ${homePage.description}

Yono Bhai is a directory of ${platforms.length} game referral links. It does not run any listed platform, hold accounts or set bonus terms. It may earn a commission when someone uses a referral link.

- Adults only. Playing for money involves a risk of loss and is not lawful everywhere. In India, the Promotion and Regulation of Online Gaming Act, 2025 prohibits online money games.
- A referral code does not confirm a bonus. Platform pages quote the offer shown on each website and list the terms it leaves out.
- A listing is not an endorsement. We opened each website on ${facts.checked}. Operators, licences and offers have not been verified.

## Directory

${entry(homePage)}

## Guides

${rest.filter((p) => p.path.startsWith('/guides/')).map(entry).join('\n')}

## Platforms

${rest.filter((p) => p.platform).map(entry).join('\n')}

## About and policies

${rest.filter((p) => !p.platform && !p.path.startsWith('/guides/')).map(entry).join('\n')}
`);
if (production && config.indexNowKey) writeFileSync(path.join(outDir, `${config.indexNowKey}.txt`), config.indexNowKey);
console.log(`Built ${all.length} pages and ${platforms.length} listings into ${path.basename(outDir)}/`);
