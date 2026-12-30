export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const icon = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
export const icons = {
  search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  save: icon('<path d="M6 4h12v16l-6-4.500L6 20z"/>'),
  menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: icon('<path d="m6 6 12 12M18 6 6 18"/>'),
};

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
