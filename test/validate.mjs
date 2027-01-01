// Static checks on the built site. Referral URLs are compared with the plan itself.
// Usage: node test/validate.mjs [directory]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'preview';
const fails = [];
let passed = 0;
const ok = (cond, msg) => { if (cond) passed++; else fails.push(msg); };
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const plan = readFileSync('Yono_Bhai_SEO_Website_Plan.md', 'utf8');
const register = [...plan.matchAll(/^\| (\d+) \| (.+?) \| <(https:[^>]+)> \|\r?$/gm)].map((m) => ({ no: +m[1], name: m[2], url: m[3] }));
ok(register.length === 61, `plan has ${register.length} listings`);
ok(new Set(register.map((r) => r.url)).size === 60, 'expected 60 distinct URLs');
ok(new Set(register.map((r) => new URL(r.url).hostname)).size === 58, 'expected 58 distinct hostnames');

const data = JSON.parse(readFileSync('data/platforms.json', 'utf8'));
ok(data.length === 61 && new Set(data.map((d) => d.id)).size === 61, 'data needs 61 unique IDs');
register.forEach((r, i) => ok(data[i].no === r.no && data[i].name === r.name && data[i].url === r.url, `data mismatch at ${r.no} ${r.name}`));

const facts = JSON.parse(readFileSync('data/platform-facts.json', 'utf8'));
ok(Object.keys(facts.platforms).sort().join() === data.map((d) => d.id).sort().join(), 'every listing needs recorded facts');

const walk = (d) => readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(dir).filter((f) => f.endsWith('.html')).map((f) => ({ route: '/' + path.relative(dir, f).replace(/\\/g, '/').replace(/index\.html$/, ''), html: readFileSync(f, 'utf8') }));
const home = pages.find((p) => p.route === '/').html;

const cards = home.split('<li class="card"').slice(1).map((c) => ({
  name: decode(c.match(/data-name="([^"]+)"/)[1]),
  h3: decode(c.match(/<h3><a href="\/[a-z0-9-]+\/">([^<]+)/)[1]),
  hrefs: [...c.split('</li>')[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
  tag: c.match(/<a class="visit"[^>]+>/)[0],
  host: c.match(/Destination: <\/span><span class="host-text">(.+?)<\/span>/)[1].replace('<wbr>', ''),
  shared: (c.match(/class="shared">([^<]+)/) || [])[1],
}));
ok(cards.length === 61, `home has ${cards.length} cards`);
for (const r of register) {
  const c = cards.filter((x) => x.name === r.name);
  ok(c.length === 1 && c[0].h3 === r.name, `${r.name}: expected one card`);
  if (!c[0]) continue;
  const id = data.find((d) => d.name === r.name).id;
  ok(c[0].hrefs.length === 2 && c[0].hrefs[0] === `/${id}/` && decode(c[0].hrefs[1]) === r.url, `${r.name}: URL differs from the plan`);
  const own = pages.find((p) => p.route === `/${id}/`)?.html || '';
  const outbound = [...own.replace(/<nav class="social"[\s\S]*?<\/nav>/, '').matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>/g)];
  ok(outbound.length === 1 && decode(outbound[0][1]) === r.url && /rel="sponsored nofollow noopener"/.test(outbound[0][0]), `${r.name}: its page must hold one outbound link, the plan's`);
  ok(own.indexOf('may earn a commission') > 0 && own.indexOf('may earn a commission') < own.indexOf(outbound[0]?.[0]), `${r.name}: disclosure must precede the link`);
  ok(own.includes(`“${facts.platforms[id].offer}”`) && own.includes(`datetime="${facts.checked}"`), `${r.name}: facts missing from its page`);
  ok(!/&(?!amp;)/.test(c[0].hrefs[1]), `${r.name}: unescaped ampersand`);
  ok(c[0].host === new URL(r.url).hostname, `${r.name}: hostname`);
  ok(/rel="sponsored nofollow noopener"/.test(c[0].tag) && /target="_blank"/.test(c[0].tag), `${r.name}: rel or target`);
}
const logos = [...home.matchAll(/id="p-([^"]+)"[\s\S]*?class="card-top">(?:<img class="tile" src="\/assets\/logos\/([^".]+)\.webp)?/g)];
ok(logos.length === 61 && logos.every(([, id, file]) => !file || file === id), 'a logo is on the wrong card');
ok(logos.filter((l) => l[2]).length === readdirSync('src/assets/logos').length, 'a logo file is unused');
ok(cards.filter((c) => c.shared).map((c) => c.name).sort().join() === ['Jaiho Spin', 'Maha Games', 'Rummy Zip', 'Rummy77', 'Spin Rummy', 'Top Rummy'].join(), 'shared-link flags');
ok(home.indexOf('may earn a commission') < home.indexOf('class="visit"'), 'disclosure must precede the first referral link');

// Homepage metadata must match the plan's block.
const production = !home.includes('name="robots" content="noindex"');
const origin = home.match(/rel="canonical" href="(.+?)\/"/)[1];
for (const line of plan.match(/```html\n([\s\S]+?)```/)[1].trim().split('\n')) ok(home.includes(line.replaceAll('{{ORIGIN}}', origin)), `home metadata missing: ${line}`);

const planRoutes = [...new Set([...plan.matchAll(/`(\/[a-z/-]*\/)`/g)].map((m) => m[1]))];
for (const r of planRoutes) ok(pages.some((p) => p.route === r), `missing planned route ${r}`);

const titles = new Set(), descs = new Set();
const ids = Object.fromEntries(pages.map((p) => [p.route, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
for (const { route, html } of pages) {
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  ok(title && !titles.has(title), `${route}: title missing or repeated`); titles.add(title);
  ok(desc && !descs.has(desc) && desc.length <= 165, `${route}: description missing, repeated or long (${desc?.length})`); descs.add(desc);
  ok((html.match(/<h1[ >]/g) || []).length === 1, `${route}: needs one h1`);
  ok(!/\{\{|undefined/.test(html), `${route}: placeholder`);
  const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => +m[1]);
  ok(levels.every((l, i) => !i || l <= levels[i - 1] + 1), `${route}: heading level skipped`);
  const all = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ok(all.length === new Set(all).size, `${route}: duplicate id`);
  if (route !== '/404.html') ok(html.includes(`<link rel="canonical" href="${origin}${route}">`), `${route}: canonical`);
  for (const [, block] of html.matchAll(/application\/ld\+json">(.+?)<\/script>/g)) {
    const graph = JSON.parse(block)['@graph'];
    const node = (type) => graph.find((n) => n['@type'] === type);
    const nodeIds = graph.map((n) => n['@id']);
    const refs = [...JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map((m) => m[1]);
    ok(nodeIds.every(Boolean) && new Set(nodeIds).size === nodeIds.length && refs.every((r) => nodeIds.includes(r)), `${route}: schema IDs do not link up`);
    ok(node('WebSite')?.name === 'Yono Bhai' && node('WebSite').url === origin + '/', `${route}: WebSite schema`);
    ok(existsSync(path.join(dir, new URL(node('Organization').logo.url).pathname)), `${route}: schema logo missing`);
    const pageNode = graph.find((n) => n['@id'] === `${origin}${route}#webpage`);
    ok(pageNode?.url === origin + route && pageNode.name === decode(title) && pageNode.description === decode(desc), `${route}: page schema differs from metadata`);
    const isGuide = /^\/guides\/.+/.test(route);
    ok(Boolean(node('Article')) === isGuide, `${route}: Article schema belongs on guides only`);
    if (isGuide) ok(node('Article').headline === decode(html.match(/<h1>(.+?)<\/h1>/)[1]) && html.includes(`datetime="${node('Article').dateModified}"`), `${route}: Article schema differs from page`);
    if (route !== '/') {
      const s = node('BreadcrumbList');
      const visible = [...html.match(/class="crumbs">(.+?)<\/ol>/)[1].matchAll(/<(?:a|span)[^>]*>([^<]+)/g)].map((m) => decode(m[1]));
      ok(s?.itemListElement.map((x) => x.name).join('|') === visible.join('|'), `${route}: breadcrumb schema differs from page`);
    }
  }
  const robots = html.match(/name="robots" content="([^"]+)"/)?.[1];
  ok(robots === (production && route !== '/404.html' ? 'index, follow, max-image-preview:large' : 'noindex'), `${route}: robots is ${robots}`);
  ok(title.length <= 60, `${route}: title may be cut off in search`);
  if (route !== '/404.html') for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) ok(html.includes(`="${tag}" content="`), `${route}: ${tag} missing`);
  if (route !== '/404.html') ok(html.includes('application/ld+json'), `${route}: no structured data`);
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [p, frag] = href.split('#');
    const target = (p || route).split('?')[0];
    if (/\.\w+$/.test(target) && target !== '/404.html') { ok(existsSync(path.join(dir, target)), `${route}: missing file ${href}`); continue; }
    ok(ids[target], `${route}: broken link ${href}`);
    if (frag) ok(ids[target]?.has(frag), `${route}: broken fragment ${href}`);
  }
}

const locs = [...readFileSync(path.join(dir, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);
ok(locs.sort().join() === pages.filter((p) => p.route !== '/404.html').map((p) => origin + p.route).sort().join(), 'sitemap must list every indexable page and nothing else');
ok(readFileSync(path.join(dir, 'robots.txt'), 'utf8').includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt sitemap line');

const config = JSON.parse(readFileSync('site.config.json', 'utf8'));
for (const { route, html } of pages) ok((html.split(`gtm.js?id=${config.gtmId}`).length - 1) === (production ? 1 : 0), `${route}: Google tag belongs once on production pages only`);
if (production) ok(readFileSync(path.join(dir, `${config.indexNowKey}.txt`), 'utf8') === config.indexNowKey, 'IndexNow key file');
for (const { route, html } of pages) {
  const social = html.match(/<nav class="social"[\s\S]*?<\/nav>/)?.[0] || '';
  const links = [...social.matchAll(/<a [^>]*href="([^"]+)"[^>]*>/g)];
  ok(links.map((l) => decode(l[1])).join() === Object.values(config.social).join() && links.every(([tag]) => /target="_blank" rel="me noopener" aria-label="Yono Bhai on \w+/.test(tag)), `${route}: social links`);
}
for (const { route, html } of pages) ok((html.split(`<script defer src="${config.umamiSrc}" data-website-id="${config.umamiId}" data-auto-buttons="true"></script>`).length - 1) === (production ? 1 : 0), `${route}: Umami tag belongs once on production pages only`);
for (const [name, id] of [['Google Analytics', config.gtmId], ['Umami', config.umamiId]]) ok(pages.find((p) => p.route === '/privacy/').html.includes(name) === Boolean(id), `privacy page must match the analytics in use: ${name}`);

const llms = readFileSync(path.join(dir, 'llms.txt'), 'utf8');
ok(/^# Yono Bhai\n\n> .+/.test(llms) && [...llms.matchAll(/\]\((.+?)\)/g)].map((m) => m[1]).sort().join() === locs.join(), 'llms.txt must link every sitemap page');

console.log(`${dir} (${production ? 'production' : 'preview, noindex'}): ${passed} checks passed, ${fails.length} failed`);
if (fails.length) { console.error(fails.map((f) => ' - ' + f).join('\n')); process.exit(1); }
