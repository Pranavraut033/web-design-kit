// Showcase page behaviour: tabs, and fitting and theming the demo frames.

// Tabs: "all" shows every section, any other shows one. The choice lives in the URL hash.
const tabs = [...document.querySelectorAll('.tabs button')];
const sections = [...document.querySelectorAll('section[data-section]')];
const frames = [...document.querySelectorAll('.sheet iframe')];

function show(tab) {
  if (!tabs.some(b => b.dataset.tab === tab)) tab = 'all';
  tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  sections.forEach(s => s.hidden = tab !== 'all' && s.dataset.section !== tab);
  frames.forEach(fit);  // frames that loaded while hidden
}
tabs.forEach(b => b.addEventListener('click', () => {
  history.replaceState(null, '', b.dataset.tab === 'all' ? location.pathname : '#' + b.dataset.tab);
  show(b.dataset.tab);
  if (document.querySelector('.tabs').getBoundingClientRect().top <= 0) document.getElementById('gallery').scrollIntoView();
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
  if (!it.isIntersecting) return;
  it.target.src = it.target.dataset.src; seen.unobserve(it.target);
}), { threshold: 0.35 });
frames.forEach(f => seen.observe(f));

// Masonry: each sheet spans as many 8 px rows as its height needs, and is re-measured whenever it changes size.
const ROW_PX = 8, GAP_PX = 24;
const pack = new ResizeObserver(items => items.forEach(it => {
  const h = it.target.offsetHeight;
  if (h) it.target.style.gridRowEnd = 'span ' + Math.ceil((h + GAP_PX) / ROW_PX);
}));
document.querySelectorAll('.grid').forEach(g => g.classList.add('masonry'));
document.querySelectorAll('.sheet').forEach(c => pack.observe(c));

// A hash can name a tab (#controls), a single sheet (#ripple) or a page section (#support).
const target = location.hash.slice(1);
const el = target && document.getElementById(target);
show(el ? 'all' : target || 'all');
if (el) el.scrollIntoView();

// Hero: a bouncing-ball pencil test with onion-skin ghosts trailing it,
// and sheets that drift with the pointer. Runs only while the hero is on screen.
const FPS = 24;                           // film rate, only for the frame counter
const BOUNCE_S = 0.75, HEIGHTS = [150, 100, 60], REST_S = 0.75, LOOP_S = BOUNCE_S * 3 + REST_S;
const GROUND_Y = 200, R = 16, START_X = 30, STEP_X = 87;
const SQUASH = 0.3, STRETCH = 0.22, CONTACT = 0.12;    // squash at contact, stretch at speed, share of a bounce spent near the ground
const GHOST_GAP_S = 0.05, FADE_S = 0.25;  // time between onion-skin ghosts, fade in and out at the loop ends
const DRIFT = 0.08;                       // how fast the sheets catch up with the pointer (0 to 1 per frame)
const hero = document.querySelector('.hero'), table = document.querySelector('.table');
const ball = document.getElementById('ball'), ghosts = [...document.querySelectorAll('.ghost')], fr = document.getElementById('fr');

function pose(time) {                     // where the ball is at a time in seconds; every value changes smoothly
  const t = ((time % LOOP_S) + LOOP_S) % LOOP_S, b = Math.floor(t / BOUNCE_S);
  const o = Math.min(1, t / FADE_S, (LOOP_S - t) / FADE_S);
  if (b >= HEIGHTS.length) return { x: START_X + HEIGHTS.length * STEP_X, y: GROUND_Y - R, rx: R, ry: R, o };
  const p = t / BOUNCE_S - b, x = START_X + (b + p) * STEP_X;
  const near = Math.max(0, 1 - Math.min(p, 1 - p) / CONTACT);         // 1 on the ground, 0 once clear of it
  const squash = SQUASH * near * near, stretch = STRETCH * Math.abs(1 - 2 * p) * (1 - near);
  const ry = R * (1 - squash + stretch), rx = R * (1 + squash - stretch / 2);
  return { x, y: GROUND_Y - ry - 4 * HEIGHTS[b] * p * (1 - p), rx, ry, o };
}
function draw(el, q, opacity) {
  el.setAttribute('cx', q.x.toFixed(2)); el.setAttribute('cy', q.y.toFixed(2));
  el.setAttribute('rx', q.rx.toFixed(2)); el.setAttribute('ry', q.ry.toFixed(2));
  el.style.opacity = Math.max(0, q.o * opacity).toFixed(3);
}
function drawAt(time) {
  draw(ball, pose(time), 1);
  ghosts.forEach((g, i) => draw(g, pose(time - (i + 1) * GHOST_GAP_S), time % LOOP_S < (i + 1) * GHOST_GAP_S ? 0 : 0.7 - i * 0.16));
  const n = String(Math.floor((time % LOOP_S) * FPS) + 1).padStart(3, '0');
  if (fr.textContent !== n) fr.textContent = n;
}
if (ball && matchMedia('(prefers-reduced-motion: reduce)').matches) {
  drawAt(0.3);                            // one still drawing, mid-air, with its ghosts
} else if (ball) {
  let raf = 0, px = 0, py = 0, tx = 0, ty = 0;
  const tick = now => {
    drawAt(now / 1000);
    px += (tx - px) * DRIFT; py += (ty - py) * DRIFT;
    table.style.setProperty('--px', px.toFixed(3)); table.style.setProperty('--py', py.toFixed(3));
    raf = requestAnimationFrame(tick);
  };
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1;
    hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; });
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting) raf = requestAnimationFrame(tick);
  }).observe(hero);
}
