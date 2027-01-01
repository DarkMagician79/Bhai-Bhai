// One page per listing at /<id>/. Everything here comes from data/platform-facts.json,
// which records what each platform's own website showed on the date in "checked".
import { esc } from './layout.mjs';

const ANCHOR = {
  Rummy: 'rummy', 'Teen Patti': 'teen-patti', 'Texas Poker': 'texas-poker', Domino: 'domino', Ludo: 'ludo', 'Dragon Tiger': 'dragon-tiger',
  'Andar Bahar': 'andar-bahar', '7 Up Down': 'seven-up-down', Aviator: 'crash', 'Chicken Road 2': 'crash',
};
const list = (a, word = 'and') => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${word} ${a.at(-1)}`);
const day = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const domainOf = (host) => host.split('.').slice(-2).join('.');

const offerText = (offer) => {
  if (offer === 'Two Welcome Bonus') return 'It gives no amount and does not say what the two bonuses are.';
  if (offer.includes('₹')) return 'That is a very large figure, and the page does not say how it is made up or how many people receive it.';
  if (offer.includes('Up to')) return '“Up to” means many people may get less, and the page does not say what decides the amount.';
  return 'It gives no currency, so it is not clear whether 100 means rupees, points or play credit.';
};

const related = (p, all) => {
  const score = (o) => o.tags.filter((t) => p.tags.includes(t)).length * 100 - Math.abs(o.order - p.order);
  return all.filter((o) => o !== p).sort((a, b) => score(b) - score(a) || a.order - b.order).slice(0, 6).sort((a, b) => a.order - b.order);
};

// Listings whose link does not open the app's main website: the main website comes first, with its own check date.
// main.before holds question sections ({ h, html }) shown above the main website table.
const mainSite = (p, name) => {
  const m = p.facts.main;
  if (!m) return '';
  const when = day(m.checked);
  const rows = [
    ['Games claimed', m.games],
    ['Games named', esc(m.shown.join(', '))],
    m.companies ? ['Companies named', `${list(m.companies.map((c) => `“${esc(c)}”`))} (not verified)`] : ['Company named', `“${esc(m.company)}” (not verified)`],
    ['Support email', m.email],
    ['App', `Android APK, about ${m.appMB} MB${m.appDate ? `, dated ${day(m.appDate)}` : ''}`],
    m.age && ['Age rule', esc(m.age)],
    m.excluded && ['Regions its terms exclude', esc(list(m.excluded))],
    ['Web address registered', day(m.domainDate)],
    ['Registration or licence number', m.noLicence || 'None found on the home page'],
  ].filter(Boolean);
  return `${(m.before || []).map((s) => `<h2>${s.h}</h2>\n${s.html}\n`).join('')}<h2>${name}’s main website</h2>
<div class="table-wrap facts"><table>
<caption>What <code>${m.host}</code> showed on ${when}</caption>
<tbody>
${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('\n')}
</tbody></table></div>
${m.compare ? `<h2>Which games does ${name} show?</h2>
<p>The two websites do not show the same list.</p>
<div class="table-wrap facts"><table>
<caption>Games shown on <code>${m.host}</code> (main website) and <code>${p.host}</code> (linked website)</caption>
<thead><tr><th scope="col">Game</th><th scope="col">Main</th><th scope="col">Linked</th></tr></thead>
<tbody>
${m.compare.map(([g, a, b]) => `<tr><th scope="row">${esc(g)}</th><td>${a}</td><td>${b}</td></tr>`).join('\n')}
</tbody></table></div>
` : ''}<h2>Claims that do not fit together</h2>
<ul>${m.mismatch.map((x) => `<li>${x}</li>`).join('')}</ul>
${m.linked ? `<h2>Are ${m.host} and ${p.host} connected?</h2>
<p>${m.linked} The rest of this page describes <code>${p.host}</code>.</p>` : `<h2>${m.host} and ${p.host}</h2>
<p>The button on this page is a referral link, and it opens <code>${p.host}</code>, not the main website. That page claims ${p.facts.games} games and names no company. We found nothing that shows how the two are connected. The rest of this page describes <code>${p.host}</code>.</p>`}
${m.yono ? `<h2>Is ${name} a Yono app?</h2>
<p>${m.yono}</p>
` : ''}`;
};

export function platformPages({ platforms, checked }) {
  const when = day(checked);
  return platforms.map((p) => {
    const f = p.facts;
    const name = esc(p.name);
    const brand = f.opens || p.name;
    const slots = !f.shown.includes('Rummy');
    const twin = platforms.filter((o) => o !== p && o.host === p.host);
    const age = Math.round((new Date(checked) - new Date(f.domainDate)) / 86400000);
    const channels = f.channels.length;
    const gameLinks = f.shown.map((g) => `<li>${ANCHOR[g] ? `<a href="/guides/games/#${ANCHOR[g]}">${g}</a>` : esc(g)}</li>`).join('');
    const notes = [
      f.opens && `<strong>The name changes.</strong> The ${name} link opens a website that calls itself ${esc(f.opens)}${twin.length ? `, the same website as our <a href="/${twin[0].id}/">${esc(twin[0].name)}</a> listing` : ''}. Make sure that is the platform you want before you register.`,
      f.redirect && `<strong>The address changes.</strong> <code>${p.host}</code> forwards you to <code>${f.redirect}</code>.`,
      !f.opens && twin.length && `<strong>Shared website.</strong> Our <a href="/${twin[0].id}/">${esc(twin[0].name)}</a> listing opens this same website.`,
      f.note && `<strong>Something does not match.</strong> ${esc(f.note)}`,
      f.otherBrand && `<strong>Another brand’s name.</strong> The games heading on the page says “Top Games On ${f.otherBrand}”, not ${esc(brand)}.`,
      age < 100 && `<strong>New web address.</strong> <code>${domainOf(p.host)}</code> was registered on ${day(f.domainDate)}, ${age} days before our check, so it has little history to judge it by.`,
      !channels && `<strong>No contact links.</strong> We found no support chat or social media links on the page.`,
    ].filter(Boolean);
    return {
      path: `/${p.id}/`, crumbs: [], crumb: p.name, platform: p.id, h1: p.name, logo: p.logo,
      title: `${p.name}: games, app and bonus check | Yono Bhai`,
      updated: f.main?.checked,
      description: f.main?.description ? f.main.description : f.main ? `${p.name}’s main website is ${f.main.host}. It claims ${f.main.games} games and names a company, but some claims do not fit. See what to check first.` : `${p.name} advertises ${f.games} games and “${f.offer}”. See the games shown, the app, ${channels ? 'support channels' : 'missing support links'} and what its website leaves out.`,
      lead: f.main?.lead ? f.main.lead : f.main
        ? `${p.name}’s main website is ${f.main.host}. It advertises more than ${parseInt(f.main.games, 10)} games and names “${f.main.company}” as the company behind the app. The page also contains copied text and claims that do not fit together, so check it carefully.`
        : f.opens
        ? `The ${p.name} link opens ${f.opens}, which advertises ${f.games} games${slots ? ', mostly slots' : ''}. Here is what its website says and what it leaves out.`
        : `${p.name} advertises ${f.games} games${slots ? ', mostly slots' : ''} in an Android app. Here is what its website says and what it leaves out.`,
      body: `<p class="updated">${f.main ? `Main website checked <time datetime="${f.main.checked}">${day(f.main.checked)}</time>. Linked website checked` : 'Website checked'} <time datetime="${checked}">${when}</time></p>
<p class="disclosure"><strong>Referral link.</strong> Yono Bhai may earn a commission if you use the link below. <a href="/referral-disclosure/">Read the disclosure</a></p>
<p class="platform-visit"><a class="button" href="${esc(p.url)}" target="_blank" rel="sponsored nofollow noopener">Visit ${name}<span class="vh"> (opens in a new tab)</span></a> <span>Opens <code>${p.host}</code></span></p>
${mainSite(p, name)}<h2>${f.main ? p.host : name} at a glance</h2>
<div class="table-wrap facts"><table>
<caption>What the website showed on ${when}</caption>
<tbody>
<tr><th scope="row">Name on the website</th><td>${esc(brand)}</td></tr>
<tr><th scope="row">Games advertised</th><td>${f.games}</td></tr>
<tr><th scope="row">Offer advertised</th><td>“${esc(f.offer)}”</td></tr>
<tr><th scope="row">App</th><td>Android APK, about ${f.appMB} MB</td></tr>
<tr><th scope="row">Support links</th><td>${channels ? list(f.channels).replace(/^l/, 'L') : 'None found'}</td></tr>
<tr><th scope="row">Web address registered</th><td>${day(f.domainDate)}</td></tr>
<tr><th scope="row">Operator, licence and terms</th><td>Not shown</td></tr>
</tbody></table></div>
${notes.length ? `<h2>Check this first</h2>\n<ul>${notes.map((n) => `<li>${n}</li>`).join('')}</ul>` : ''}
<h2>Games shown</h2>
<p>${slots
    ? `The website claims ${f.games} games and pictures eight. Six are slots. Aviator and Chicken Road 2 are games where you cash out before a round ends. It pictures no rummy or card tables.`
    : f.shown.includes('Aviator')
      ? `The website claims ${f.games} games and pictures eight: two card games, Ludo, Dragon Tiger, three slots and Aviator.`
      : `The website claims ${f.games} games but pictures only these eight.${p.tags.includes('slots') ? ' Despite the name, none of the eight is a slot game.' : ''}`}</p>
<ul class="game-list">${gameLinks}</ul>
<p>${slots ? 'Slots and crash games depend on chance.' : 'Rummy involves skill, but games such as Dragon Tiger depend on chance.'} Read <a href="/guides/games/">how these games work</a> before you stake money.</p>
<h2>The “${esc(f.offer)}” offer</h2>
<p>The website shows “${esc(f.offer)}” beside the download button. ${offerText(f.offer)}</p>
<p>We found no eligibility rules, deposit condition, expiry date or withdrawal terms, so treat the offer as unconfirmed. Use our <a href="/guides/bonus-terms/">guide to bonus terms</a> to check it inside the app before you pay anything.</p>
<h2>The app</h2>
${f.main ? `<p>The download button gives you an APK file of about ${f.appMB} MB straight from the website. Android asks for extra permission to install a file this way. The page we saw has no iPhone download.</p>` : `<p>The download button gives you an APK file of about ${f.appMB} MB, not a Google Play page. Android asks for extra permission to install a file this way, and it skips Google Play’s review. The page we saw has no iPhone download.</p>`}
<h2>Support</h2>
<p>${channels
    ? `The website links to ${channels === 1 ? 'one channel' : `${channels} channels`}: ${list(f.channels)}. Open them from the platform’s own website, because lookalike accounts are common. Support staff should never need your password or a verification code.`
    : `We found no chat, WhatsApp, Telegram or social media link. If something goes wrong with an account or payment, it is not clear who you would contact. Look for support details inside the app before you add money.`}</p>
<h2>What the website leaves out</h2>
<p>We found no operator name, licence number, terms, privacy policy, minimum age, or deposit and withdrawal limits on the page.</p>
<p>${f.users.startsWith('6')
    ? 'It claims “6 Core+” users, or 60 million. All but one of the 61 listings we checked make the same claim, so it tells you nothing about this platform.'
    : 'It claims “1 Million+” users and gives no source for the figure.'} It also calls itself ${slots ? '“100% Secure”' : '“Secure&amp;Legal”'} without saying who checked that.</p>
<p>In India, the Promotion and Regulation of Online Gaming Act, 2025 prohibits online money games, including games of skill. A working website does not mean playing is lawful. See <a href="/responsible-play/">responsible play</a>.</p>
<h2>Other platforms</h2>
<ul class="game-list">${related(p, platforms).map((o) => `<li><a href="/${o.id}/">${esc(o.name)}</a></li>`).join('')}</ul>
<p><a href="/#platforms">Browse all platforms</a> or <a href="/contact/#report-link">report a problem with this listing</a>.</p>`,
    };
  });
}
