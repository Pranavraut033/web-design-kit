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
    if (/[\p{L}\p{N}]/u.test(q.value)) document.getElementById('gallery').scrollIntoView({ behavior: 'instant' });   // bring the matches into view, from anywhere on the page
  });
  const clearSearch = () => { q.value = ''; show(); q.focus(); };
  document.getElementById('q-clear').addEventListener('click', clearSearch);
  q.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;     // Enter here confirms a word in an input method
    if (e.key === 'Escape' && q.value) { e.preventDefault(); clearSearch(); }
    if (e.key === 'Enter' && q.value.trim()) { const first = document.querySelector('#gallery section:not([hidden]) .sheet:not([hidden]) .open'); if (first) first.focus(); }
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
// The row of groups is wider than most windows. The arrows are for the mouse; Tab and swiping reach every group without them.
const row = document.querySelector('.tabs .wrap');
if (row) {
  const slide = x => row.scrollBy({ left: x, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  const edges = () => {
    row.parentElement.classList.toggle('more-l', row.scrollLeft > 4);
    row.parentElement.classList.toggle('more-r', row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
  };
  [['l', 'M10 3 5 8l5 5'], ['r', 'M6 3l5 5-5 5']].forEach(([side, path]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'move ' + side; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true');
    b.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
    b.addEventListener('click', () => slide((side === 'l' ? -0.7 : 0.7) * row.clientWidth));
    row.after(b);
  });
  row.addEventListener('scroll', edges, { passive: true });
  row.addEventListener('focusin', e => { const a = e.target.getBoundingClientRect(), w = row.getBoundingClientRect(); if (a.left < w.left + 100) slide(a.left - w.left - 100); else if (a.right > w.right - 100) slide(a.right - w.right + 100); });
  new ResizeObserver(edges).observe(row);
  edges();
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

// Easter eggs (home page only): used for real, some demos spill over onto the whole page, and a counter keeps score.
// The count lives in this Set and nowhere else, as the privacy notice promises. The demos know nothing about it: the page
// watches them from outside, so an egg stops working if its demo is reworded. tools/check_entries.py guards that wording.
const eggBox = document.getElementById('eggs');
if (eggBox) {
  const NOTE_MS = 8000;
  const ALARM_SETTLE_MS = 700, ALARM_AHEAD_MS = 600000;   // the wheel must rest; an alarm further off than this never rings
  const ALARM_LATE_MS = 120000;                      // the minute may pass while someone is still turning the wheel
  const BIN_MS = 4300, BIN_SPREAD_MS = 500;          // one trip into the bin and back; the farthest piece leaves this much later
  const PETS = 3;
  const NAP_MS = 20000, STIR_PX = 4, AWAY_MS = 1600; // idle time until the cat sleeps; how far the mouse moves before it notices; how long a fright lasts
  const root = document.documentElement, off = document.getElementById('off');
  const note = document.getElementById('note'), noteText = note.querySelector('p');
  const noteCount = document.getElementById('note-count'), noteStop = document.getElementById('note-stop');
  const found = new Set(), staying = new Map();      // staying: the bin and the cat, by egg, until they are put away
  let running = null, told = null, noteTimer = 0, back = () => {};

  // Remembers what has the focus, inside a demo too, and returns a function that gives it back.
  const keepFocus = () => {
    const outer = document.activeElement, inner = outer.contentDocument && outer.contentDocument.activeElement;
    return () => {
      if (outer === q && matchMedia('(pointer: coarse)').matches) return;   // it would open the phone's keyboard
      (inner && inner !== outer.contentDocument.body ? inner : outer).focus({ preventScroll: true });
    };
  };
  const remember = () => { if (!document.activeElement.closest('#note, .stray, .bin')) back = keepFocus(); };
  // Called with what had the focus before something was put away: if that is gone now, the focus goes back to where it was.
  const giveBack = had => { if (had.hidden || had.inert) back(); };

  const onScreen = el => { const r = el.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < innerHeight; };
  // Sinks the cat or the bin out of the window.
  function sink(el) {
    el.inert = true;
    el.animate(calm.matches ? { opacity: [1, 0] } : { translate: el.matches('.scared') ? '0 100vh' : ['0 0', '0 100%'] }, { duration: 150, fill: 'forwards' });   // a scared cat falls on from where it is
    setTimeout(() => el.remove(), 150);              // not onfinish, which waits while the browser tab is hidden
  }

  // Puts a button on the page that stays until it is put away, whatever other eggs do meanwhile.
  function stay(egg, className, label, art, onClick) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = className; el.setAttribute('aria-label', label);
    el.append(...art);
    el.addEventListener('click', onClick);
    document.body.append(el);
    staying.set(egg, el);
    return el;
  }
  function putAway(egg) {
    const el = staying.get(egg), had = document.activeElement;
    if (!el) return;
    staying.delete(egg);
    sink(el);
    giveBack(had);
  }
  const drawing = html => document.createRange().createContextualFragment(html).children;

  // Plays one animation on the sheets on screen, except the demo's own. With reduced motion they all just dim once.
  function sheetsPlay(own, keys, timing) {
    let on = sheets.filter(s => s !== own && onScreen(s));
    if (!on.length) on = [own];
    const plays = on.map(s => calm.matches ? s.animate({ opacity: [1, 0.4, 1] }, 1200)
      : s.animate(keys, timing(Math.max(0, s.getBoundingClientRect().left / innerWidth))));   // 0 at the left edge, 1 at the right
    return { ms: Math.max(...plays.map(a => a.effect.getComputedTiming().endTime)), undo: () => plays.forEach(a => a.cancel()) };
  }

  // The cat curled up. Its eyes are drawn twice, shut for sleeping and wide for a fright.
  const LOAF = `<svg class="loaf" viewBox="0 0 112 72" aria-hidden="true"><path class="fur" d="M20 70C14 40 40 26 66 28c28 2 42 20 40 42z"/><path class="line" d="M104 56c2 12-16 13-40 10"/>
    <path class="fur" d="M6 62V34l2-18 13 10h14l13-10 2 18v28a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8z"/><path class="line" d="M24 56q2 2 4 0q2 2 4 0M2 52l10 2M2 60l10-1M54 52l-10 2M54 60l-10-1"/>
    <path class="line shut" d="M15 45q4 4 8 0M33 45q4 4 8 0"/><g class="wide"><circle class="ink" cx="19" cy="44" r="5"/><circle class="ink" cx="37" cy="44" r="5"/></g></svg>
    <span class="zzz" aria-hidden="true"><b>z</b><b>z</b><b>z</b></span>`;

  // Each egg: the sheet it lives in, its name and hint, how it is noticed (hit: a state of the demo; wire: its own listener),
  // and run, which returns how to undo it, after how long it ends by itself (ms), and an extra line for the note. What stays has an awayLabel.
  const EGGS = [
    { id: 'slide-to-confirm', name: 'Lights out', hint: 'One slider says exactly what it does. Believe it.', quiet: true, delay: 450,   // time to read "Powered off"
      hit: d => d.querySelector('#track.done'),
      run(own, egg) {
        const y = scrollY, refocus = keepFocus();
        off.onclose = () => {
          scrollTo({ top: y, behavior: 'instant' }); refocus();
          if (running && running.egg === egg) stop();
          if (!running) tell(egg);                   // the note cannot be seen while the dialog covers everything
        };
        off.showModal();
        return { undo: () => off.close() };
      } },
    { id: 'hold-to-confirm', name: 'In the bin', hint: 'One button makes sure you mean it. Mean it.', delay: 450,   // time to read "Deleted"
      hit: d => d.querySelector('#label').textContent === 'Deleted',
      awayLabel: 'Put it away',
      run(own, egg) {
        const bin = staying.get(egg) || stay(egg, 'bin', 'Throw the page in the bin again', drawing('<svg viewBox="0 0 80 100" aria-hidden="true"><path class="fur" d="M14 30h52l-6 66H20z"/><path class="line" d="M30 44l3 38M40 44v38M50 44l-3 38"/><path class="fur lid" d="M8 30v-8h22v-7h20v7h22v8z"/></svg>'), () => fire(egg, own));
        const parts = [...document.querySelectorAll('.pegbar > .wrap, .finder .wrap, .hero > .wrap > *, .galleryhead, .eggs, #gallery .label, .sheet, #support, .foot')].filter(onScreen);
        if (calm.matches) {
          const dims = parts.map(el => el.animate({ opacity: [1, 0.4, 1] }, 1200));
          return { ms: 1200, undo: () => dims.forEach(a => a.cancel()) };
        }
        // Every piece of the page on screen shrinks into the bin, stays there for two seconds and comes back out.
        const size = bin.offsetWidth, to = { x: bin.offsetLeft + size / 2, y: innerHeight - size };
        const pieces = parts.map(el => {
          const r = el.getBoundingClientRect(), x = to.x - r.left - r.width / 2, y = to.y - r.top - r.height / 2;
          return { el, x, y, far: Math.hypot(x, y), scale: size * 0.5 / Math.max(r.width, r.height) };
        });
        // A sheet at the edge of the window flies through the middle of it. Its demo must not load on that trip, or the page comes back longer.
        const unloaded = pieces.map(p => p.el.querySelector('iframe')).filter(f => f && !f.src);
        unloaded.forEach(f => seen.unobserve(f));
        const farthest = Math.max(...pieces.map(p => p.far));
        const plays = pieces.map(({ el, x, y, far, scale }, i) => {
          const turn = i % 2 ? 1 : -1;
          const air = `translate(${x * 0.35}px, ${y * 0.35 - 60}px) rotate(${turn * 10}deg) scale(${Math.max(scale, 0.45)})`;
          const inside = `translate(${x}px, ${y}px) rotate(${turn * 50}deg) scale(${scale})`;
          return el.animate([
            { transform: 'none', opacity: 1, easing: 'ease-out' }, { offset: 0.1, transform: air, easing: 'ease-in' },
            { offset: 0.2, transform: inside, opacity: 1 }, { offset: 0.21, transform: inside, opacity: 0 },
            { offset: 0.7, transform: inside, opacity: 0 }, { offset: 0.71, transform: inside, opacity: 1, easing: 'ease-out' },
            { offset: 0.84, transform: air, easing: 'ease-in-out' }, { offset: 1, transform: 'none', opacity: 1 },
          ], { duration: BIN_MS, delay: far / farthest * BIN_SPREAD_MS });
        });
        const ms = BIN_MS + BIN_SPREAD_MS;
        plays.push(bin.querySelector('.lid').animate({ rotate: ['0deg', '-70deg', '-70deg', '0deg', '0deg', '-70deg', '-70deg', '0deg'], offset: [0, 0.06, 0.3, 0.34, 0.58, 0.62, 0.9, 0.95] }, ms));
        return { ms, undo() { plays.forEach(a => a.cancel()); unloaded.forEach(f => seen.observe(f)); } };
      } },
    { id: 'dust-delete', name: 'Clean sweep', hint: 'Leave no message behind.',
      hit: d => d.querySelector('#status').textContent === 'All deleted',
      run: own => sheetsPlay(own, { opacity: [1, 0, 0, 1], offset: [0, 0.25, 0.7, 1] }, x => ({ duration: 2000, delay: 700 + x * 400 })) },
    { id: 'completion-easter-egg', name: 'The stray', hint: 'Someone here likes being petted. Once is not enough.',
      wire(d, go) { let pets = 0; d.querySelector('#cat').addEventListener('click', () => { if (++pets % PETS === 0) go(); }); },
      awayLabel: 'Send it home',
      run(own, egg) {
        if (staying.has(egg)) purr();                // petted again in its demo while it is out
        else {
          stay(egg, 'stray', 'Pet the cat', [document.importNode(own.querySelector('iframe').contentDocument.querySelector('#cat svg'), true), ...drawing(LOAF)],
            () => { purr(); if (!running) tell(egg, 'Purr.'); });
          stir();
        }
        return {};
      } },
    { id: 'edit-mode-jiggle', name: 'Ten gone', hint: 'What does a page do when there is nothing left to edit?',
      hit: d => d.querySelector('#phone.editing') && !d.querySelector('.slot'),
      run: own => sheetsPlay(own, { rotate: ['-0.4deg', '0.4deg'] }, () => ({ duration: 180, iterations: 22, direction: 'alternate', delay: Math.random() * 180 })) },
    { id: 'applause-button', name: 'Encore', hint: 'Nobody ever claps fifty times.',
      hit: d => d.querySelector('#status').textContent === 'You gave 50 of 50',
      run: own => ({ line: 'Thank you. That was all fifty.', ...sheetsPlay(own,
        { transform: ['none', 'perspective(1600px) rotateX(-10deg)', 'none'], transformOrigin: ['50% 100%', '50% 100%', '50% 100%'], easing: 'ease-in-out' },
        x => ({ duration: 1000, delay: x * 600 })) }) },
    { id: 'wheel-picker', name: 'Wake-up call', hint: 'The alarm clock knows what time it is, all 24 hours of it.',
      wire(d, go) {
        const out = d.querySelector('#out');
        let ring = 0;
        const due = () => document.hidden ? document.addEventListener('visibilitychange', due, { once: true }) : go();   // rings when someone is there
        new MutationObserver(() => {
          clearTimeout(ring);
          const [, h, m] = out.textContent.match(/(\d\d):(\d\d)/) || [];
          let ms = new Date().setHours(h, m, 0, 0) - Date.now();
          if (ms <= -ALARM_LATE_MS) ms += 86400000;          // already past, so it means tomorrow
          if (ms < ALARM_AHEAD_MS) ring = setTimeout(due, Math.max(ALARM_SETTLE_MS, ms));
        }).observe(out, { childList: true });
      },
      run(own) {
        const shake = [0, -3, 3, -3, 3, -3, 3, 0, 0, 0, -3, 3, -3, 3, -3, 3, 0].map(x => `translateX(${x}px)`);
        const plays = calm.matches ? [] : [own, finderEl.firstElementChild].map(el => el.animate({ transform: shake }, 1500));
        const time = own.querySelector('iframe').contentDocument.querySelector('#out').textContent.replace('Alarm ', '');
        const now = new Date().toTimeString().slice(0, 5) === time;
        return { line: `It ${now ? 'is' : 'was'} ${time}. Your alarm works.`, ms: 1500, undo: () => plays.forEach(a => a.cancel()) };
      } },
    { id: 'generic', name: 'Generic UI', hint: 'The headline warns you about something. Click it, or search for it.', stopLabel: 'Put it back',
      run() {
        const set = on => { root.classList.toggle('generic', on); frames.forEach(theme); };
        set(true);
        return { undo: () => set(false) };           // stays until it is stopped
      } },
  ];

  // The cat, once it is out. When nothing has moved for a while it falls asleep, in its corner or, every other time, on top of
  // the mouse pointer. The next move, scroll or key gives it a fright: it leaps, drops off the screen and climbs back into its corner.
  const stray = EGGS.find(e => e.id === 'completion-easter-egg');
  let mouse = null, nap = 0, naps = 0;               // mouse: where it was last seen, over a demo too

  function purr() {
    const cat = staying.get(stray);
    if (cat.matches('.scared')) return;
    say(cat, 'Purr.');
    if (calm.matches || cat.getAnimations().length) return;
    cat.animate({ scale: ['1 1', '1.05 0.92', '0.97 1.07', '1 1'] }, { duration: 500, easing: 'ease-in-out' });
    for (let i = 0; i < 7; i++) {
      const star = document.createElement('i'), a = Math.PI * (1 + (i + 0.5) / 7);   // the upper half of a circle
      cat.append(star);
      star.animate({ translate: ['0 0', `${Math.cos(a) * 64}px ${Math.sin(a) * 64}px`], rotate: ['45deg', '225deg'], opacity: [1, 0] }, { duration: 700, easing: 'ease-out' });
      setTimeout(() => star.remove(), 700);
    }
  }
  function say(cat, text) {
    const word = document.createElement('b');
    word.textContent = text; word.setAttribute('aria-hidden', 'true');
    cat.querySelector(':scope > b')?.remove();       // petted again before the last one faded
    cat.append(word);
    word.animate({ opacity: [0, 1, 1, 0], ...calm.matches ? {} : { translate: ['0 6px', '0 0', '0 -4px', '0 -14px'] } }, 1100);
    setTimeout(() => word.remove(), 1100);
  }

  function doze() {
    const cat = staying.get(stray);
    if (!cat) return;
    if (document.hidden || off.open || running && running.timer) return stir();   // not now, so try again later
    cat.classList.add('asleep');
    const outer = document.activeElement, typing = ((outer.contentDocument || document).activeElement || outer).matches('input:not([type=checkbox], [type=radio], [type=range]), textarea, select, [contenteditable]');
    if (calm.matches || !mouse || mouse.gone || mouse.held || typing || cat.matches(':focus-visible')) return;
    const under = document.elementFromPoint(mouse.x, mouse.y);
    if (!under || under.closest('.stray, .bin, #note') || naps++ % 2) return;
    cat.classList.add('perched');
    cat.style.left = Math.min(Math.max(8, mouse.x - cat.offsetWidth / 2), innerWidth - cat.offsetWidth - 8) + 'px';
    cat.style.top = Math.min(Math.max(8, mouse.y - cat.offsetHeight / 2), innerHeight - cat.offsetHeight - 8) + 'px';
  }
  // Something moved: start waiting again, and scare the cat if it was asleep.
  function stir() {
    clearTimeout(nap);
    const cat = staying.get(stray);
    if (!cat) return;
    nap = setTimeout(doze, NAP_MS);
    if (!cat.matches('.asleep')) return;
    cat.classList.remove('asleep');
    const home = () => { cat.classList.remove('perched', 'scared'); cat.style.left = cat.style.top = ''; };
    if (calm.matches) return home();
    cat.classList.add('scared');
    const drop = innerHeight - cat.getBoundingClientRect().top + 80;
    cat.animate([{ translate: '0 0', scale: '1 0.8', easing: 'ease-out' }, { offset: 0.35, translate: '0 -72px', scale: '1 1.15', easing: 'ease-in' }, { translate: `0 ${drop}px`, scale: '1 1' }],
      { duration: 650, fill: 'forwards' });
    setTimeout(() => { if (cat.inert) return; cat.getAnimations().forEach(a => a.cancel()); home(); }, AWAY_MS);
  }
  function onPointer(e, f) {
    if (e.pointerType === 'touch') mouse = null;
    else {
      const r = f ? f.getBoundingClientRect() : { left: 0, top: 0 }, x = e.clientX + r.left, y = e.clientY + r.top, held = e.buttons > 0;
      // The browser reports the still mouse again when something appears under it.
      if (e.type === 'pointermove' && mouse && Math.hypot(x - mouse.x, y - mouse.y) < STIR_PX) { mouse.gone = false; mouse.held = held; return; }
      mouse = { x, y, held };
    }
    if (e.type === 'pointermove' || !petting(e)) stir();
  }
  const petting = e => staying.has(stray) && staying.get(stray).contains(e.target);
  function watch(win, f) {
    const on = (type, fn) => win.addEventListener(type, fn, { capture: true, passive: true });
    ['pointermove', 'pointerdown', 'pointerup', 'pointercancel'].forEach(type => on(type, e => onPointer(e, f)));
    (f ? ['wheel'] : ['wheel', 'scroll', 'resize']).forEach(type => on(type, stir));   // some demos scroll by themselves
    on('focusin', remember);
    on('keydown', e => { if (!petting(e) || e.key !== 'Enter' && e.key !== ' ') stir(); });
    win.document.documentElement.addEventListener('pointerleave', () => { if (mouse) mouse.gone = true; });
  }
  watch(window);

  function fire(egg, own) {
    found.add(egg);
    score();
    if (running && running.egg === egg) return;
    stop();
    const { undo, ms, line } = egg.run(own, egg);
    if (undo) running = { egg, undo, timer: ms ? setTimeout(stop, ms) : 0 };
    if (!egg.quiet) tell(egg, line);
  }
  // The one way out, for the end of the time, Escape, the note's button and a next egg. byUser also puts the note away.
  function stop(byUser) {
    const had = document.activeElement;
    if (running) {
      const { undo, timer } = running;
      running = null;
      clearTimeout(timer); undo();
    }
    noteStop.hidden = !staying.has(told);
    giveBack(had);
    if (byUser === true) hush();
  }

  function tell(egg, line) {
    told = egg;
    remember();
    noteText.textContent = `${found.size} of ${EGGS.length}: ${egg.name}${line ? '. ' + line : ''}`;
    noteStop.textContent = egg.stopLabel || egg.awayLabel || 'Stop';
    noteStop.hidden = !running && !staying.has(egg); noteCount.hidden = false;
    note.classList.add('on');
    clearTimeout(noteTimer);
    if (!egg.stopLabel) noteTimer = setTimeout(leave, NOTE_MS);   // the purple page keeps its way back in sight
  }
  const leave = () => { if (note.matches(':hover, :focus-within')) noteTimer = setTimeout(leave, NOTE_MS); else hush(); };
  function hush() {
    const had = document.activeElement;
    clearTimeout(noteTimer);
    note.classList.remove('on'); noteText.textContent = '';
    noteStop.hidden = noteCount.hidden = true;
    giveBack(had);
  }

  const hints = document.getElementById('eggs-hints');
  function score() {
    const n = found.size, all = n === EGGS.length;
    document.getElementById('eggs-count').textContent = (n ? '' : 'Some demos do more than they show. ') + `${n} of ${EGGS.length} found.` + (all ? ' You tried everything.' : '');
    document.getElementById('eggs-start').hidden = n > 0;
    hints.hidden = !n;
    hints.querySelector('summary').textContent = all ? 'What you found' : 'Hints for the rest';
    hints.querySelector('ul').replaceChildren(...EGGS.map(egg => {
      const li = document.createElement('li');
      li.textContent = found.has(egg) ? egg.name : egg.hint;
      li.classList.toggle('got', found.has(egg));
      return li;
    }));
  }

  noteStop.addEventListener('click', () => { putAway(told); stop(true); });
  noteCount.addEventListener('click', () => {
    hints.open = true;
    const jump = () => eggBox.scrollIntoView({ behavior: 'instant' });   // a smooth scroll would load every demo on the way
    jump(); setTimeout(jump, 400);
    eggBox.focus({ preventScroll: true });
    if (!running) hush();
  });
  off.addEventListener('click', () => off.close());
  const onEscape = e => { if (e.key === 'Escape' && !e.defaultPrevented) stop(true); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && !running) [...staying.keys()].forEach(putAway);   // not from inside a demo, which may use the key itself
    onEscape(e);
  });

  frames.forEach(f => f.addEventListener('load', () => {
    const d = f.contentDocument;
    if (!d || !d.querySelector('main')) return;
    f.contentWindow.addEventListener('keydown', onEscape);   // keys and pointer moves inside a demo stay in its frame
    watch(f.contentWindow, f);
    const own = f.closest('.sheet'), egg = EGGS.find(e => e.id === own.id);
    if (!egg) return;
    if (egg.wire) return egg.wire(d, () => fire(egg, own));
    let was = !!egg.hit(d);
    new MutationObserver(() => {
      const is = !!egg.hit(d);
      if (is && !was) setTimeout(fire, egg.delay || 0, egg, own);
      was = is;
    }).observe(d.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  }));

  const generic = EGGS.find(e => e.id === 'generic');
  document.querySelector('.title h1 em').addEventListener('click', () => {
    if (!getSelection().isCollapsed) return;         // someone is selecting the headline
    if (running && running.egg === generic) stop(true); else fire(generic);
  });
  q.addEventListener('input', () => {
    if (q.value.trim().toLowerCase() !== 'generic ui') return;
    q.value = ''; show();                            // no sheet matches these words, so bring them all back
    scrollTo({ top: 0, behavior: 'instant' });
    fire(generic);
  });

  score();
  eggBox.hidden = false;
}
