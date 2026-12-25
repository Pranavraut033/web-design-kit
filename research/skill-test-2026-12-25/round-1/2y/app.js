/* ---------- Sample data. Costs in euro, amounts per plate. ---------- */
const LAST = 18.9, MIN = 19, TOP = 30, START = 22.4;
const DISHES = {
  tartare: { name: 'Salmon tartare, cucumber', kg: 0.09, grams: '90 g', rest: [['Cucumber', '80 g', 0.18, 'leaf'], ['Capers and shallot', '20 g', 0.31, 'lilac'], ['Rye bread', '1 slice', 0.22, 'crust']] },
  soup: { name: 'Onion soup, Gruyère', kg: 0, rest: [['Gruyère', '40 g', 0.76, 'butter'], ['Beef stock', '300 ml', 0.42, 'crust'], ['Onions', '250 g', 0.30, 'lilac'], ['Bread', '1 slice', 0.18, 'cream'], ['Butter', '20 g', 0.18, 'leaf']] },
  lentils: { name: 'Salmon, lentils, mustard', kg: 0.18, grams: '180 g', rest: [['Puy lentils', '80 g', 0.37, 'leaf'], ['Mustard and herbs', '15 g', 0.22, 'butter'], ['Cream', '40 ml', 0.21, 'cream'], ['Butter', '20 g', 0.18, 'crust']] },
  pasta: { name: 'Tagliatelle, salmon, dill', kg: 0.11, grams: '110 g', rest: [['Cream', '80 ml', 0.42, 'cream'], ['Fresh tagliatelle', '120 g', 0.37, 'butter'], ['Dill and lemon', '10 g', 0.24, 'leaf']] },
  chicken: { name: 'Roast chicken, leeks', kg: 0, rest: [['Chicken', '1 quarter', 2.45, 'crust'], ['Leeks', '200 g', 0.58, 'leaf'], ['Stock and thyme', '80 ml', 0.31, 'lilac'], ['Potatoes', '200 g', 0.30, 'cream'], ['Butter', '30 g', 0.28, 'butter']] },
  tart: { name: 'Lemon tart', kg: 0, rest: [['Eggs', '2', 0.38, 'butter'], ['Butter', '40 g', 0.37, 'crust'], ['Lemons', '1', 0.27, 'leaf'], ['Cream', '35 ml', 0.18, 'cream'], ['Flour and sugar', '60 g', 0.16, 'lilac']] }
};
const cents = n => Math.round(n * 100 + 1e-6) / 100;
const eur = n => '€' + n.toFixed(2);
function parts(id, price) {
  const d = DISHES[id];
  return d.kg ? [['Salmon', d.grams, cents(d.kg * price), 'salmon'], ...d.rest] : d.rest;
}
const cost = (id, price) => cents(parts(id, price).reduce((s, p) => s + p[2], 0));

/* ---------- The fish. Drawn 1000 units long; only its middle stretches. ---------- */
const HEAD = 215, TAIL = 850;
const FISH = {
  outline: 'M4,142 C30,112 80,78 160,62 C260,40 360,26 470,30 C620,34 760,78 868,104 C900,98 950,60 996,26 C972,76 962,100 962,132 C962,164 974,192 1000,242 C950,208 900,172 866,160 C760,186 640,228 470,232 C330,236 200,214 120,190 C80,178 44,172 20,160 C28,156 36,154 46,152 C30,150 14,148 4,142 Z',
  back: 'M4,142 C30,112 80,78 160,62 C260,40 360,26 470,30 C620,34 760,78 868,104 C900,98 950,60 996,26 C972,76 962,100 962,132 C930,130 900,126 868,122 C740,108 620,88 470,84 C340,81 250,88 196,100 C130,112 66,118 4,142 Z',
  gill: 'M200,74 C246,112 250,172 208,206',
  gill2: 'M178,96 C208,122 212,164 186,192',
  mouth: 'M46,152 C62,155 76,160 88,168',
  fins: 'M424,34 C438,4 482,-10 524,-6 C526,10 544,26 572,38 Z M768,82 C778,60 798,54 814,58 C808,72 812,84 822,94 Z M516,230 C538,250 570,262 600,260 C596,244 592,232 580,220 Z M734,190 C750,216 780,234 810,232 C802,212 806,190 814,172 Z',
  pec: 'M232,178 C272,172 318,188 348,216 C306,224 262,212 230,194 Z',
  rays: 'M892,112 C920,102 950,78 974,54 M896,122 C922,116 944,106 960,92 M896,146 C922,154 946,170 966,190 M890,156 C920,168 950,192 978,218',
  lines: 'M330,206 C420,214 520,212 640,196'
};
const DOTS = [[236, 66, 5], [276, 54, 4], [300, 74, 6], [344, 50, 5], [372, 68, 4], [410, 56, 6], [452, 44, 4], [470, 66, 5], [516, 52, 6], [560, 70, 4], [590, 56, 5], [636, 74, 5], [676, 84, 4], [716, 88, 5], [764, 100, 4], [806, 106, 4]];
const lengthMap = L => x => x <= HEAD ? x : x >= TAIL ? x + L - 1000 : HEAD + (x - HEAD) * (L - 1000 + TAIL - HEAD) / (TAIL - HEAD);
const bend = (d, m) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => m(+x).toFixed(1) + ',' + y);
function smallFish(price, unit) {           // the five fish on the flag slip, same ruler for all
  const L = price * unit;
  return '<path d="' + bend(FISH.outline, x => x * L / 1000) + '"/>';
}

/* ---------- The plate: one wedge per ingredient, sized by cost. ---------- */
function wedges(id, price) {
  const list = parts(id, price), total = list.reduce((s, p) => s + p[2], 0), R = 152, r = 102;
  let a = -Math.PI / 2;
  return list.map(p => {
    const b = a + p[2] / total * Math.PI * 2, mid = (a + b) / 2, gap = 0.016;
    const pt = (rad, t) => (rad * Math.cos(t)).toFixed(1) + ' ' + (rad * Math.sin(t)).toFixed(1);
    const big = b - a > Math.PI ? 1 : 0, s = a + gap, e = b - gap, push = p[3] === 'salmon' ? 10 : 0;
    a = b;
    return `<path class="w-${p[3]}" transform="translate(${(Math.cos(mid) * push).toFixed(1)} ${(Math.sin(mid) * push).toFixed(1)})" d="M${pt(R, s)}A${R} ${R} 0 ${big} 1 ${pt(R, e)}L${pt(r, e)}A${r} ${r} 0 ${big} 0 ${pt(r, s)}Z"/>`;
  }).join('');
}
const legend = (id, price) => parts(id, price).map(p =>
  `<li><i class="w-${p[3]}"></i><span>${p[0]}</span><small>${p[1]}</small><b>${eur(p[2])}</b></li>`).join('');

if (typeof document !== 'undefined') start();

function start() {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const board = $('#board'), svg = $('#fish'), input = $('#price');
  let price = START, dish = 'lentils';

  /* --- everything on the page that follows the salmon price --- */
  function publish(p) {
    const up = cents(p - LAST), pct = (up / LAST * 100).toFixed(1) + '%';
    const set = (k, v) => $$(`[data-bind="${k}"]`).forEach(e => { if (e.textContent !== v) e.textContent = v; });
    set('price', eur(p)); set('plain', p.toFixed(2)); set('pct', pct); set('up', '+' + eur(up));
    set('line', (cents(p * 4.2)).toFixed(2)); set('sum', (cents(p * 4.2) + 153.1).toFixed(2));
    set('flag', 'Salmon fillet is up ' + pct);
    for (const id in DISHES) {
      const now = cost(id, p), diff = cents(now - cost(id, LAST));
      set('cost-' + id, eur(now));
      set('diff-' + id, diff > 0 ? '+' + eur(diff) : 'no change');
    }
    $('#nowfish').innerHTML = smallFish(p, 56);
    plate(p);
  }
  function plate(p) {
    $('#wedges').innerHTML = wedges(dish, p);
    $('#legend').innerHTML = legend(dish, p);
    $('#platecost').textContent = eur(cost(dish, p));
    $('#platename').textContent = DISHES[dish].name;
  }

  /* --- drawing and pulling the fish --- */
  let pos = START, target = START, vel = 0, drag = null, raf = 0, last = 0, k = 400, damp = 18, shown = -1, W = 0, S = 1;
  function measure() {
    W = board.clientWidth; S = parseFloat(getComputedStyle(board).getPropertyValue('--s'));
    svg.setAttribute('viewBox', `0 -14 ${W / S} 280`);
    draw();
  }
  function draw() {
    const m = lengthMap(pos / TOP * W / S), old = LAST / TOP * W / S;
    $$('[data-p]', svg).forEach(e => e.setAttribute('d', bend(FISH[e.dataset.p], m)));
    $('#clip path').setAttribute('d', bend(FISH.outline, m));
    $('#growth').setAttribute('x', old);
    $$('#dots circle').forEach((c, i) => c.setAttribute('cx', m(DOTS[i][0]).toFixed(1)));
    board.style.setProperty('--tail', pos / TOP * W + 'px');
    board.style.setProperty('--mid', m(600) * S + 'px');
    const p = Math.round(Math.max(MIN, Math.min(TOP, pos)) * 10) / 10;
    if (p !== shown) { shown = p; publish(p); }
  }
  function tick(now) {
    let dt = Math.min((now - last) / 1000, 0.1); last = now;
    while (dt > 0) { const h = Math.min(dt, 0.004); dt -= h; vel += (k * (target - pos) - damp * vel) * h; pos += vel * h; }
    if (Math.abs(target - pos) < 0.004 && Math.abs(vel) < 0.02) { pos = target; vel = 0; raf = 0; }
    else raf = requestAnimationFrame(tick);
    draw();
  }
  function settle(to, stiff, d) {
    target = to; k = stiff; damp = d;
    if (calm.matches) { pos = to; vel = 0; draw(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function halt() { cancelAnimationFrame(raf); raf = 0; vel = 0; }
  function say() {
    input.value = price;
    input.setAttribute('aria-valuetext', eur(price) + ' a kilo, last invoice ' + eur(LAST));
  }
  // Past either end the tail still gives a little, then springs back.
  const give = () => Math.min(40, W * 0.05);
  const band = o => (1 - 1 / (o * 0.55 / give() + 1)) * give();
  function pull(x) {
    const want = (x - drag.offset) / W * TOP;
    price = Math.round(Math.max(MIN, Math.min(TOP, want)) * 10) / 10;
    const over = (want - Math.max(MIN, Math.min(TOP, want))) / TOP * W;
    pos = over ? price + (calm.matches ? 0 : Math.sign(over) * band(Math.abs(over)) / W * TOP) : want;
    draw(); say();
  }
  board.addEventListener('pointerdown', e => {
    if (e.button !== 0 || drag || !e.target.closest('[data-grab]')) return;
    board.setPointerCapture(e.pointerId); halt();
    drag = { id: e.pointerId, offset: e.clientX - pos / TOP * W };
    board.classList.add('held');
  });
  board.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) { board.classList.add('used'); pull(e.clientX); } });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null; board.classList.remove('held'); settle(price, 400, 18); announce();
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => board.addEventListener(t, drop));
  input.addEventListener('input', () => { price = +input.value; board.classList.add('used'); settle(price, 400, 30); say(); });
  input.addEventListener('change', announce);
  function announce() {
    $('#said').textContent = `Salmon ${eur(price)} a kilo. ` + ['lentils', 'pasta', 'tartare'].map(i => DISHES[i].name + ' ' + eur(cost(i, price))).join('. ');
  }
  addEventListener('resize', measure);
  measure(); say();
  if (!calm.matches && scrollY < 80) {        // once, on arrival: last price, then today's
    pos = LAST; draw();
    setTimeout(() => { if (!drag && !raf && price === START) settle(START, 90, 11); }, 450);
  }

  /* --- the invoice follows the step being read --- */
  const stage = $('#stage'), steps = $$('.step');
  function follow() {
    const line = innerHeight * (innerWidth < 900 ? 0.82 : 0.62);
    let n = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) n = i; });
    if (stage.dataset.step === String(n + 1)) return;
    stage.dataset.step = n + 1;
    steps.forEach((s, i) => s.classList.toggle('on', i === n));
  }
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', follow); follow();

  /* --- the morning menu --- */
  const rows = $$('.dish');
  rows.forEach(r => r.addEventListener('click', () => {
    dish = r.dataset.dish;
    rows.forEach(o => o.setAttribute('aria-pressed', o === r));
    plate(shown);
  }));

  /* --- trial form --- */
  $$('a[href="#trial"]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#email').focus({ preventScroll: true }), calm.matches ? 0 : 500)));
  const form = $('#trialform'), email = $('#email'), err = $('#emailerr'), out = $('#sent');
  const check = () => {
    const v = email.value.trim();
    const msg = !v ? 'Enter your email address to start the trial.' : /^\S+@\S+\.\S+$/.test(v) ? '' : 'That email address looks incomplete. It needs a name, an @ and a domain, like name@restaurant.eu.';
    err.textContent = msg; err.hidden = !msg; email.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  email.addEventListener('blur', () => { if (email.value) check(); });
  email.addEventListener('input', () => { if (!err.hidden) check(); });
  form.addEventListener('submit', e => {
    e.preventDefault(); out.textContent = '';
    if (!check()) { email.focus(); return; }
    out.textContent = 'Sign-up is not open yet. Your address was not sent or saved.';
  });
}
