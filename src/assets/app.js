(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const announcer = $('#announcer');
  let announceTimer;
  const announce = (text, delay = 0) => {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      announcer.textContent = '';
      requestAnimationFrame(() => { announcer.textContent = text; });
    }, delay);
  };

  // Analytics hook. Sends nothing: a consented script can listen for this event.
  // Never put URLs, referral codes or search text in the detail.
  const track = (event, detail = {}) => document.dispatchEvent(new CustomEvent('yonobhai:track', { detail: { event, ...detail } }));

  /* Saved platform IDs */
  const KEY = 'yonobhai.saved';
  let storageOk = true;
  let saved = new Set();
  const loadSaved = () => {
    try {
      const ids = JSON.parse(localStorage.getItem(KEY) || '[]');
      saved = new Set(Array.isArray(ids) ? ids.filter((x) => typeof x === 'string') : []);
    } catch (e) {
      if (!(e instanceof SyntaxError)) storageOk = false;
    }
  };
  const storeSaved = () => {
    try { localStorage.setItem(KEY, JSON.stringify([...saved])); } catch { storageOk = false; }
  };
  loadSaved();

  const cards = $$('.card').map((el) => ({
    el,
    id: el.dataset.id,
    name: el.dataset.name,
    order: Number(el.dataset.order),
    tags: el.dataset.tags.split(' '),
    url: $('.visit', el).getAttribute('href'),
  }));
  const known = new Set(cards.map((c) => c.id));
  // The home page knows the current register, so it ignores retired IDs.
  const savedCount = () => (cards.length ? [...saved].filter((id) => known.has(id)).length : saved.size);
  const paintSaved = () => {
    $$('[data-saved-count]').forEach((el) => { el.textContent = savedCount(); });
    for (const c of cards) {
      const on = saved.has(c.id);
      const btn = $('.save', c.el);
      btn.classList.toggle('is-saved', on);
      $('.save-text', btn).textContent = on ? 'Saved' : 'Save';
      $('.save-extra', btn).textContent = on ? ` ${c.name}, select to remove` : ` ${c.name}`;
    }
  };

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const pop = (el) => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };

  /* Menu */
  const menu = $('.menu');
  const opener = $('.menu-open');
  opener.addEventListener('click', () => menu.showModal());
  $('.menu-close').addEventListener('click', () => menu.close());
  menu.addEventListener('click', (e) => {
    if (e.target === menu) menu.close();
  });
  let restoreFocus = true;
  menu.addEventListener('close', () => { if (restoreFocus) opener.focus(); restoreFocus = true; });
  matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });

  /* Footer groups collapse on phones */
  const wide = matchMedia('(min-width: 768px)');
  const groups = $$('.footer-group').map((g) => ({ h: $('h2', g), ul: $('ul', g), text: $('h2', g).textContent }));
  const paintFooter = () => groups.forEach(({ h, ul, text }) => {
    ul.hidden = !wide.matches;
    if (wide.matches) { h.textContent = text; return; }
    ul.id = `${h.id}-links`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = text;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', ul.id);
    btn.addEventListener('click', () => {
      ul.hidden = !ul.hidden;
      btn.setAttribute('aria-expanded', String(!ul.hidden));
    });
    h.replaceChildren(btn);
  });
  paintFooter();
  $('.footer-groups').classList.add('ready');
  wide.addEventListener('change', paintFooter);

  $('[data-year]').textContent = new Date().getFullYear();

  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  };

  /* Report form */
  const form = $('#report-form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const listing = $('#report-listing').value;
    const body = `Listing: ${listing}\nProblem: ${$('#report-problem').value.trim()}`;
    const status = $('#report-status');
    const fallback = $('#report-fallback');
    fallback.hidden = true;
    if (e.submitter?.value === 'email') {
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Link report: ${listing}`)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Your email app should open with the report. Send it from there. If nothing opens, copy the report instead.';
    } else if (await copyText(body)) {
      status.textContent = 'Report copied. Paste it into an email to us.';
    } else {
      status.textContent = 'Your browser blocked copying. Select the text below and copy it.';
      fallback.value = body;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
    }
  });

  if (!cards.length) {
    paintSaved();
    addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) { loadSaved(); paintSaved(); } });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) { restoreFocus = false; menu.close(); } });
    return;
  }

  /* Directory */
  const list = $('#cards');
  const input = $('#search');
  const clearBtn = $('.search-clear');
  const sort = $('#sort');
  const section = $('#platforms');
  const title = $('#platforms-title');
  const empty = $('#empty');
  const suggest = $('#suggest');
  const FILTERS = $$('[data-filter]').map((b) => b.dataset.filter);
  const state = { q: '', filter: 'all', sort: 'az' };

  const norm = (s) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  for (const c of cards) {
    c.key = norm(c.name);
    c.other = [c.el.dataset.host, ...c.el.dataset.aliases.split('|')].map(norm).filter(Boolean);
  }
  const queryKey = (q) => {
    // Accept a pasted link by searching for its hostname.
    if (/^https?:\/\//i.test(q.trim())) { try { return norm(new URL(q.trim()).hostname); } catch { /* use the text */ } }
    return norm(q);
  };
  const rank = (c, q) => {
    if (!q) return 0;
    if (c.key === q) return 0;
    if (c.key.startsWith(q)) return 1;
    if (c.key.includes(q)) return 2;
    return c.other.some((o) => o.includes(q)) ? 3 : -1;
  };

  const persist = () => {
    try { sessionStorage.setItem('yonobhai.view', JSON.stringify({ ...state, y: Math.round(scrollY) })); } catch { /* optional */ }
  };

  // Highlight the part of a label that matches, ignoring spaces and punctuation.
  const paintMatch = (el, text, q) => {
    if (!q && !$('mark', el)) return;
    let flat = '';
    const at = [];
    [...text].forEach((ch, i) => { for (const n of norm(ch)) { flat += n; at.push(i); } });
    const start = q ? flat.indexOf(q) : -1;
    if (start < 0) { el.textContent = text; return; }
    const chars = [...text];
    const [a, b] = [at[start], at[start + q.length - 1] + 1];
    const mark = document.createElement('mark');
    mark.textContent = chars.slice(a, b).join('');
    el.replaceChildren(chars.slice(0, a).join(''), mark, chars.slice(b).join(''));
  };

  // Let an address wrap before its ending, so ".com" is never split into ".co" and "m".
  const keepEnding = (el) => {
    if ($('wbr', el)) return;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node = null;
    let at = -1;
    while (walk.nextNode()) {
      const i = walk.currentNode.data.lastIndexOf('.');
      if (i >= 0) { node = walk.currentNode; at = i; }
    }
    if (node) node.splitText(at).before(document.createElement('wbr'));
  };

  // Slide cards from their old place to their new one. Only cards on screen are animated.
  const running = new Map();
  const onScreen = (r) => r.bottom > 0 && r.top < innerHeight;
  const measure = () => new Map(cards.filter((c) => !c.el.hidden).map((c) => [c, c.el.getBoundingClientRect()]));
  const animateFrom = (before) => {
    for (const a of running.values()) a.cancel();
    running.clear();
    for (const [c, r] of measure()) {
      const old = before.get(c);
      if (!onScreen(r)) continue;
      const moved = old && onScreen(old);
      if (moved && Math.abs(old.left - r.left) < 1 && Math.abs(old.top - r.top) < 1) continue;
      const from = moved ? { transform: `translate(${old.left - r.left}px, ${old.top - r.top}px)` } : { opacity: 0, transform: 'scale(.94)' };
      const a = c.el.animate([from, {}], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      running.set(c, a);
      a.onfinish = () => running.delete(c);
    }
  };

  let noResultsTimer;
  const render = ({ quiet = false, delay = 0 } = {}) => {
    const before = !quiet && motion.matches ? measure() : null;
    const q = queryKey(state.q);
    const dir = state.sort === 'za' ? -1 : 1;
    const hits = cards
      .map((c) => ({ c, r: rank(c, q) }))
      .filter(({ c, r }) => r >= 0 && (state.filter === 'all' || (state.filter === 'saved' ? saved.has(c.id) : c.tags.includes(state.filter))))
      .sort((a, b) => a.r - b.r || dir * (a.c.order - b.c.order))
      .map(({ c }) => c);
    const shown = new Set(hits);
    const next = [...hits, ...cards.filter((c) => !shown.has(c))];
    // Moving nodes drops focus, so reorder only when the order changed.
    if (next.some((c, i) => list.children[i] !== c.el)) list.append(...next.map((c) => c.el));
    for (const c of cards) {
      c.el.hidden = !shown.has(c);
      paintMatch($('h3 a', c.el), c.name, q);
      paintMatch($('.host-text', c.el), c.el.dataset.host, q);
      keepEnding($('.host-text', c.el));
    }
    if (before) animateFrom(before);

    const total = hits.length;
    const label = `${total} ${total === 1 ? 'platform' : 'platforms'}`;
    const filtered = Boolean(state.q.trim()) || state.filter !== 'all';
    $('#result-count').textContent = filtered ? `${total} of ${cards.length} platforms` : label;
    $('#search-count').textContent = !total ? 'No matches' : filtered ? `${label} found` : label;
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
    input.value = state.q;
    sort.value = state.sort;
    clearBtn.hidden = !state.q;

    list.hidden = !total;
    empty.hidden = Boolean(total);
    if (!total) {
      const noneSaved = state.filter === 'saved' && !savedCount();
      $('#empty-title').textContent = noneSaved ? 'No saved platforms yet' : 'No platforms match';
      $('#empty-text').textContent = noneSaved ? 'Select Save on a listing to keep it here on this device.' : 'Check the spelling or remove a filter.';
      $('#empty-action').textContent = noneSaved ? 'Browse platforms' : 'Clear filters';
    }
    clearTimeout(noResultsTimer);
    if (!total && q) noResultsTimer = setTimeout(() => track('search_no_results', { placement: 'directory' }), 800);
    if (!quiet) announce(total ? `${label} shown` : $('#empty-title').textContent, delay);
    persist();
    return hits;
  };

  const fragment = () => {
    const hash = state.filter === 'all' ? '' : state.filter === 'saved' ? '#saved' : `#filter=${state.filter}`;
    history.replaceState(history.state, '', location.pathname + location.search + hash);
  };
  const setFilter = (f) => { state.filter = f; fragment(); render();
    // The filter bar sticks, so bring a shorter list back into view.
    if (section.getBoundingClientRect().top < 0) section.scrollIntoView();
    track('filter_used', { filter: f, placement: 'directory' }); };
  const reset = () => { state.q = ''; state.filter = 'all'; fragment(); render(); };

  /* Top matches under the search field */
  const closeSuggest = () => { suggest.hidden = true; };
  const openSuggest = (hits) => {
    suggest.replaceChildren(...hits.slice(0, 4).map((c) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const name = document.createElement('strong');
      const host = document.createElement('span');
      a.href = `#p-${c.id}`;
      name.textContent = c.name;
      host.textContent = c.el.dataset.host;
      const q = queryKey(state.q);
      paintMatch(name, c.name, q);
      paintMatch(host, c.el.dataset.host, q);
      host.className = 'suggest-host';
      const tile = $('.tile', c.el).cloneNode(true);
      if (tile.src) tile.loading = 'eager';
      a.append(tile, name, ' ', host);
      li.append(a);
      return li;
    }));
    suggest.hidden = !hits.length || !queryKey(state.q);
  };
  suggest.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const el = $(a.getAttribute('href'));
    closeSuggest();
    el.scrollIntoView({ block: 'center' });
    $('.visit', el).focus({ preventScroll: true });
    el.classList.add('found');
    setTimeout(() => el.classList.remove('found'), 1800);
  });
  $('#search-form').addEventListener('keydown', (e) => {
    if (suggest.hidden) return;
    const stops = [input, ...$$('a', suggest)];
    const at = stops.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); closeSuggest(); input.focus(); }
    else if (at >= 0 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      stops[(at + (e.key === 'ArrowDown' ? 1 : -1) + stops.length) % stops.length].focus();
    }
  });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#search-form')) closeSuggest(); });
  $('#search-form').addEventListener('focusout', (e) => { if (e.relatedTarget && !e.relatedTarget.closest('#search-form')) closeSuggest(); });

  /* Checklist progress. Kept in memory only. */
  const boxes = $$('.checks input');
  const paintChecks = () => {
    const n = boxes.filter((b) => b.checked).length;
    $('.progress-track i').style.transform = `scaleX(${n / boxes.length})`;
    $('#check-status').textContent = n === boxes.length
      ? 'All 4 checked. If any answer was missing, treat the offer as unconfirmed.'
      : `${n} of ${boxes.length} checked`;
  };
  boxes.forEach((b) => b.addEventListener('change', paintChecks));
  paintChecks();

  input.addEventListener('input', () => { state.q = input.value; openSuggest(render({ delay: 500 })); });
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); closeSuggest(); input.blur(); section.scrollIntoView(); title.focus({ preventScroll: true }); });
  clearBtn.addEventListener('click', () => { state.q = ''; render(); closeSuggest(); input.focus(); });
  sort.addEventListener('change', () => { state.sort = sort.value; render({ quiet: true }); announce(`Sorted ${sort.selectedOptions[0].text}`); });
  $('.filters').addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (b) setFilter(b.dataset.filter); });
  $('#empty-action').addEventListener('click', () => { reset(); section.scrollIntoView(); title.focus({ preventScroll: true }); });

  list.addEventListener('click', async (e) => {
    const el = e.target.closest('.card');
    if (!el) return;
    const c = cards.find((x) => x.el === el);
    if (e.target.closest('.visit')) { track('platform_click', { id: c.id, placement: 'directory' }); return; }
    if (e.target.closest('.save')) {
      loadSavedIfStored();
      const adding = !saved.has(c.id);
      if (adding) saved.add(c.id); else saved.delete(c.id);
      storeSaved();
      paintSaved();
      if (adding) pop($('svg', e.target.closest('.save')));
      pop($('.tools .badge'));
      $('#storage-note').hidden = storageOk;
      if (state.filter === 'saved') {
        const visible = cards.filter((x) => !x.el.hidden).sort((a, b) => a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1);
        const at = visible.indexOf(c);
        const next = visible[at + 1] || visible[at - 1];
        render({ quiet: true });
        (next ? $('.save', next.el) : $('#empty-action')).focus();
      }
      announce(`${c.name} ${adding ? 'saved' : 'removed from saved'}${storageOk ? '' : '. Your browser is blocking storage, so this lasts only until the page closes or reloads'}`);
      if (adding) track('save_platform', { id: c.id, placement: 'directory' });
      return;
    }
    const copy = e.target.closest('.copy');
    if (!copy) return;
    $('.copy-fallback', el)?.remove();
    if (await copyText(c.url)) {
      const text = $('.copy-text', copy);
      text.textContent = 'Copied';
      copy.classList.add('done');
      clearTimeout(c.timer);
      c.timer = setTimeout(() => { text.textContent = 'Copy link'; copy.classList.remove('done'); }, 2000);
      announce(`Link for ${c.name} copied`);
      track('copy_link', { id: c.id, placement: 'directory' });
    } else {
      const label = document.createElement('label');
      label.className = 'copy-fallback';
      label.textContent = 'Copying is blocked. Select and copy this link:';
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = c.url;
      label.append(field);
      el.append(label);
      field.focus();
      field.select();
    }
  });
  // Another tab may have changed the list since this page loaded.
  function loadSavedIfStored() { if (storageOk) loadSaved(); }

  addEventListener('storage', (e) => {
    if (e.key !== KEY && e.key !== null) return;
    loadSaved(); paintSaved();
    if (state.filter === 'saved') render({ quiet: true });
  });

  /* Section links and shareable fragments */
  const go = (hash) => {
    if (hash === '#search') { scrollTo(0, 0); input.focus({ preventScroll: true }); return true; }
    if (hash === '#saved') { state.q = ''; state.filter = 'saved'; }
    else if (hash === '#platforms') { state.q = ''; state.filter = 'all'; }
    else if (hash.startsWith('#filter=') && FILTERS.includes(hash.slice(8))) { state.filter = hash.slice(8); }
    else return false;
    render();
    section.scrollIntoView();
    title.focus({ preventScroll: true });
    return true;
  };
  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="/#"]');
    const inMenu = e.target.closest('.menu a');
    if (inMenu) { restoreFocus = false; menu.close(); }
    if (!a) return;
    const hash = a.getAttribute('href').slice(1);
    if (['#search', '#saved', '#platforms'].includes(hash)) {
      e.preventDefault();
      history.pushState(null, '', hash === '#search' ? location.pathname : hash);
      go(hash);
    }
  });
  addEventListener('popstate', () => { go(location.hash); });

  /* Restore the view when someone returns */
  let view = null;
  try { view = JSON.parse(sessionStorage.getItem('yonobhai.view')); } catch { /* optional */ }
  const type = performance.getEntriesByType('navigation')[0]?.type;
  const returning = type === 'back_forward' || type === 'reload';
  paintSaved();
  if (view && (returning || !location.hash)) {
    state.q = typeof view.q === 'string' ? view.q : '';
    if (FILTERS.includes(view.filter)) state.filter = view.filter;
    if (view.sort === 'za') state.sort = 'za';
    render({ quiet: true });
    if (returning && view.y > 0) {
      const y = view.y;
      history.scrollRestoration = 'manual';
      const restore = () => scrollTo({ top: y, behavior: 'instant' });
      restore();
      addEventListener('load', () => { restore(); history.scrollRestoration = 'auto'; }, { once: true });
    }
  } else if (location.hash) {
    go(location.hash);
  }
  addEventListener('pagehide', persist);
})();
