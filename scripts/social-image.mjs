// Renders the 1200 x 630 social image with a local Chromium browser.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const font = readFileSync('src/assets/bricolage.woff2').toString('base64');
const mark = `<img src="data:image/jpeg;base64,${readFileSync('YonoBhai Logo.jpg').toString('base64')}">`;
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font});font-weight:200 800}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:64px 80px 44px;background:#08703f;color:#fff;font-family:B;display:flex;flex-direction:column;justify-content:space-between}
.m{display:flex;align-items:center;gap:28px;font-size:64px;font-weight:700;letter-spacing:-.015em}.m img{width:136px;border-radius:24%}
h1{margin:0;font-size:138px;line-height:1.24;font-weight:760;letter-spacing:-.035em}mark{background:#ffd52e;color:#053420;border-radius:18px;padding:0 18px 8px;margin-left:-10px}</style><div class="m">${mark}Yono Bhai</div><h1><mark>Sign up bonus</mark><br>guide</h1>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'src/assets/yono-bhai-guide.jpg', type: 'jpeg', quality: 86 });
await browser.close();
