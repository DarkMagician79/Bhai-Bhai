// Browser checks. Needs the preview server running.
// Usage: node test/browser.mjs [chrome|webkit|firefox] [http://localhost:4173]
import * as pw from 'playwright-core';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const engine = process.argv[2] || 'chrome';
const base = process.argv[3] || 'http://localhost:4173';
const browser = engine === 'chrome' ? await pw.chromium.launch({ channel: 'chrome' }) : await pw[engine].launch();
const axeSource = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const urls = Object.fromEntries([...readFileSync('Yono_Bhai_SEO_Website_Plan.md', 'utf8').matchAll(/^\| \d+ \| (.+?) \| <(https:[^>]+)> \|/gm)].map((m) => [m[1], m[2]]));
const routes = [...(await (await fetch(base + '/sitemap.xml')).text()).matchAll(/<loc>https?:\/\/[^/]+(.+?)<\/loc>/g)].map((m) => m[1]);
const ids = JSON.parse(readFileSync('data/platforms.json', 'utf8')).map((p) => p.id);
const platformRoutes = routes.filter((r) => ids.includes(r.slice(1, -1)));
// Platform pages share one template, so the slow checks use the ones that differ most. All 61 get the quick check below.
const mixed = routes.filter((r) => !platformRoutes.includes(r) || ['/101z/', '/jaiho-slot/', '/rumble-rummy/', '/yono-games/', '/yes-spin/', '/top-rummy/'].includes(r));

const tests = {};
const names = (page) => page.locator('.card:visible h3').allTextContents();
const card = (page, name) => page.locator(`.card[data-name="${name}"]`);

tests['search, ranking, clear, empty state'] = async ({ page }) => {
  await page.goto(base);
  const s = page.locator('#search');
  for (const [q, first] of [['yono777', 'Yono 777'], ['YONO-777', 'Yono 777'], ['  rummy 77 ', 'Rummy77'], ['101z', '101Z'], ['spin rummy', 'Spin Rummy'], ['uonovipfast', 'Yono VIP'], ['dhanwingames.com', 'Yes Spin'], [urls['IND Rummy'], 'IND Rummy']]) {
    await s.fill(q);
    assert.equal((await names(page))[0], first, q);
  }
  await s.fill('rummyzip9.com');
  assert.deepEqual(await names(page), ['Jaiho Spin', 'Rummy Zip']);
  assert.equal(await page.locator('#result-count').textContent(), '2 of 61 platforms');
  await page.waitForFunction(() => document.querySelector('#announcer').textContent === '2 platforms shown');
  await page.locator('.search-clear').click();
  assert.equal((await names(page)).length, 61);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
  await s.fill('zzzz');
  assert.equal(await page.locator('#empty-title').textContent(), 'No platforms match');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  assert.equal((await names(page)).length, 61);
};
tests['instant matches: highlight, keys, jump'] = async ({ page }) => {
  await page.goto(base);
  const s = page.locator('#search');
  await s.pressSequentially('yono7');
  assert.deepEqual(await page.locator('#suggest strong').allTextContents(), ['Yono 777']);
  assert.equal(await card(page, 'Yono 777').locator('h3 mark').textContent(), 'Yono 7');
  await s.fill('rummy');
  assert.equal(await page.locator('#suggest a').count(), 4);
  await page.keyboard.press('Escape');
  assert.ok(!(await page.locator('#suggest').isVisible()));
  assert.equal(await s.inputValue(), 'rummy');
  await s.fill('uonovip');
  assert.equal(await card(page, 'Yono VIP').locator('.host mark').textContent(), 'uonovip');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.closest('.card')?.dataset.name), 'Yono VIP');
  assert.equal(page.context().pages().length, 1);
  await page.locator('[data-filter=all]').click();
  await s.fill('');
  assert.equal(await page.locator('.card mark').count(), 0);
};
tests['every logo loads'] = async ({ page }) => {
  await page.goto(base);
  const imgs = page.locator('img.tile');
  await imgs.evaluateAll((all) => Promise.all(all.map((i) => { i.loading = 'eager'; return i.decode(); })));
  assert.ok((await imgs.count()) > 0);
  assert.ok(await imgs.evaluateAll((all) => all.every((i) => i.naturalWidth === 168 && i.width === 56)));
};
tests['checklist progress and sticky filters'] = async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  for (const b of await page.locator('.checks input').all()) await b.check();
  assert.match(await page.locator('#check-status').textContent(), /^All 4 checked/);
  await page.evaluate(() => scrollTo({ top: 6000, behavior: 'instant' }));
  assert.equal(Math.round(await page.locator('.filters').evaluate((e) => e.getBoundingClientRect().top)), 64);
  await page.locator('[data-filter=yono]').click();
  await page.waitForTimeout(400);
  assert.ok(await page.locator('#platforms-title').evaluate((e) => { const t = e.getBoundingClientRect().top; return t >= 64 && t < 300; }), 'results return to view');
};
tests['reduced motion disables animation'] = async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(base);
  await page.locator('[data-filter=yono]').click();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
};
tests['filters, sort, shareable fragment'] = async ({ page }) => {
  await page.goto(base);
  for (const [f, n] of Object.entries({ yono: /yono/i, jaiho: /jaiho/i, rummy: /rummy/i, slots: /slot/i, spin: /spin/i })) {
    await page.locator(`[data-filter=${f}]`).click();
    const want = Object.keys(urls).filter((x) => n.test(x));
    const got = await names(page);
    assert.deepEqual([...got].sort(), want.sort(), f);
    assert.equal(await page.locator(`[data-filter=${f}] .n`).textContent(), String(want.length));
    assert.equal(new URL(page.url()).hash, `#filter=${f}`);
  }
  await page.locator('[data-filter=all]').click();
  const az = await names(page);
  assert.equal(new Set(az).size, 61);
  await page.locator('#sort').selectOption('za');
  assert.deepEqual(await names(page), az.reverse());
  const p2 = await page.context().newPage();
  await p2.goto(base + '/#filter=jaiho');
  assert.equal((await names(p2)).length, 7);
};
tests['copy gives the exact URL for all 61'] = async ({ page }) => {
  await page.addInitScript(() => { window.copied = []; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.copied.push(t); } } }); });
  await page.goto(base);
  const order = await names(page);
  await page.evaluate(() => document.querySelectorAll('.copy').forEach((b) => b.click()));
  await page.waitForFunction(() => window.copied.length === 61);
  assert.deepEqual(await page.evaluate(() => window.copied), order.map((n) => urls[n]));
  assert.deepEqual(await page.locator('.visit').evaluateAll((a) => a.map((x) => x.href)), order.map((n) => urls[n]));
  assert.equal(page.context().pages().length, 1);
  await page.waitForFunction(() => /copied/.test(document.querySelector('#announcer').textContent));
};
tests['copy fallback shows a selectable URL'] = async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) } }));
  await page.goto(base);
  await card(page, 'Yono Rummy').locator('.copy').click();
  const f = card(page, 'Yono Rummy').locator('.copy-fallback input');
  assert.equal(await f.inputValue(), urls['Yono Rummy']);
  assert.equal(await f.evaluate((e) => e.selectionEnd - e.selectionStart), urls['Yono Rummy'].length);
};
tests['saved list persists, counts, removes, handles focus'] = async ({ page }) => {
  await page.goto(base);
  await page.locator('.tools a[href="/#saved"]').click();
  assert.equal(await page.locator('#empty-title').textContent(), 'No saved platforms yet');
  await page.getByRole('button', { name: 'Browse platforms' }).click();
  for (const n of ['101Z', 'Yono VIP', 'Top Rummy']) await card(page, n).locator('.save').click();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage['yonobhai.saved'])), ['101z', 'yono-vip', 'top-rummy']);
  await page.goto(base + '/about/');
  assert.equal(await page.locator('.tools .badge').textContent(), '3');
  await page.locator('.tools a[href="/#saved"]').click();
  await page.waitForURL(/#saved/);
  assert.deepEqual(await names(page), ['101Z', 'Top Rummy', 'Yono VIP']);
  await card(page, '101Z').locator('.save').click();
  assert.equal(await page.evaluate(() => document.activeElement.closest('.card')?.dataset.name), 'Top Rummy');
  assert.equal(await page.locator('.tools .badge').textContent(), '2');
  await page.evaluate(() => { localStorage['yonobhai.saved'] = '["retired-id","101z"]'; });
  await page.reload();
  assert.deepEqual(await names(page), ['101Z']);
  assert.equal(await page.locator('.tools .badge').textContent(), '1');
};
tests['saving works when storage is blocked'] = async ({ page }) => {
  await page.addInitScript(() => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('blocked', 'SecurityError'); } }); });
  await page.goto(base);
  await card(page, '101Z').locator('.save').click();
  assert.equal(await page.locator('.tools .badge').textContent(), '1');
  assert.ok(await page.locator('#storage-note').isVisible());
  await page.locator('[data-filter=saved]').click();
  assert.deepEqual(await names(page), ['101Z']);
};
tests['view and scroll are restored on return'] = async ({ page }) => {
  await page.goto(base);
  await page.locator('#search').fill('rummy');
  await page.locator('#sort').selectOption('za');
  const before = await names(page);
  await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
  await page.waitForTimeout(100);
  await page.evaluate(() => { location.href = '/about/'; });
  await page.waitForURL(/about/);
  await page.goBack();
  await page.waitForLoadState('load');
  await page.waitForTimeout(300);
  assert.deepEqual(await names(page), before);
  assert.equal(await page.locator('#search').inputValue(), 'rummy');
  const y = await page.evaluate(() => scrollY);
  assert.ok(Math.abs(y - 1500) < 40, `scroll ${y}`);
};
tests['mobile menu: focus, Escape, links'] = async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(base);
  const open = page.locator('.menu-open');
  await open.click();
  assert.ok(await page.locator('.menu').isVisible());
  assert.deepEqual(await page.locator('.menu nav a').allTextContents(), ['Platforms', 'Bonus checklist', 'Guides', 'FAQ', 'About', 'Contact', 'Search', 'Saved']);
  await page.keyboard.press('Escape');
  assert.ok(await open.evaluate((e) => e === document.activeElement), 'focus returns');
  await open.click(); await page.locator('.menu-close').click();
  assert.ok(await open.evaluate((e) => e === document.activeElement));
  await open.click(); await page.locator('.menu a[href="/#search"]').click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
  for (const [href, sel] of [['/#faq', '#faq h2'], ['/#bonus-checklist', '#bonus-checklist'], ['/#platforms', '#platforms-title']]) {
    await open.click(); await page.locator(`.menu a[href="${href}"]`).click();
    await page.waitForTimeout(900);
    assert.ok(!(await page.locator('.menu').isVisible()));
    const top = await page.locator(sel).evaluate((e) => e.getBoundingClientRect().top);
    assert.ok(top >= 60 && top < 400, `${href} heading at ${top}`);
  }
  const g = page.locator('.footer-group button').nth(3);
  assert.equal(await g.getAttribute('aria-expanded'), 'false');
  await g.click();
  assert.ok(await page.getByRole('link', { name: 'Responsible play' }).isVisible());
};
tests['search shortcut from another page'] = async ({ page }) => {
  await page.goto(base + '/about/');
  await page.locator('.tools a[href="/#search"]').click();
  await page.waitForURL(/#search/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
};
tests['report form copies safe text'] = async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { window.copied = t; } } }));
  await page.goto(base + '/contact/#report-link');
  await page.locator('#report-listing').selectOption('Yono VIP');
  await page.locator('#report-problem').fill('Opens another site');
  await page.getByRole('button', { name: 'Copy report' }).click();
  await page.waitForFunction(() => window.copied);
  assert.equal(await page.evaluate(() => window.copied), 'Listing: Yono VIP\nProblem: Opens another site');
};
tests['events fire once without private data'] = async ({ page }) => {
  await page.addInitScript(() => { window.ev = []; document.addEventListener('yonobhai:track', (e) => window.ev.push(e.detail)); addEventListener('click', (e) => { if (e.target.closest('.visit')) e.preventDefault(); }, true); });
  await page.goto(base);
  await card(page, '101Z').locator('.visit').click();
  await card(page, '101Z').locator('.save').click();
  await page.locator('[data-filter=yono]').click();
  await page.locator('#search').fill('secretquery');
  await page.waitForTimeout(1000);
  const ev = await page.evaluate(() => window.ev);
  assert.deepEqual(ev.map((e) => e.event), ['platform_click', 'save_platform', 'filter_used', 'search_no_results']);
  assert.ok(!/http|code=|secretquery/.test(JSON.stringify(ev)));
};
tests['works without JavaScript'] = async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
  const page = await ctx.newPage();
  await page.goto(base);
  assert.equal(await page.locator('.visit:visible').count(), 61);
  assert.equal(await page.locator('.copy:visible, .save:visible, #search:visible, .menu-open:visible').count(), 0);
  assert.equal(await page.locator('.desktop-nav a:visible').count(), 5);
  assert.equal(await page.locator('.footer-group a:visible').count(), 16);
  await page.locator('summary').first().click();
  await page.locator('details p').first().waitFor({ state: 'visible' });
  await ctx.close();
};
tests['server returns genuine 404s and redirects'] = async () => {
  const r = await fetch(base + '/nope/');
  assert.equal(r.status, 404); assert.match(await r.text(), /Page not found/);
  assert.equal((await fetch(base + '/about', { redirect: 'manual' })).status, 301);
  assert.equal((await fetch(base + '/..%2fsite.config.json')).status, 404);
  for (const p of [...routes, '/robots.txt', '/sitemap.xml']) assert.equal((await fetch(base + p)).status, 200, p);
};
for (const width of [320, 360, 390, 768, 1024, 1440]) tests[`layout and axe at ${width}px`] = async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width, height: 800 });
  for (const r of [...mixed, '/missing']) {
    await page.goto(base + r);
    const bad = await page.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push(`overflow ${document.documentElement.scrollWidth}`);
      for (const e of document.querySelectorAll('button, select, input, .visit, .tool, .desktop-nav a, footer a, summary')) {
        const b = (e.type === 'checkbox' ? e.closest('label') : e).getBoundingClientRect(); // the label is the target
        if (b.width && b.height < 43.5) out.push(`small target ${e.textContent.trim().slice(0, 30)} ${b.height}`);
      }
      for (const e of document.querySelectorAll('.visit, .copy, .card h3, .host, .filters button, .tool')) if (e.scrollWidth > e.clientWidth + 1) out.push(`clipped ${e.textContent.trim()}`);
      return out;
    });
    assert.deepEqual(bad, [], r);
    if (engine === 'chrome' && (width === 360 || width === 1440)) {
      await page.evaluate(axeSource);
      const v = await page.evaluate(async () => (await axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => `${x.id}: ${x.nodes.slice(0, 3).map((n) => n.html.slice(0, 120)).join(' ;; ')}`));
      assert.deepEqual(v, [], `axe ${r}`);
    }
  }
  await page.goto(base);
  const splitEndings = () => page.locator('.card:visible .host-text').evaluateAll((all) => all.filter((e) => {
    const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    const tops = [];
    let pos = 0;
    while (walk.nextNode()) for (let i = 0; i < walk.currentNode.length; i++, pos++) {
      if (pos < e.textContent.lastIndexOf('.')) continue;
      const r = document.createRange();
      r.setStart(walk.currentNode, i);
      r.setEnd(walk.currentNode, i + 1);
      tops.push(r.getBoundingClientRect().top);
    }
    return Math.max(...tops) - Math.min(...tops) > 4;
  }).map((e) => e.textContent));
  assert.deepEqual(await splitEndings(), [], 'address ending split');
  await page.locator('#search').fill('com');
  assert.ok(await page.locator('.card:visible .host-text mark').count() > 20);
  assert.deepEqual(await splitEndings(), [], 'address ending split after search');
  assert.equal(await page.locator('#cards').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length), { 1024: 3, 1440: 4 }[width] || 2, 'columns');
  assert.equal(await page.locator('.checks').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length), width >= 960 ? 4 : 2, 'checklist columns');
  assert.deepEqual(await page.locator('.checks label').evaluateAll((all) => all.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)), [], 'checklist clipped');
};

tests['pages do not jump while loading'] = async ({ page }) => {
  if (engine !== 'chrome') return; // only Chromium reports layout shifts
  await page.route(/\.(js|woff2)/, async (r) => { await new Promise((done) => setTimeout(done, 200)); await r.continue(); });
  await page.addInitScript(() => {
    window.shift = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.shift += e.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  for (const [width, height] of [[320, 1200], [412, 823], [1350, 940]]) {
    await page.setViewportSize({ width, height });
    for (const r of [...mixed, '/missing']) {
      await page.goto(base + r);
      await page.waitForTimeout(250);
      const shift = await page.evaluate(() => window.shift);
      assert.ok(shift < .02, `${r} at ${width}px shifts by ${shift}`);
    }
  }
};

tests['footer links stay available if the script fails'] = async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.route(/app\.js/, (r) => r.fulfill({ status: 404 }));
  await page.goto(base + '/guides/');
  const tops = await page.locator('.guide-list li').evaluateAll((all) => all.map((e) => e.getBoundingClientRect().top));
  assert.equal(tops[0], tops[1], 'guides sit side by side');
  await page.locator('.footer-group a').first().waitFor({ state: 'visible' });
};

// A desktop window's scrollbar takes about 15px that the style rules still count, so leave room for it.
tests['the header fits at every narrow width'] = async ({ page }) => {
  await page.goto(base);
  for (const width of [375, 383, 389, 390, 398, 412, 413, 414, 430, 480]) {
    await page.setViewportSize({ width, height: 700 });
    const right = await page.evaluate(() => document.querySelector('.menu-open').getBoundingClientRect().right);
    assert.ok(right <= width - 15, `${width}px: menu button ends at ${right}`);
  }
};

for (const width of [390, 960, 1024, 1280, 1366, 1440, 1920]) tests[`social links stay clear of the page at ${width}px`] = async ({ page }) => {
  await page.setViewportSize({ width, height: 640 });
  for (const r of ['/', '/contact/', '/101z/']) {
    await page.goto(base + r);
    const rail = page.locator('.social');
    assert.equal(await rail.locator('a').count(), 5);
    if (width < 960) { assert.equal(await rail.evaluate((e) => getComputedStyle(e).position), 'static'); continue; }
    const covered = await page.evaluate(async () => {
      const out = new Set();
      const s = document.querySelector('.social').getBoundingClientRect();
      if (s.top < 64 || s.bottom > innerHeight || s.right > innerWidth) out.add('rail leaves the screen');
      for (let y = 0; y < document.documentElement.scrollHeight; y += 300) {
        scrollTo({ top: y, behavior: 'instant' });
        for (const e of document.querySelectorAll('main :is(a, button, p, li, h1, h2, h3, td, input, select), footer :is(a, p, h2)')) {
          if (e.closest('.social')) continue;
          const b = e.getBoundingClientRect();
          if (b.width && b.right > s.left && b.left < s.right && b.bottom > s.top && b.top < s.bottom) out.add(e.outerHTML.slice(0, 80));
        }
      }
      return [...out];
    });
    assert.deepEqual(covered, [], r);
  }
};

tests['a card title opens its platform page'] = async ({ page }) => {
  assert.equal(platformRoutes.length, 61);
  await page.goto(base);
  await card(page, '101Z').locator('h3 a').click();
  await page.waitForURL('**/101z/');
};

for (const width of [320, 390]) for (const half of [0, 1]) tests[`platform pages at ${width}px, part ${half + 1}`] = async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  for (const r of platformRoutes.filter((_, i) => i % 2 === half)) {
    await page.goto(base + r);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${r} overflows`);
    assert.ok(await page.locator('.facts').evaluateAll((all) => all.length > 0 && all.every((e) => e.scrollWidth <= e.clientWidth + 1)), `${r} facts table is cut off`);
    assert.ok(await page.locator('.platform-visit a').isVisible(), r);
    assert.ok(await page.locator('.head-title img').evaluate((i) => i.complete && i.naturalWidth === 168), `${r} logo`);
  }
};

const queue = Object.entries(tests);
let failed = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let t; (t = queue.shift());) {
    const [name, fn] = t;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/404|Skipped ViewTransition due to document being hidden/.test(m.text())) errors.push(m.text()); });
    try { await fn({ page, browser }); assert.deepEqual(errors, []); console.log(`ok   ${name}`); }
    catch (e) { failed++; console.log(`FAIL ${name}\n     ${e.message.slice(0, 900)}`); }
    await ctx.close();
  }
}));
await browser.close();
console.log(`${engine}: ${Object.keys(tests).length - failed} of ${Object.keys(tests).length} passed`);
process.exit(failed ? 1 : 0);
