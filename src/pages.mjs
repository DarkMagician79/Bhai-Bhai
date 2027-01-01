import { esc, icons } from './layout.mjs';

const filters = [['all', 'All'], ['yono', 'Yono'], ['jaiho', 'Jaiho'], ['rummy', 'Rummy'], ['slots', 'Slots'], ['spin', 'Spin'], ['saved', 'Saved']];

const initials = (name) => {
  const words = name.split(' ');
  if (/^\d/.test(name)) return words[0].slice(0, 3);
  return (words.length > 1 ? words[0][0] + (/^\d/.test(words[1]) ? words[1].slice(0, 2) : words[1][0]) : name.slice(0, 2)).toUpperCase();
};

const card = (p) => `<li class="card" id="p-${p.id}" data-id="${p.id}" data-order="${p.order}" data-name="${esc(p.name)}" data-host="${p.host}" data-aliases="${esc(p.aliases.join('|'))}" data-tags="${p.tags.join(' ')}">
<div class="card-top">${p.logo ? `<img class="tile" src="${p.logo}" alt="" width="56" height="56" loading="lazy" decoding="async">` : `<span class="tile" aria-hidden="true">${initials(p.name)}</span>`}<h3><a href="/${p.id}/">${esc(p.name)}</a></h3>
<button class="save js-only" type="button">${icons.save}<span class="save-text">Save</span><span class="vh save-extra"> ${esc(p.name)}</span></button></div>
<p class="host"><span class="vh">Destination: </span><span class="host-text">${p.host.replace(/\.(?=[^.]+$)/, '<wbr>.')}</span></p>
${p.shared ? `<p class="shared">${esc(p.shared)}</p>\n` : ''}<div class="card-actions"><a class="visit" href="${esc(p.url)}" target="_blank" rel="sponsored nofollow noopener">Visit ${esc(p.name)}<span class="vh"> (opens in a new tab)</span></a><button class="copy js-only" type="button"><span class="copy-text">Copy link</span><span class="vh"> for ${esc(p.name)}</span></button></div>
</li>`;

function home({ platforms }) {
  const count = (tag) => (tag === 'all' ? platforms.length : tag === 'saved' ? 0 : platforms.filter((p) => p.tags.includes(tag)).length);
  const sample = new URL(platforms.find((p) => p.id === 'yono-rummy').url);
  return {
    path: '/',
    title: 'Yono Bhai Sign up bonus guide | Game referral links',
    description: 'Read the Yono Bhai Sign up bonus guide, find referral links for Yono Games and Yono Rummy, and learn how to check eligibility, expiry and withdrawal terms.',
    social: 'Find a platform, check its destination and review the terms of any sign-up offer.',
    body: `
<section class="hero"><div class="wrap hero-grid">
<div>
<h1>Yono Bhai <span class="stroke">Sign up bonus</span> guide</h1>
<p class="lead">Search for a game platform and check its destination. If you see a bonus, review who qualifies, when it expires and what you can withdraw.</p>
<form class="search js-only" role="search" id="search-form">
<label for="search">Find a platform</label>
<div class="search-box">${icons.search}<input id="search" type="search" placeholder="Try Yono Rummy or 101Z" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" class="search-clear" hidden>Clear<span class="vh"> search</span></button><button type="submit" class="search-go">Search</button></div>
<ul class="suggest" id="suggest" aria-label="Top matches" hidden></ul>
<p class="search-status"><span id="search-count">${platforms.length} platforms</span> <a href="#platforms" id="see-results">See results</a></p>
</form>
<noscript><p class="lead"><a href="#platforms">Browse the alphabetical list of ${platforms.length} platforms</a></p></noscript>
</div>
<div class="answer" id="bonus-checklist">
<h2>Does Yono Bhai give a sign-up bonus?</h2>
<p>Yono Bhai lists referral links. Each platform sets its own offers. A referral code alone does not confirm a bonus.</p>
<div class="link-parts">
<p class="link-url"><span class="stroke">${sample.hostname}</span>/?code=${sample.searchParams.get('code')}</p>
<ul class="link-key"><li><strong>Highlighted:</strong> the website that opens. Check this first.</li><li><strong>After “code=”:</strong> who referred you.</li></ul>
</div>
</div>
</div></section>

<section class="checklist" aria-labelledby="before"><div class="wrap">
<div class="section-head"><h2 id="before">Before you register</h2><a href="#offer-example">See a worked example</a></div>
<ol class="checks">
<li><label><input type="checkbox"><strong>Eligibility</strong><span>Check whether the offer covers your location, age and account type.</span></label></li>
<li><label><input type="checkbox"><strong>Deposit and deadline</strong><span>Look for a deposit requirement or a deadline to activate the offer.</span></label></li>
<li><label><input type="checkbox"><strong>Withdrawal</strong><span>Check whether the credit can be withdrawn and whether play requirements or fees apply.</span></label></li>
<li><label><input type="checkbox"><strong>Expiry</strong><span>Read the expiry date and time zone. If the rules are missing, treat the offer as unconfirmed.</span></label></li>
</ol>
<div class="progress js-only"><div class="progress-track" aria-hidden="true"><i></i></div><p id="check-status" role="status">0 of 4 checked</p></div>
</div></section>

<section class="directory" id="platforms" aria-labelledby="platforms-title"><div class="wrap">
<span id="saved" class="anchor"></span>
<div class="section-head"><h2 id="platforms-title" tabindex="-1">Game platforms</h2><p id="result-count">${platforms.length} platforms</p></div>
<div class="toolbar js-only">
<div class="filters" role="group" aria-label="Filter platforms by name">
${filters.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${label} <span class="n"${id === 'saved' ? ' data-saved-count' : ''}>${count(id)}</span></button>`).join('\n')}
</div>
<div class="sort"><label for="sort">Sort</label><select id="sort"><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option></select></div>
</div>
<p class="notice js-only" id="storage-note" hidden>This browser is blocking site storage, so saved platforms last only until you close or reload this page.</p>
<p class="disclosure"><strong>Referral links.</strong> Yono Bhai may earn a commission when you use a referral link. Each platform sets its own terms and handles accounts and payments. Links open in a new tab. We opened each website in December 2026 but have not verified operators, licences or bonus offers. <a href="/referral-disclosure/">Read the disclosure</a></p>
<ul class="cards" id="cards">
${platforms.map(card).join('\n')}
</ul>
<div class="empty" id="empty" hidden><h3 id="empty-title"></h3><p id="empty-text"></p><button type="button" class="button" id="empty-action"></button></div>
</div></section>

<section class="help" aria-labelledby="help-title"><div class="wrap help-grid">
<div>
<h2 id="help-title">Check an offer before you accept it</h2>
<div class="example" id="offer-example">
<h3>Worked example</h3>
<p>An offer says “new users” but says nothing about withdrawals. Record what the offer states and mark everything else as unknown.</p>
<dl>
<div><dt>Eligibility</dt><dd>New accounts only</dd></div>
<div><dt>Withdrawal terms</dt><dd class="unknown">Unknown</dd></div>
</dl>
<p>Do not describe the credit as cash. Until the platform publishes its withdrawal rules, treat the offer as unconfirmed.</p>
</div>
<p><a href="/guides/bonus-terms/">Read the full guide to bonus terms</a></p>
</div>
<div id="faq">
<h2>Frequently asked questions</h2>
<details><summary>Why does a platform name differ from the website address?</summary><p>A referral may use a separate domain. Check the hostname beside the link. If the destination is unexpected, stop and report the listing.</p></details>
<details><summary>Why do two names have the same link?</summary><p>Some entries use the same referral destination. We flag those matches so you can see which names share a link.</p></details>
<details><summary>Where are my saved platforms?</summary><p>Open Saved in the header on the same browser and device. Clearing site data removes your saved list.</p></details>
<p class="report">Something wrong with a listing? <a href="/contact/#report-link">Report a link</a></p>
</div>
</div></section>`,
  };
}

export function pages(site) {
  const { config, platforms } = site;
  const by = (id) => platforms.find((p) => p.id === id);
  const parts = (p) => { const u = new URL(p.url); return { host: u.hostname, code: u.searchParams.get('code'), t: u.searchParams.get('t') }; };
  const yono = parts(by('yono-rummy'));
  const guides = [['/guides/', 'Guides']];
  const pairs = [['maha-games', 'rummy77'], ['jaiho-spin', 'rummy-zip'], ['spin-rummy', 'top-rummy']].map((ids) => ids.map(by));
  const date = new Date(`${config.contentUpdated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const updated = `<p class="updated">Last updated <time datetime="${config.contentUpdated}">${date}</time></p>`;
  const operator = config.operatorName
    ? `<p>Yono Bhai is run by ${esc(config.operatorName)}.</p>`
    : '<p class="notice">Operator details are not set in this preview.</p>';
  const email = config.contactEmail
    ? `<p>Email <a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a>.</p>`
    : '<p class="notice">A contact address is not set in this preview, so reports cannot be sent yet.</p>';

  return [
    home(site),
    {
      path: '/guides/', type: 'CollectionPage', crumbs: [], crumb: 'Guides', h1: 'Guides',
      title: 'Guides to bonuses, referral links and games | Yono Bhai',
      description: 'Three short guides from Yono Bhai: how to read sign-up bonus terms, check where a referral link goes, and understand the games these platforms offer.',
      lead: 'Read one before you register, or keep it open while you check an offer.',
      body: `<ul class="guide-list">
<li><h2><a href="/guides/bonus-terms/">How to read bonus terms</a></h2><p>Find the four conditions that decide whether a sign-up offer is worth anything to you: eligibility, deposit, expiry and withdrawal.</p></li>
<li><h2><a href="/guides/referral-links/">How to check a referral link</a></h2><p>Pick out the hostname and the referral code, and see what it means when two names share a link.</p></li>
<li><h2><a href="/guides/games/">How the games work</a></h2><p>See the aim of Rummy, Teen Patti, Aviator and other common games, and which ones depend on chance.</p></li>
</ul>`,
    },
    {
      path: '/guides/bonus-terms/', article: true, crumbs: guides, crumb: 'How to read bonus terms', h1: 'How to read sign-up bonus terms',
      title: 'How to read sign-up bonus terms | Yono Bhai',
      description: 'Learn how to check a sign-up bonus for eligibility, deposit conditions, expiry and withdrawal restrictions, with worked examples for each step.',
      lead: 'A headline tells you what a platform wants you to notice. The terms tell you what you can use, keep and withdraw.',
      body: `${updated}
<p>Find the terms on the platform’s own website before you create an account. The examples on this page are invented to show the method. They do not describe any listed platform.</p>
<h2>1. Eligibility</h2>
<p>Look for the minimum age, the locations covered and what counts as a new user. Some rules limit an offer to one account per person, phone number, device or payment method.</p>
<div class="example"><h3>Example</h3><p>“New users only. One reward per device.” If someone else has already registered on your phone, you may not qualify, even with a new account.</p></div>
<h2>2. Deposit conditions</h2>
<p>Check whether you must add money first, the smallest amount that counts and which payment methods are excluded. An offer that needs a deposit is not free, because you are putting your own money at risk to get it.</p>
<div class="example"><h3>Example</h3><p>“Bonus on first deposit.” This tells you a payment is needed. It does not tell you the minimum, so record the minimum deposit as unknown.</p></div>
<h2>3. Expiry</h2>
<p>There are often two deadlines: one to claim the offer and one to use the credit. Note both, with the time zone. If no date is given, the offer may already have ended.</p>
<div class="example"><h3>Example</h3><p>“Valid for 7 days.” Look for the starting point. It could be the day you register, the day you deposit or the day the promotion began.</p></div>
<h2>4. Withdrawal restrictions</h2>
<p>This section decides whether a bonus can ever become money. Look for:</p>
<ul>
<li><strong>Play requirements.</strong> How many times you must stake the credit before you can withdraw.</li>
<li><strong>Limits.</strong> A minimum withdrawal, or a cap on winnings from bonus credit.</li>
<li><strong>Fees and checks.</strong> Charges, taxes and the identity documents you must provide.</li>
</ul>
<div class="example"><h3>Example: play requirements</h3><p>A credit of 100 with a “10× play requirement” means placing stakes that total 1,000 before you can withdraw. You could lose the credit, and your own money, on the way.</p></div>
<h2>Write down what you know</h2>
<p>Copy this list and fill it in from the platform’s own terms. If an answer is missing, write “unknown”.</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Offer record example"><table>
<caption>Record for an invented offer that says “new users” and nothing else</caption>
<thead><tr><th scope="col">Condition</th><th scope="col">What the terms say</th></tr></thead>
<tbody><tr><th scope="row">Who qualifies</th><td>New accounts only</td></tr><tr><th scope="row">Deposit needed</th><td>Unknown</td></tr><tr><th scope="row">Expiry and time zone</th><td>Unknown</td></tr><tr><th scope="row">Withdrawal rules</th><td>Unknown</td></tr></tbody></table></div>
<p>With three unknowns, treat this offer as unconfirmed. Ask the platform’s support for the written terms, or leave it.</p>
<p><a href="/#platforms">Browse game platforms</a> or read <a href="/guides/referral-links/">how to check a referral link</a>.</p>`,
    },
    {
      path: '/guides/referral-links/', article: true, crumbs: guides, crumb: 'How to check a referral link', h1: 'How to check a game referral link',
      title: 'How to check a game referral link | Yono Bhai',
      description: 'See how to pick out the hostname and referral code in a game link, why two platform names can share a link, and what to do if a destination looks wrong.',
      lead: 'Two parts of a link matter most: the hostname, which shows where you will go, and the code, which shows who referred you.',
      body: `${updated}
<h2>The parts of a link</h2>
<p>This is the Yono Rummy link from our directory, split into its parts.</p>
<div class="anatomy">
<div class="part-host"><code>${yono.host}</code><p><strong>Hostname.</strong> The website that opens. Check this first.</p></div>
<div><code>code=${yono.code}</code><p><strong>Referral code.</strong> Identifies the referrer. It does not confirm a bonus.</p></div>
<div><code>t=${yono.t}</code><p><strong>Extra value.</strong> Supplied with the link. We keep it unchanged and do not know how the platform uses it.</p></div>
</div>
<h2>Read the hostname from the end</h2>
<p>Find the first single slash after <code>https://</code>. The hostname is everything between the two. Its last parts identify the domain, and anything in front is a subdomain. For example, <code>${by('jaiho-slot').host}</code> is a subdomain of <code>gojaiho.com</code>.</p>
<p>Watch for swapped or extra letters. A name that differs from its domain is not proof of a problem, but it is a reason to pause.</p>
<h2>When two names share a link</h2>
<p>Three pairs in our directory lead to the same website with the same referral code. We flag them on the listings.</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Shared links"><table>
<caption>Shared destinations in the supplied listings</caption>
<thead><tr><th scope="col">Names</th><th scope="col">Hostname</th><th scope="col">What matches</th></tr></thead>
<tbody>${pairs.map(([a, b]) => `<tr><th scope="row">${a.name} and ${b.name}</th><td><code>${a.host}</code></td><td>${a.url === b.url ? 'The whole link is identical' : 'Same code, different <code>t</code> value'}</td></tr>`).join('')}</tbody></table></div>
<p>We have confirmed that these shared links are the intended ones. We have not confirmed whether each pair is one platform under two names.</p>
<h2>After the page opens</h2>
<ol>
<li>Compare the address bar with the hostname on the listing. A redirect may have taken you elsewhere.</li>
<li>Look for the operator’s name, terms and support contact.</li>
<li>Stop if the page asks for a verification code you did not request or pushes an unexpected download.</li>
</ol>
<h2>Report an unexpected destination</h2>
<p>Close the page, then <a href="/contact/#report-link">report the link</a> with the listing name and what you saw. Never send us passwords, verification codes or payment details.</p>`,
    },
    {
      path: '/guides/games/', article: true, crumbs: guides, crumb: 'How the games work', h1: 'How the games work',
      title: 'How rummy, Teen Patti and Aviator work | Yono Bhai',
      description: 'The aim of Rummy, Teen Patti, Andar Bahar, Dragon Tiger, 7 Up Down, slots and Aviator in plain words, and how much each depends on chance.',
      lead: 'These games appear again and again on the platforms we list. Here is the aim of each, and how much depends on luck.',
      body: `${updated}
<p>Rules, stakes and payouts vary by app, so read the rules inside the game before you play. In every game here that is played for money, you can lose your stake.</p>
<h2>Card games between players</h2>
<h3 id="rummy">Rummy</h3>
<p>In Indian rummy, each player usually gets 13 cards. You draw and discard to arrange them into sequences, such as 5-6-7 of one suit, and sets, such as three kings. You need at least two sequences, and one must be made without a joker. Skill matters, but so do the cards you are dealt.</p>
<h3 id="teen-patti">Teen Patti</h3>
<p>Each player gets three cards and bets that their hand is the best, or that others will fold. A trail, or three of a kind, ranks highest. You can bet without looking at your cards, which is called playing blind.</p>
<h3 id="texas-poker">Texas Poker</h3>
<p>Usually this means Texas Hold’em. You get two private cards and share five on the table, then make the best five-card hand. Players bet in rounds and can fold at any point.</p>
<h2>Board and tile games</h2>
<h3 id="domino">Domino</h3>
<p>Players take turns matching tiles by the number of dots. The first to use all their tiles usually wins the round.</p>
<h3 id="ludo">Ludo</h3>
<p>You roll a dice to move your pieces around the board and home. Choosing which piece to move takes some skill, but the dice decide how far you go.</p>
<h2>Games of chance against the house</h2>
<h3 id="dragon-tiger">Dragon Tiger</h3>
<p>One card is dealt to Dragon and one to Tiger. You bet on which is higher. In many versions you lose half your stake on a tie, which gives the house its edge.</p>
<h3 id="andar-bahar">Andar Bahar</h3>
<p>One card is placed face up. Cards are then dealt to two sides, Andar and Bahar, until one matches its value. You bet on which side the match lands.</p>
<h3 id="seven-up-down">7 Up Down</h3>
<p>Two dice are rolled, and you bet on whether the total is below 7, exactly 7 or above 7. No choice you make changes the odds of the roll.</p>
<h3 id="slots">Slots</h3>
<p>You pay for each spin, and a random result decides whether symbols line up for a prize. Earlier spins do not affect the next one, so a win is never “due”.</p>
<h3 id="crash">Aviator and other crash games</h3>
<p>A multiplier climbs after you bet. You must cash out before it stops at a random point, or you lose the stake. Chicken Road works in a similar way: each step raises the possible payout and the risk. Apps and channels that claim to predict the result cannot be relied on.</p>
<h2>Before you play for money</h2>
<p>Being a game of skill does not make a game lawful to play for money. India’s 2025 law prohibits online money games of both kinds. Read <a href="/responsible-play/">responsible play</a>, or <a href="/#platforms">browse platforms</a> to see which games each website shows.</p>`,
    },
    {
      path: '/about/', type: 'AboutPage', crumbs: [], crumb: 'About', h1: 'About Yono Bhai',
      title: 'About Yono Bhai',
      description: 'Yono Bhai is a searchable directory of game referral links. Find out who runs it, how it is funded and what it does not do.',
      lead: 'Yono Bhai is a directory of game referral links. It shows the destination of each link before you open it.',
      body: `${updated}
<h2>Who runs the directory</h2>${operator}
<h2>What you can do here</h2>
<p>Search ${platforms.length} listings by platform name or hostname, read what each platform’s website says, see which names share a link, and learn how to read the terms of a sign-up offer.</p>
<h2>What we do not do</h2>
<p>Yono Bhai does not run any listed platform. We do not hold accounts, take deposits, pay withdrawals or set bonus terms. For help with an account or a payment, contact the platform.</p>
<h2>How we are funded</h2>
<p>We may earn a commission when you use a referral link. Read the <a href="/referral-disclosure/">referral disclosure</a> for details, and the <a href="/editorial-policy/">editorial policy</a> to see how listings are handled.</p>`,
    },
    {
      path: '/editorial-policy/', crumbs: [], crumb: 'Editorial policy', h1: 'How Yono Bhai checks listings',
      title: 'How Yono Bhai checks listings',
      description: 'What Yono Bhai checks before showing a listing, what remains unverified, when we correct an entry and how we handle sign-up offers.',
      lead: 'What we check, what we have not checked, and what earns a correction.',
      body: `${updated}
<h2>What we check</h2>
<p>We compare every link with our source register, show its hostname and flag names that share a destination. Filters such as Rummy or Slots are based on words in the platform’s name. They are not confirmed categories.</p>
<p>For each platform page, we open the website the link leads to and record what it shows: the name, games, offer, app and support links. We also look up when the web address was registered. We do not create accounts, install apps or play. The page shows the date we checked, and the website may have changed since.</p>
<h2>What we have not verified</h2>
<p>We have not confirmed who operates each platform, whether it holds a licence, whether it is available where you live, or whether a bonus applies. A listing is not an endorsement.</p>
<h2>How we handle bonus offers</h2>
<p>Platform pages quote the offer exactly as the platform’s website words it, with the date we saw it. If the website gives no conditions or expiry, we say so and call the offer unconfirmed. A quote is not a promise that you will receive it.</p>
<h2>What earns a correction</h2>
<ul><li>A link opens an unexpected website or no longer works.</li><li>A platform’s name is wrong or duplicated.</li><li>Our description of a shared link is inaccurate.</li></ul>
<p>We keep the supplied name and link until a correction is confirmed. <a href="/contact/#report-link">Report a link</a> to start a review.</p>
<h2>Commission and listing order</h2>
<p>Listings are sorted by name. Commission does not change the order.</p>`,
    },
    {
      path: '/contact/', type: 'ContactPage', crumbs: [], crumb: 'Contact', h1: 'Contact Yono Bhai',
      title: 'Contact Yono Bhai or report a link',
      description: 'Contact Yono Bhai about the directory, or report a referral link that is broken, mislabeled or opens an unexpected website.',
      lead: 'Ask about the directory or tell us about a link that looks wrong.',
      body: `${email}
<p>We cannot access platform accounts, payments or withdrawals. Contact the platform directly about those.</p>
<h2 id="report-link">Report a link</h2>
<p>Tell us the listing name and the problem. <strong>Do not include passwords, verification codes or payment details.</strong></p>
<form id="report-form" class="report-form js-only" data-email="${esc(config.contactEmail)}">
<div><label for="report-listing">Listing</label><select id="report-listing" required><option value="">Choose a listing</option>${platforms.map((p) => `<option>${esc(p.name)}</option>`).join('')}<option>Not listed here</option></select></div>
<div><label for="report-problem">What went wrong?</label><textarea id="report-problem" rows="5" maxlength="1000" required></textarea></div>
<div class="form-actions">${config.contactEmail ? '<button class="button" type="submit" value="email">Open in email app</button>' : ''}<button class="button${config.contactEmail ? ' secondary' : ''}" type="submit" value="copy">Copy report</button></div>
<p id="report-status" role="status"></p>
<textarea id="report-fallback" rows="5" readonly hidden aria-label="Report text to copy"></textarea>
</form>
<noscript><p>Send an email with the listing name and a short description of the problem.</p></noscript>`,
    },
    {
      path: '/privacy/', crumbs: [], crumb: 'Privacy', h1: 'Privacy',
      title: 'Privacy | Yono Bhai',
      description: 'What Yono Bhai stores in your browser, what happens when you open a referral link, and how to clear your saved platforms.',
      lead: 'You can browse without an account. Your saved list and search stay in your browser.',
      body: `${updated}
<h2>What stays in your browser</h2>
<ul><li><strong>Saved platforms.</strong> We store the IDs of listings you save in local storage until you remove them or clear site data.</li>
<li><strong>Current search and filters.</strong> We store these in session storage so the page looks the same when you return. Your browser clears them when the tab closes.</li></ul>
<p>We do not receive ${config.umamiId ? 'the stored list or what you type in the search box. Our analytics do count button clicks, including Save.' : 'either list.'}</p>
${config.gtmId || config.umamiId ? '<h2>Analytics</h2>' : '<p>This site sets no cookies and runs no analytics or advertising scripts.</p>'}
${config.gtmId ? `<p>We use Google Tag Manager and Google Analytics to see how the site is used. Google sets cookies and receives your IP address, browser and device details, the pages you view, and actions such as scrolling, using a form or opening an outbound link, including the address of that link.</p>
<p>You can block or clear cookies in your browser, or install <a href="https://tools.google.com/dlpage/gaoptout">Google’s opt-out add-on</a>. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses this information</a>.</p>` : ''}
${config.umamiId ? `<p>We also use Umami, an analytics tool hosted at ${new URL(config.umamiSrc).hostname}. It sets no cookies. It receives your IP address, browser, language and screen size, the pages you view, the page that sent you here, and the name of each button or link you select, such as “Save” and the platform name.</p>` : ''}
<h2>Website hosting</h2>
<p>Like most websites, the server that delivers these pages may log your IP address, browser type and the page requested.</p>
<h2>Referral links</h2>
<p>When you open a listing, you leave Yono Bhai. The platform receives the referral code in the link and can collect data under its own privacy policy.</p>
<h2>Reports</h2>
<p>If you email us, we receive your address and message, and use them to answer you and review the listing. The report form prepares text on your device. It sends nothing by itself.</p>
<p>Questions? <a href="/contact/">Contact us</a>.</p>`,
    },
    {
      path: '/terms/', crumbs: [], crumb: 'Terms', h1: 'Terms of use',
      title: 'Terms of use | Yono Bhai',
      description: 'The terms for using the Yono Bhai directory, including who may use it, what the listings mean and who is responsible for each platform.',
      lead: 'These terms cover the Yono Bhai website. Each platform has its own.',
      body: `${updated}
<h2>Who may use this site</h2><p>This site is for adults. Use a listed platform only if you meet its age requirement and online play for money is lawful where you are.</p>
<h2>What a listing means</h2><p>A listing shows a name and a referral destination. It is not a recommendation, a guarantee of a bonus or confirmation that a platform is licensed or available to you.</p>
<h2>Other websites</h2><p>Platforms are run by other parties. They set their own terms and handle accounts, deposits, withdrawals and support. Read their terms before you register.</p>
<h2>Accuracy</h2><p>Links and destinations can change without notice. Check the address yourself, and <a href="/contact/#report-link">report a link</a> that looks wrong.</p>
<h2>Names and trademarks</h2><p>Platform names belong to their owners. We use them to identify listings.</p>
<h2>Changes</h2><p>We may update these terms. The date at the top shows the latest version.</p>`,
    },
    {
      path: '/referral-disclosure/', crumbs: [], crumb: 'Referral disclosure', h1: 'Referral disclosure',
      title: 'Referral disclosure | Yono Bhai',
      description: 'How referral links on Yono Bhai work, when we may earn a commission and why a referral code does not confirm a sign-up bonus.',
      lead: 'Yono Bhai may earn a commission when you use a referral link.',
      body: `${updated}
<h2>Which links are referrals</h2><p>Every “Visit” link and copied link in the directory contains a referral code. If you register or play after using one, the platform may pay us. We therefore have a financial interest in your using these links.</p>
<h2>What it means for you</h2><p>A referral code does not confirm a bonus. Each platform sets its own terms and handles accounts and payments. We do not know whether a platform offers different terms to people who arrive without a code.</p>
<h2>How it affects the directory</h2><p>Commission does not change the listing order, which is alphabetical. We add no ratings or “best” labels. Platform pages quote each website’s own offer and say which terms are missing.</p>
<p>Read our <a href="/editorial-policy/">editorial policy</a> or <a href="/responsible-play/">advice on responsible play</a>.</p>`,
    },
    {
      path: '/responsible-play/', crumbs: [], crumb: 'Responsible play', h1: 'Responsible play',
      title: 'Responsible play | Yono Bhai',
      description: 'Check whether online play for money is legal where you live, set limits before you start and learn the signs that it is time to stop.',
      lead: 'Playing for money involves a risk of loss. It is not a way to earn an income or clear a debt.',
      body: `${updated}
<h2>Check that it is legal where you are</h2>
<p>Some countries and states prohibit online games played for money. In India, the Promotion and Regulation of Online Gaming Act, 2025 took effect on 1 May 2026 and prohibits online money games, including games of skill. A platform’s sign-up page being available does not mean that using it is lawful.</p>
<h2>Set limits first</h2>
<ul><li>Decide what you can afford to lose and stop when you reach it.</li><li>Set a time limit and take breaks.</li><li>Never borrow, or use money meant for rent, food or bills.</li><li>Do not increase stakes to recover a loss.</li></ul>
<h2>Know when to stop</h2>
<p>Take these as warning signs: hiding how much you play, chasing losses, borrowing to continue, or feeling anxious when you cannot play.</p>
<h2>Get help</h2>
<p>Stop playing and tell someone you trust. Ask the platform to close or block your account, and ask your bank whether it can block gambling payments. A doctor or a local support service can also help. <a href="https://www.gamblingtherapy.org/">Gambling Therapy</a> offers free online support in several languages.</p>
<p>Never let anyone under the legal age use your account or device to play.</p>`,
    },
    {
      path: '/404.html', noindex: true, h1: 'Page not found',
      title: 'Page not found | Yono Bhai',
      description: 'This page does not exist on Yono Bhai.',
      lead: 'The address may be mistyped, or the page may have moved.',
      body: '<p><a class="button" href="/#platforms">Browse platforms</a></p><p>Looking for help? Read the <a href="/guides/">guides</a> or <a href="/contact/">contact us</a>.</p>',
    },
  ];
}
