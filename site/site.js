// Home page (index.html): tabs, search, fitting and theming the demo frames, the peg-bar counter.
// The About page loads this too; each part does nothing where its elements are missing.

// Tabs: "all" shows every section, any other shows one. The choice lives in the URL hash.
const tabs = [...document.querySelectorAll('.tabs button')];
const sections = [...document.querySelectorAll('section[data-section]')];
const frames = [...document.querySelectorAll('.sheet iframe')];

const sheets = [...document.querySelectorAll('#gallery .sheet')];
const q = document.getElementById('q'), qStatus = document.getElementById('q-status'), none = document.getElementById('none');
let tab = 'all';

// Search. A sheet matches when every word typed starts a word on it (data-q) or one of its related words (data-k, from
// tools/search-words.json), so "clock" finds the time drum. Endings (-s, -ing, -ed) are forgiven and "drop down" finds "dropdown".
// Only when nothing matches: one typing mistake per word is forgiven, then the sheets sharing the most words are shown.
const wordsOf = t => t.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/['\u2019]/g, '').match(/[\p{L}\p{N}]+/gu) || [];
const SMALL = new Set('a an and are as at by for from i in into is it like of on or that the this to when where which with effect animation interaction ui'.split(' '));
const index = sheets.map(s => {
  const w = wordsOf(s.dataset.q + ' ' + (s.dataset.k || ''));
  return [...new Set([...w, ...w.slice(1).map((x, i) => w[i] + x)])];      // the pairs find "dropdown" in "drop down"
});
const vocabulary = [...new Set(sheets.flatMap(s => wordsOf(s.dataset.q + ' ' + (s.dataset.k || ''))))];
const forms = w => [w, ...['s', 'es', 'ing', 'ed'].filter(e => w.endsWith(e) && w.length - e.length >= 4).map(e => w.slice(0, -e.length)),
  ...(/(.)\1(ing|ed)$/.test(w) ? [w.replace(/.(ing|ed)$/, '')] : []), ...(w.endsWith('ies') && w.length > 5 ? [w.slice(0, -3) + 'y'] : []), ...(w.endsWith('e') && w.length > 5 ? [w.slice(0, -1)] : [])];
const has = (i, w) => forms(w).some(f => index[i].some(x => x.startsWith(f)));
// Letters changed, missing, added or swapped between two words; stops counting above the limit.
function mistakes(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before, last = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = last; last = row;
  }
  return last[b.length];
}
function nearest(w) {
  if (w.length < 4 || sheets.some((_, i) => has(i, w))) return w;
  const limit = w.length < 8 ? 1 : 2;
  const near = vocabulary.filter(x => x[0] === w[0] || w.length > 5).map(x => [Math.min(...forms(w).map(f => mistakes(f, x, limit))) + (x[0] !== w[0]) / 2, x]).filter(n => n[0] <= limit).sort((a, b) => a[0] - b[0]);
  return near.length ? near[0][1] : w;
}
let asked, answer;
function search(text) {
  if (text === asked) return answer;
  const typed = wordsOf(text), words = typed.filter(w => !SMALL.has(w));
  const all = ws => new Set(sheets.filter((_, i) => ws.every(w => has(i, w)) || (ws.length === 2 && has(i, ws.join('')))));
  let used = words.length ? words : typed, found = all(used), close = false;
  if (used.length && !found.size) { used = used.map(nearest); found = all(used); close = found.size > 0; }
  if (used.length > 1 && !found.size) {
    const score = sheets.map((_, i) => used.filter(w => has(i, w)).length), best = Math.max(...score);
    if (best) { found = new Set(sheets.filter((_, i) => score[i] === best)); close = true; }
  }
  asked = text;
  return answer = { words: used, found, close };
}

function show(name, pressed) {
  if (name !== undefined) tab = tabs.some(b => b.dataset.tab === name) ? name : 'all';
  tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  const { words, found: matches, close } = search(q ? q.value : '');
  let found = 0;
  sheets.forEach(s => { s.hidden = !matches.has(s); });
  document.querySelector('.sheets')?.classList.toggle('flat', words.length > 0);   // matches from all groups side by side
  sections.forEach(s => {
    const any = [...s.querySelectorAll('.sheet')].some(c => !c.hidden);
    s.hidden = !any || (tab !== 'all' && s.dataset.section !== tab);
    if (!s.hidden) found += s.querySelectorAll('.sheet:not([hidden])').length;
  });
  if (!found && tab !== 'all' && words.length && pressed) { q.value = ''; return show(); }   // a pressed group wins over a search with no match in it
  if (!found && tab !== 'all' && sheets.some(s => !s.hidden)) return show('all');          // typing: the matches are in other groups
  const inUrl = location.hash.slice(1);                                // keep a group named in the address in step with the tab shown
  if (inUrl !== tab && (tabs.some(b => b.dataset.tab === inUrl) || pressed)) history.replaceState(null, '', tab === 'all' ? location.pathname : '#' + tab);
  if (none) none.hidden = found > 0;
  if (qStatus) qStatus.textContent = !words.length || !found ? '' : close ? `Nothing matches exactly. Closest: ${found} for \u201c${words.join(' ')}\u201d`
    : `${found} ${found === 1 ? 'interaction' : 'interactions'} for \u201c${q.value.trim()}\u201d`;
  frames.forEach(fit);  // frames that loaded while hidden
}
if (q) {
  q.addEventListener('input', () => {
    show(q.value.trim() ? 'all' : undefined);           // a search looks through every group
    if (q.value.trim()) document.getElementById('gallery').scrollIntoView({ behavior: 'instant' });   // bring the matches into view, from anywhere on the page
  });
  const clearSearch = () => { q.value = ''; show(); q.focus(); };
  document.getElementById('q-clear').addEventListener('click', clearSearch);
  q.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;     // Enter here confirms a word in an input method
    if (e.key === 'Escape' && q.value) { e.preventDefault(); clearSearch(); }
    if (e.key === 'Enter') { const first = document.querySelector('#gallery section:not([hidden]) .sheet:not([hidden]) .open'); if (first) first.focus(); }
  });
  // Cmd+K on Apple devices, Ctrl+K elsewhere, jumps to the search. The key hint is shown only where it is true.
  const apple = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform);
  const keyHint = document.getElementById('q-key');
  keyHint.innerHTML = apple ? '<span>\u2318</span>K' : '<span>Ctrl</span>K';
  keyHint.hidden = false;
  q.setAttribute('aria-keyshortcuts', apple ? 'Meta+K' : 'Control+K');
  document.getElementById('q-keys').prepend((apple ? 'Command K' : 'Control K') + ' comes here. ');
  const toSearch = e => {
    const isK = e.key.toLowerCase() === 'k' || (e.code === 'KeyK' && !/^[a-z]$/i.test(e.key));   // the K key on a non-Latin layout too
    if (!isK || e.defaultPrevented || (apple ? !e.metaKey || e.ctrlKey : !e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    e.preventDefault(); window.focus(); q.focus(); q.select();
  };
  addEventListener('keydown', toSearch);
  // Keys pressed inside a demo stay in its frame, so each frame listens too. A demo that uses the shortcut itself keeps it.
  document.querySelectorAll('.sheet iframe').forEach(f => f.addEventListener('load', () => f.contentWindow.addEventListener('keydown', toSearch)));
  addEventListener('pageshow', () => show());           // a reload or Back can restore the typed search
}
tabs.forEach(b => b.addEventListener('click', () => {
  show(b.dataset.tab, true);
  if (document.querySelector('.finder').getBoundingClientRect().top <= document.querySelector('.pegbar').offsetHeight) document.getElementById('gallery').scrollIntoView();
}));

// Each demo frame takes the page's colours and is sized to its content. Same origin, so its document is readable.
const MAP = { '--bg': '--surface', '--surface': '--surface-2', '--text': '--text', '--muted': '--muted', '--line': '--border',
  '--accent': '--primary', '--on-accent': '--on-primary', '--danger': '--danger', '--track': '--track' };
function theme(f) {
  const doc = f.contentDocument; if (!doc || !doc.documentElement) return;
  const cs = getComputedStyle(document.documentElement);
  for (const k in MAP) doc.documentElement.style.setProperty(k, cs.getPropertyValue(MAP[k]).trim());
  const m = doc.querySelector('main'); if (m) m.style.paddingInline = '0';  // the sheet already gives the margin
}
const MAX_FRAME_PX = 760;
function fit(f) {
  const doc = f.contentDocument, m = doc && doc.querySelector('main');
  if (!m || !f.offsetParent) return;
  m.style.minHeight = '0';                 // measure the content, not the frame it currently fills
  const h = Math.ceil(m.getBoundingClientRect().height);
  m.style.minHeight = '';
  if (h <= 0) return;
  f.style.height = Math.min(MAX_FRAME_PX, Math.max(220, h)) + 'px';
  doc.documentElement.style.overflow = h <= MAX_FRAME_PX ? 'hidden' : '';   // no inner scrollbar when it all fits
}
frames.forEach(f => f.addEventListener('load', () => {
  if (!f.contentDocument || !f.contentDocument.querySelector('main')) return;
  theme(f); fit(f);
  new f.contentWindow.ResizeObserver(() => fit(f)).observe(f.contentDocument.querySelector('main').firstElementChild);
}));
addEventListener('resize', () => frames.forEach(fit));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => frames.forEach(theme));
// A demo is loaded only when its sheet is really on screen, so animations that play on open are seen.
const seen = new IntersectionObserver(items => items.forEach(it => {
  if (it.isIntersecting) load(it.target);
}), { threshold: 0.35 });
function load(f) { if (!f.src) f.src = f.dataset.src; seen.unobserve(f); }
frames.forEach(f => seen.observe(f));
// Tab reaches a frame before it is on screen, and an empty frame has nothing to focus, so the next two are loaded ahead.
document.addEventListener('focusin', e => {
  const open = sheets.filter(s => s.offsetParent), at = open.indexOf(e.target.closest('.sheet'));
  if (at >= 0 || e.target.closest('.finder, .skip')) open.slice(Math.max(at, 0), at + 3).forEach(s => load(s.querySelector('iframe')));
});

// Masonry: each sheet spans as many 8 px rows as its height needs, and is re-measured whenever it changes size.
const ROW_PX = 8, GAP_PX = 24;
const span = (s, h) => { if (h) s.style.gridRowEnd = 'span ' + Math.ceil((h + GAP_PX) / ROW_PX); };
const pack = new ResizeObserver(items => items.forEach(it => span(it.target, it.target.offsetHeight)));
sheets.map(s => s.offsetHeight).forEach((h, i) => span(sheets[i], h));   // spans first, so nothing jumps when the 8 px rows switch on
document.querySelectorAll('.grid').forEach(g => g.classList.add('masonry'));
sheets.forEach(c => pack.observe(c));

// A hash can name a tab (#controls), a single sheet (#ripple) or a page section (#support).
function route(first) {
  const target = location.hash.slice(1), el = target && document.getElementById(target);
  const isTab = tabs.some(b => b.dataset.tab === target);
  if (el && el.classList.contains('sheet')) { if (q) q.value = ''; show('all'); }   // a linked sheet must not be filtered away
  else if (isTab || first) show(isTab ? target : 'all');
  if (!el) return;
  // A sheet: jump there at once, and again when the page has settled, since a long smooth scroll would load demos that move the layout.
  const jump = () => el.scrollIntoView({ behavior: 'instant' });
  if (first) { jump(); addEventListener('load', () => { jump(); setTimeout(jump, 400); }, { once: true }); }
  else if (el.classList.contains('sheet')) { jump(); setTimeout(jump, 400); }
  else el.scrollIntoView();
}
route(true);
addEventListener('hashchange', () => route(false));

// The peg bar counts the sheet near the top of the screen.
const countEl = document.getElementById('count'), groupEl = document.getElementById('group');
const here = new IntersectionObserver(items => items.forEach(it => {
  if (!it.isIntersecting) return;
  countEl.textContent = it.target.querySelector('.no').textContent;
  groupEl.textContent = it.target.closest('section').querySelector('h2').textContent;
}), { rootMargin: '-20% 0px -65% 0px' });
sheets.forEach(s => here.observe(s));

// Only one bar stays while reading down: once the tabs reach the top bar, the top bar makes way. Scrolling up, or focus in it, brings it back.
const bar = document.querySelector('.pegbar'), finderEl = document.querySelector('.finder');
if (finderEl) {
  const NUDGE_PX = 8;        // smaller moves are layout settling, not a change of direction
  let last = scrollY;
  const setDown = on => document.documentElement.classList.toggle('down', on);
  addEventListener('scroll', () => {
    const stuck = finderEl.getBoundingClientRect().top <= bar.offsetHeight + 1;
    if (!stuck) setDown(false);
    if (Math.abs(scrollY - last) < NUDGE_PX) return;
    setDown(stuck && scrollY > last && !bar.contains(document.activeElement));
    last = scrollY;
  }, { passive: true });
  bar.addEventListener('focusin', () => setDown(false));
}

// Copy buttons. If the clipboard is blocked, the text is selected so it can be copied by hand.
document.querySelectorAll('[data-copy]').forEach(b => {
  const text = document.getElementById(b.dataset.copy), label = b.textContent;
  b.hidden = false; b.setAttribute('aria-live', 'polite');
  let timer;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.textContent); b.textContent = 'Copied. Paste it into your agent'; }
    catch { const fold = text.closest('details'); if (fold) fold.open = true; getSelection().selectAllChildren(text); b.textContent = 'Selected, now copy it'; }
    clearTimeout(timer); timer = setTimeout(() => { b.textContent = label; }, 2500);
  });
});

// Hero headline: the three blue words do what they say. This is pointer play on top of plain heading text;
// nothing here is needed to use the page, so there is no keyboard version. With reduced motion only the press dims.
const RUBBER_PX = 140;       // how far a dragged word can stretch before it resists hard
const LEAN = 0.22;           // share of the pointer's offset that the hover word follows
const calm = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.word').forEach(w => {
  const kind = w.dataset.word;
  const rest = () => { w.classList.remove('live', 'down'); w.style.transform = ''; };
  if (kind === 'press') {
    w.addEventListener('pointerdown', e => {
      w.classList.add('down');
      if (calm.matches) return;
      const r = w.getBoundingClientRect(), ring = document.createElement('i');
      ring.className = 'ring'; ring.style.left = e.clientX - r.left + 'px'; ring.style.top = e.clientY - r.top + 'px';
      ring.addEventListener('animationend', () => ring.remove()); w.append(ring);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => w.addEventListener(t, rest));
  }
  if (kind === 'drag') {
    let from = null;
    const rubber = d => d / (1 + Math.abs(d) / RUBBER_PX);   // the further the pull, the less the word follows
    w.addEventListener('pointerdown', e => { if (e.button !== 0 || calm.matches) return; from = [e.clientX, e.clientY]; w.setPointerCapture(e.pointerId); w.classList.add('live'); });
    w.addEventListener('pointermove', e => {
      if (!from) return;
      const x = rubber(e.clientX - from[0]), y = rubber(e.clientY - from[1]);
      w.style.transform = `translate(${x}px, ${y}px) rotate(${x * 0.04}deg)`;
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => w.addEventListener(t, () => { from = null; rest(); }));
  }
  if (kind === 'hover') {
    w.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || calm.matches) return;
      const r = w.getBoundingClientRect();
      w.classList.add('live');
      w.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * LEAN}px, ${(e.clientY - r.top - r.height / 2) * LEAN}px)`;
    });
    w.addEventListener('pointerleave', rest);
  }
});
