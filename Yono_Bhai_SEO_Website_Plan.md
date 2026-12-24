# Yono Bhai website plan

**Homepage title** — Yono Bhai Sign up bonus guide | Game referral links

**Purpose** — Help visitors find a platform by name, see where a referral link goes and check the conditions of any sign-up offer before leaving Yono Bhai.

**Scope** — A mobile-first, searchable directory with 61 supplied listings, a bonus guide, complete navigation and a full footer. The [referral register](#referral-register) preserves the original order and query parameters. The [link review](#link-review) identifies three pairs to confirm.

## Homepage metadata

| Field | Recommended copy |
| --- | --- |
| Site name | Yono Bhai |
| Primary search phrase | Yono Bhai Sign up bonus |
| SEO title | Yono Bhai Sign up bonus guide \| Game referral links |
| Meta description | Read the Yono Bhai Sign up bonus guide, find referral links for Yono Games and Yono Rummy, and learn how to check eligibility, expiry and withdrawal terms. |
| H1 | Yono Bhai Sign up bonus guide |
| Intro | Search for a game platform and check its destination. If you see a bonus, review who qualifies, when it expires and what you can withdraw. |
| Social preview image | A 1200 × 630 branded image with the Yono Bhai wordmark and the words “Sign up bonus guide”. Omit promotional amounts. |

Use the following block for the public homepage. Replace `{{ORIGIN}}` with the final HTTPS origin without a trailing slash. Keep the private preview out of the sitemap. Fail the production build if any placeholder remains.

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Yono Bhai Sign up bonus guide | Game referral links</title>
<meta name="description" content="Read the Yono Bhai Sign up bonus guide, find referral links for Yono Games and Yono Rummy, and learn how to check eligibility, expiry and withdrawal terms.">
<link rel="canonical" href="{{ORIGIN}}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Yono Bhai">
<meta property="og:title" content="Yono Bhai Sign up bonus guide | Game referral links">
<meta property="og:description" content="Find a platform, check its destination and review the terms of any sign-up offer.">
<meta property="og:url" content="{{ORIGIN}}/">
<meta property="og:image" content="{{ORIGIN}}/assets/yono-bhai-guide.jpg">
<meta property="og:image:alt" content="Yono Bhai Sign up bonus guide">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Yono Bhai Sign up bonus guide | Game referral links">
<meta name="twitter:description" content="Find a platform, check its destination and review the terms of any sign-up offer.">
<meta name="twitter:image" content="{{ORIGIN}}/assets/yono-bhai-guide.jpg">
```

Keep the main phrase on the homepage. Give every other page a title and description specific to the question it answers. Search engines may choose different titles and snippets.

## Mobile homepage

| Order | Component | Content and behavior |
| --- | --- | --- |
| 1 | Sticky header | Yono Bhai wordmark linking to home, search shortcut, Saved with a count and a Menu button. |
| 2 | Introduction | Display the H1 and intro above a full-width search field labeled “Find a platform”. Use “Try Yono Rummy or 101Z” as the hint. |
| 3 | Bonus checklist | Show the short answer and checklist below. Let the visitor jump to the full explanation without leaving the page. |
| 4 | Directory | Show “Game platforms”, the live result count, filters, A–Z sorting and the referral disclosure before the first listing. |
| 5 | Results | Give each listing its own name, destination hostname, save control, copy control and clearly labeled external link. Surface shared links beside affected entries. |
| 6 | Help | Include a worked example of an offer check, three FAQs and a link to report a listing. |
| 7 | Footer | Show the full navigation groups, referral notice, age notice, copyright and Back to top. |

### Header and navigation

- **Desktop** — Wordmark, Platforms, Bonus checklist, Guides, FAQ, About, Search and Saved. Platforms and Bonus checklist link to `/#platforms` and `/#bonus-checklist`. FAQ links to `/#faq`. Guides opens the guide list.
- **Mobile** — Put the same destinations and Contact in the menu. Search focuses the directory input. Keep the menu keyboard accessible, support Escape and restore focus to the opener on close. Offset section anchors so the sticky bar leaves headings visible.
- **Visual direction** — Use a deep indigo header, a light reading surface, dark text and one violet action color. Use a simple YB monogram for the favicon. Reserve artwork for places where it helps recognition. Use authorized platform artwork or text initials.

### Bonus guide copy

> **Does Yono Bhai give a sign-up bonus?** Yono Bhai lists referral links. Each platform sets its own offers. A referral code alone does not confirm a bonus.

**Before you register**

1. Check whether the offer covers your location, age and account type.
2. Look for a deposit requirement or a deadline to activate the offer.
3. Check whether the credit can be withdrawn and whether play requirements or fees apply.
4. Read the expiry date and time zone. If the rules are missing, treat the offer as unconfirmed.

**Worked example** — An offer says “new users” but says nothing about withdrawals. Record eligibility as “new accounts only” and withdrawal terms as “unknown”. Do not describe the credit as cash.

**Editorial rule** — The supplied links contain no offer terms. Do not show amounts, countdowns, guarantees, ratings or “official” badges based on a URL. For a documented offer, record the source, review date, conditions and expiry. Remove expired claims from cards, metadata and social previews together.

### Directory interactions

- **Search** — Match platform names, approved aliases and hostnames. Ignore case, spaces and punctuation so “yono777” finds “Yono 777”. Give exact names priority. Announce the result count and provide a clear button.
- **Filters** — Start with All, Yono, Jaiho, Rummy, Slots, Spin and Saved. Use name-based tags until categories are confirmed. A listing may match several filters but appears once per result set. Keep A–Z and Z–A options.
- **Listing example** — **Yono Rummy** · `yonorummy065.com` · **Visit Yono Rummy** · **Copy link** · **Save**. Copy the exact referral URL. Confirm success or show a selectable URL if clipboard access fails. Do not open an external page when someone saves or copies.
- **Saved** — Store platform IDs locally. Resolve them against the current register so a corrected destination also updates saved listings. If storage is unavailable, keep selections for the session and explain the limitation.
- **Empty states** — Offer “Clear filters” when there are no matches and “Browse platforms” when Saved is empty. Restore search, filters and scroll position when someone returns.
- **Fallback** — Generate all approved entries as HTML. With JavaScript disabled, visitors can still browse the alphabetical list, use the header and footer, read FAQs and follow links.

### FAQ copy

| Question | Answer |
| --- | --- |
| Why does a platform name differ from the website address? | A referral may use a separate domain. Check the hostname beside the link. If the destination is unexpected, stop and report the listing. |
| Why do two names have the same link? | Some entries use the same referral destination. We flag those matches so you can see which names share a link. |
| Where are my saved platforms? | Open Saved in the header on the same browser and device. Clearing site data removes your saved list. |

### Complete footer

| Group | Links |
| --- | --- |
| Browse | Home `/` · All platforms `/#platforms` · Bonus checklist `/#bonus-checklist` · FAQ `/#faq` · Saved |
| Guides | How to read bonus terms `/guides/bonus-terms/` · How to check a referral link `/guides/referral-links/` |
| About Yono Bhai | About `/about/` · Editorial policy `/editorial-policy/` · Contact `/contact/` · Report a link `/contact/#report-link` |
| Policies | Privacy `/privacy/` · Terms `/terms/` · Referral disclosure `/referral-disclosure/` · Responsible play `/responsible-play/` |

Use the links above as planned website routes. On phones, collapse link groups under accessible headings. Keep the following notices visible.

> Yono Bhai may earn a commission when you use a referral link. Each platform sets its own terms and handles accounts and payments.

> Adults only. Check local eligibility before using a platform. Playing for money involves a risk of loss.

Repeat the commission notice above the first outbound link. End the footer with “© [current year] Yono Bhai” and Back to top. Route reports to a monitored inbox. Ask only for the listing name and the problem. Never request passwords, verification codes or payment details.

## Search and content plan

Give each page one job. Keep the directory and the short bonus answer together on the homepage. Use the guides for questions that need more detail.

| Page | Proposed title | What makes the page useful |
| --- | --- | --- |
| `/` | Yono Bhai Sign up bonus guide \| Game referral links | Search by platform or hostname, check shared destinations and read the short bonus checklist. |
| `/guides/bonus-terms/` | How to read sign-up bonus terms \| Yono Bhai | Explain eligibility, deposit conditions, expiry and withdrawal restrictions with clearly labeled examples. |
| `/guides/referral-links/` | How to check a game referral link \| Yono Bhai | Explain a hostname and referral code using the shared-link examples below. Show how to report an unexpected destination. |
| `/about/` and `/editorial-policy/` | About Yono Bhai and How Yono Bhai checks listings, respectively | Explain who runs the directory, how links are reviewed, what earns a correction and how referrals are funded. |
| Future category or platform pages | Use a specific verified topic followed by Yono Bhai | Publish only when there are original facts and a distinct visitor question. Avoid generating 61 pages that differ only by name and link. |

### Implementation

1. **Render HTML first.** Generate the directory, guides, navigation and metadata from a single maintained data file and shared templates. Static HTML or server-rendered PHP will work. Add lightweight JavaScript for filtering, sorting and saving.
2. **Keep URLs clean.** Use one HTTPS origin. Set a self-referencing canonical on each indexable page. Keep search, sorting and saved state local. Use fragments for optional filter sharing. Exclude filter combinations, private previews and external URLs from the XML sitemap.
3. **Make discovery simple.** Use ordinary HTML links between the homepage, guides and policy pages. Publish `/sitemap.xml` and reference it from `/robots.txt`. Mark up the homepage with `WebSite` using the name Yono Bhai. Use `BreadcrumbList` where visible breadcrumbs exist. Keep structured data consistent with visible content.
4. **Make outbound links clear.** Use direct anchors with `rel="sponsored"`. If a link opens a new tab, add `noopener` and announce the behavior. Keep all query values intact. The browser should decode `&amp;` in an HTML attribute to a single `&`. Never add a second referral code.
5. **Build for small screens.** Use one column by default, two from 640 px, three from 960 px and four from 1200 px when labels fit. Start with 16 px body text, 44 px touch targets and visible keyboard focus. Allow long domains to wrap. Keep content and destinations consistent across screen sizes.
6. **Keep loading fast.** Reserve icon dimensions, compress local assets, defer nonessential scripts and lazy-load offscreen artwork. Aim for mobile LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile. Use lab tests before launch and field data once available.

### Measurement

- **Search Console** — Review impressions, clicks, click-through rate and average position for the branded search phrase, individual platform queries and the two guides. Compare consecutive 14-day periods.
- **Analytics** — After the appropriate privacy and consent setup, measure `platform_click`, `copy_link`, `save_platform`, `filter_used` and `search_no_results`. Record a stable listing ID and placement. Keep full referral URLs, codes and raw search text out of event labels.
- **Attribution** — Calculate the outbound click rate as directory sessions with at least one referral click divided by directory sessions. Reconcile registrations and first-time deposits only with platform records. Shared codes cannot establish which listing or website earned a registration without additional attribution data.

## Link review

The source contains **61 platform names, 60 distinct full URLs and 58 distinct hostnames**. The comparison below uses the supplied text only. Live redirects, operator identity, availability and bonus eligibility remain unverified.

| Entries | Finding | Before public launch |
| --- | --- | --- |
| 28 Maha Games and 36 Rummy77 | Identical URL, including `J249LQ77X4K` and the same `t` value. | Confirm whether Rummy77 is an alias or needs a different URL. |
| 23 Jaiho Spin and 35 Rummy Zip | Both use `rummyzip9.com` and `416UJGRDPU9`. Their `t` values differ. | Check the intended Jaiho Spin destination. Preserve both supplied values. |
| 47 Spin Rummy and 49 Top Rummy | Both use `spinrummy.now` and `R3JHN23HLWH`. Their `t` values differ. | Confirm the Top Rummy mapping before treating these names as separate destinations. |

Also review name and domain differences such as IND Rummy on `slots-win.com`, Yono Games on `youonogamelotto.com`, Yono VIP on `uonovipfast.com` and Yes Spin on `www.dhanwingames.com`. A difference alone does not establish an error. Retain the supplied spelling until a correction is confirmed.

## Launch checklist

- [ ] **Content** — Confirm the production domain, contact channel, audience, disclosure text, location and age restrictions, artwork rights and any offer evidence. Keep unconfirmed promotions off the site.
- [ ] **Register** — Maintain a stable ID, name, raw URL, tags, review status and review date for each entry. Compare every active link and copied URL with the source. Confirm final destinations, flag unexpected redirects and disable unresolved links.
- [ ] **Responsive QA** — Test at 320, 360, 390, 768, 1024 and 1440 px, including Android Chrome and iOS Safari. Test the mobile keyboard, zoom, menu focus, long names, copy fallback and empty results.
- [ ] **SEO QA** — Inspect HTML with JavaScript off. Check headings, internal links, page titles, descriptions, canonicals, the social image, structured data, sitemap, robots rules and genuine 404 responses.
- [ ] **Public launch** — Confirm the approved public pages are accessible without sign-in and free of staging restrictions. Submit the sitemap to Search Console. Inspect the homepage and both guides. Verify analytics fires once per action.
- [ ] **Maintenance** — Review broken links and expiry dates weekly. Record changes and compare search performance and referral clicks every two weeks.

## Referral register

All 61 supplied listings appear below in the original order. These external links include referral tracking parameters. The displayed URL is also the clickable target.

| No. | Platform | Full referral URL |
| ---: | --- | --- |
| 1 | 101Z | <https://101zvip4.com/?code=398B5241EP5&t=1795056869> |
| 2 | 123 Rummy | <https://www.123rummy34.com/?code=HT9R6LUGDYN&t=1795062311> |
| 3 | 567 Slots | <https://join567slots0.cc/?code=5HAME37CC99&t=1795062381> |
| 4 | VIP Rummy | <https://viprummy5.com/?code=QKULKZGUJ2N&t=1795059674> |
| 5 | 789 Jackpot | <https://join789jackpots1.com/?code=XYU46A1ZQ2F&t=1795056814> |
| 6 | Cash Rummy | <https://www.cashrummy777.com/?code=469ACTCWVTF&t=1795056991> |
| 7 | ABC Rummy | <https://www.abcrummy3.com/?code=WUKW7FFB6R7&t=1795056901> |
| 8 | Bingo 101 | <https://bingo101cc.com/?code=3WFMNGA5D3C&t=1795056928> |
| 9 | Boss Rummy | <https://www.bossrummyjj.com/?code=9HFVP1WZAGU&t=1795056957> |
| 10 | Club INR | <https://clubinrvip1.one/?code=9VCEB2DNCYP&t=1795057015> |
| 11 | Game Rummy | <https://gamerummyn.com/?code=Q6WC8KD1LZH&t=1795064623> |
| 12 | Gogo Rummy | <https://www.rummywithgogo.com/?code=6FQPLYS3HKS&t=1795057926> |
| 13 | Hi Rummy | <https://joinhirummy.net/?code=SERCT7JY2NM&t=1795062668> |
| 14 | Hindi777 | <https://www.hindi777agent1.com/?code=LBSTZZV8ULD&t=1795057988> |
| 15 | IND Club | <https://indclublll.com/?code=B1GXR1RHTU8&t=1795062789> |
| 16 | IND Rummy | <https://slots-win.com/?code=YME93JHLEGG&t=1795062828> |
| 17 | IND Slots | <https://www.indslotsofficial.in/?code=T2QMKM5XQZH&t=1795058014> |
| 18 | INR Rummy | <https://inrrummy1.one/?code=JMQU7RZ6G95&t=1795058042> |
| 19 | Jaiho 777 | <https://jaiho77791.com/?code=98XZGUZTKLT&t=1795058078> |
| 20 | Jaiho Arcade | <https://jaihoreferral8.com/?code=UFTWZBAWL5Q&t=1795062883> |
| 21 | Jaiho Rummy | <https://jaihoclud.com/?code=3NPRFXP2FR2&t=1795058375> |
| 22 | Jaiho Slot | <https://mb9w2m1t.gojaiho.com/?code=BNW9D99FLKD&t=1795062925> |
| 23 | Jaiho Spin | <https://rummyzip9.com/?code=416UJGRDPU9&t=1795062960> |
| 24 | Jaiho Win | <https://www.jaihowin9.com/?code=XZD8JZ6ALB1&t=1795064743> |
| 25 | Jaiho 91 | <https://91jaihozone.com/?code=C42EZ8NAEF6&t=1795058149> |
| 26 | Joy Rummy | <https://www.joyrummyplus.com/?code=J5KXVJP4RUC&t=1795059124> |
| 27 | Love Rummy | <https://www.loverummy8.com/?code=GA14A3TDDFM&t=1795059070> |
| 28 | Maha Games | <https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035> |
| 29 | Max Rummy | <https://www.maxrummy10.com/?code=XVFKHJCGA5Y&t=1795064852> |
| 30 | MBM Bet | <https://www.mbmbet14.com/?code=UPH4U61SK1P&t=1795064943> |
| 31 | Neta VIP | <https://neta8.vip/?code=DR0X7RMEFPY&t=1795060140> |
| 32 | OK Rummy | <https://www.okrummy39.com/?code=H2GNRV1NLXN&t=1795059858> |
| 33 | Rumble Rummy | <https://www.rumblerummy1.vip/?code=82M7RFPYJDG&t=1795060016> |
| 34 | Rummy 91 | <https://www.rummy91uu.com/?code=2MCNAH7SCQZ&t=1795060168> |
| 35 | Rummy Zip | <https://rummyzip9.com/?code=416UJGRDPU9&t=1795058224> |
| 36 | Rummy77 | <https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035> |
| 37 | Rummy 888 | <https://rummy888vip31.com/?code=CX9JV69XWBR&t=1795060110> |
| 38 | Rummy Ludo | <https://rummyludo6.download/?code=FT88E4VEJQ6&t=1795063266> |
| 39 | Saga Slots | <https://www.sagaslots55.com/?code=0Y7MSAN4T4Y&t=1795059918> |
| 40 | Share Slots | <https://share377.com/?code=GFVSM3YXJJR&t=1795063358> |
| 41 | Slot Spin | <https://www.slotsspini.com/?code=XJBN9XTDKBN&t=1795063498> |
| 42 | Slots Winner | <https://slotswinnere.com/?code=PGVRT5NLZ2L&t=1795059988> |
| 43 | Spin 101 | <https://spin101-e.net/?code=Z9BC97JZ451&t=1795059767> |
| 44 | Spin 777 | <https://spin777ii.com/?code=33ENS637N76&t=1795059351> |
| 45 | Spin Crush | <https://spincrush71.com/?code=UVGLZTD4YFN&t=1795059885> |
| 46 | Spin Gold | <https://spingold4.com/?code=S9VRMMB2DXN&t=1795059956> |
| 47 | Spin Rummy | <https://spinrummy.now/?code=R3JHN23HLWH&t=1795060041> |
| 48 | Spin Winner | <https://asspinwinner.com/?code=1FWMLYZJ7AX&t=1795060071> |
| 49 | Top Rummy | <https://spinrummy.now/?code=R3JHN23HLWH&t=1795059728> |
| 50 | Yono 777 | <https://yono777register2027.com/?code=F9MEN3QJN57&t=1795059604> |
| 51 | Yono Arcade | <https://yonoreferral1.com/?code=8J0EL9QRUS7&t=1795063653> |
| 52 | Yono Games | <https://youonogamelotto.com/?code=LHSN3NARHU5&t=1795059508> |
| 53 | Yono Rummy | <https://yonorummy065.com/?code=DAARJX9WDGJ&t=1795059464> |
| 54 | Yono Slots | <https://www.yonoslotst.com/?code=KU8KBPX5EZB&t=1795059432> |
| 55 | Yono VIP | <https://uonovipfast.com/?code=BHG2M4ZP59X&t=1795059387> |
| 56 | Jeet Spin | <https://www.jeetspin11.com/?code=F7RNDRLC4DT&t=1795063082> |
| 57 | WINRUMMY | <https://www.winrummy42.com/?code=8JT6JT4NEJE&t=1795063538> |
| 58 | Money Rummy | <https://moneyrummyr.com/?code=T1XSJGTWH8G&t=1796931030> |
| 59 | Rush Gala | <https://rushgala.net/?code=MBZC94HL7CK&t=1796930969> |
| 60 | Yes Spin | <https://www.dhanwingames.com/?code=47TRK5Q6ERQ&t=1796930882> |
| 61 | Spindost | <https://spindostbonus.click/?code=HVSUTJWWXLJ&t=1796930770> |

## Implementation references

- Google Search Central covers [title links](https://developers.google.com/search/docs/appearance/title-link), [descriptions and snippets](https://developers.google.com/search/docs/appearance/snippet) and [mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing).
- Google documents [sponsored links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links), [affiliate content](https://developers.google.com/search/docs/essentials/spam-policies#thin-affiliation) and [filtered URLs](https://developers.google.com/crawling/docs/faceted-navigation).
- Use Google's [canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [breadcrumb documentation](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) for technical QA.
- See [Core Web Vitals](https://web.dev/articles/vitals) for the performance thresholds and field measurement method.
