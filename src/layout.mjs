export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const icon = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
export const icons = {
  search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  save: icon('<path d="M6 4h12v16l-6-4.500L6 20z"/>'),
  menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: icon('<path d="m6 6 12 12M18 6 6 18"/>'),
};

// Brand marks from Simple Icons (CC0). The addresses are in site.config.json under "social".
const socialIcons = {
  telegram: ['Telegram', 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z'],
  facebook: ['Facebook', 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'],
  instagram: ['Instagram', 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
  youtube: ['YouTube', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
  pinterest: ['Pinterest', 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z'],
};
const socialNav = (social) => `<nav class="social" aria-labelledby="social-title">
<h2 id="social-title">Follow Yono Bhai</h2>
<ul>${Object.entries(social).map(([key, url]) => `<li><a class="social-${key}" href="${esc(url)}" target="_blank" rel="me noopener" aria-label="Yono Bhai on ${socialIcons[key][0]} (opens in a new tab)" title="${socialIcons[key][0]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${socialIcons[key][1]}"/></svg></a></li>`).join('')}</ul>
</nav>`;

const navLinks = [
  ['/#platforms', 'Platforms'],
  ['/#bonus-checklist', 'Bonus checklist'],
  ['/guides/', 'Guides'],
  ['/#faq', 'FAQ'],
  ['/about/', 'About'],
];

const footerGroups = [
  ['Browse', [['/', 'Home'], ['/#platforms', 'All platforms'], ['/#bonus-checklist', 'Bonus checklist'], ['/#faq', 'FAQ'], ['/#saved', 'Saved']]],
  ['Guides', [['/guides/bonus-terms/', 'How to read bonus terms'], ['/guides/referral-links/', 'How to check a referral link'], ['/guides/games/', 'How the games work']]],
  ['About Yono Bhai', [['/about/', 'About'], ['/editorial-policy/', 'Editorial policy'], ['/contact/', 'Contact'], ['/contact/#report-link', 'Report a link']]],
  ['Policies', [['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/referral-disclosure/', 'Referral disclosure'], ['/responsible-play/', 'Responsible play']]],
];

export function layout(site, page) {
  const { config, assets, production, year } = site;
  const canonical = config.origin + page.path;
  const image = `${config.origin}/assets/yono-bhai-guide.jpg`;
  const social = page.social || page.description;
  const link = ([href, text]) => `<a href="${href}"${href === page.path ? ' aria-current="page"' : ''}>${text}</a>`;
  const crumbs = page.crumbs ? [['/', 'Home'], ...page.crumbs, [page.path, page.crumb || page.h1]] : null;

  // One linked graph per page. It only states what the page shows.
  const org = { '@id': `${config.origin}/#organization` };
  const web = { '@id': `${config.origin}/#website` };
  const schema = !page.noindex && {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', ...org, name: 'Yono Bhai', url: `${config.origin}/`,
        logo: { '@type': 'ImageObject', url: `${config.origin}/assets/logo-512.webp`, width: 512, height: 512 },
        ...(config.contactEmail && { email: config.contactEmail }),
        sameAs: Object.values(config.social),
      },
      { '@type': 'WebSite', ...web, name: 'Yono Bhai', url: `${config.origin}/`, inLanguage: 'en', publisher: org },
      {
        '@type': page.type || 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: page.title, description: page.description,
        inLanguage: 'en', dateModified: page.updated || config.contentUpdated, isPartOf: web,
        ...(crumbs && { breadcrumb: { '@id': `${canonical}#breadcrumb` } }),
      },
      ...(page.article ? [{
        '@type': 'Article', '@id': `${canonical}#article`, headline: page.h1, description: page.description, image,
        inLanguage: 'en', dateModified: config.contentUpdated, author: { '@type': 'Organization', ...org, name: 'Yono Bhai', url: `${config.origin}/` }, publisher: org,
        mainEntityOfPage: { '@id': `${canonical}#webpage` },
      }] : []),
      ...(crumbs ? [{
        '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`,
        itemListElement: crumbs.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: config.origin + href })),
      }] : []),
    ],
  };

  const main = page.path === '/' ? page.body : `
<div class="page-head"><div class="wrap">
${crumbs ? `<nav aria-label="Breadcrumb"><ol class="crumbs">${crumbs.map(([href, name], i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="${href}">${esc(name)}</a>`}</li>`).join('')}</ol></nav>` : ''}
${page.logo ? `<div class="head-title"><img class="tile" src="${page.logo}" alt="" width="56" height="56"><h1>${esc(page.h1)}</h1></div>` : `<h1>${esc(page.h1)}</h1>`}
<p class="lead">${esc(page.lead)}</p>
</div></div>
<div class="wrap"><div class="prose">
${page.body}
</div></div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${page.noindex || !production ? 'noindex' : 'index, follow, max-image-preview:large'}">
${page.noindex ? '' : `<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:site_name" content="Yono Bhai">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(social)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Yono Bhai Sign up bonus guide">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(social)}">
<meta name="twitter:image" content="${image}">
`}<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/favicon.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
<script>document.documentElement.classList.add('js')</script>
${production && config.gtmId ? `<script async src="https://www.googletagmanager.com/gtm.js?id=${config.gtmId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
` : ''}${production && config.umamiId ? `<script defer src="${config.umamiSrc}" data-website-id="${config.umamiId}" data-auto-buttons="true"></script>
` : ''}<script src="${assets.js}" defer onerror="document.documentElement.classList.remove('js')"></script>
${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="top">
<div class="wrap bar">
<a class="wordmark" href="/"${page.path === '/' ? ' aria-current="page"' : ''}><img src="/assets/logo.webp" alt="" width="48" height="48"><span>Yono Bhai</span></a>
<nav class="desktop-nav" aria-label="Main">${navLinks.map(link).join('')}</nav>
<div class="tools">
<a class="tool js-only" href="/#search">${icons.search}<span class="tool-label">Search</span></a>
<a class="tool js-only" href="/#saved">${icons.save}<span class="tool-label">Saved</span><span class="badge" data-saved-count>0</span></a>
<button class="tool menu-open js-only" type="button" aria-haspopup="dialog">${icons.menu}<span>Menu</span></button>
</div>
</div>
</header>
<dialog class="menu" aria-label="Menu">
<div class="menu-head"><span class="menu-title">Menu</span><button class="tool menu-close" type="button">${icons.close}<span>Close</span></button></div>
<nav aria-label="Mobile">${[...navLinks, ['/contact/', 'Contact'], ['/#search', 'Search'], ['/#saved', 'Saved']].map(link).join('')}</nav>
</dialog>
<main id="main" tabindex="-1">${main}</main>
<footer class="site-footer" id="footer">
<div class="wrap">
<nav class="footer-groups" aria-label="Footer">
${footerGroups.map(([title, links], i) => `<div class="footer-group"><h2 id="fg-${i}">${title}</h2><ul aria-labelledby="fg-${i}">${links.map((l) => `<li>${link(l)}</li>`).join('')}</ul></div>`).join('\n')}
</nav>
${socialNav(config.social)}
<div class="notices">
<p>Yono Bhai may earn a commission when you use a referral link. Each platform sets its own terms and handles accounts and payments.</p>
<p><strong>Adults only.</strong> Check local eligibility before using a platform. Playing for money involves a risk of loss.</p>
</div>
<div class="footer-end"><p>© <span data-year>${year}</span> Yono Bhai</p><a href="#top">Back to top</a></div>
</div>
</footer>
<div class="vh" role="status" aria-live="polite" id="announcer"></div>
</body>
</html>
`;
}
