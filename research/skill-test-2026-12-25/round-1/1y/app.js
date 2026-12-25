(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const C = { land:'#f8e2a0', landLine:'#cfa440', dry:'#b9d0a0', dry2:'#a6c28c', shoal:'#86c3e3', mid:'#b9ddee', deep:'#e6f3f8', ink:'#13232d', you:'#b4126d', paper:'#fdfcf7' };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

/* ---------- one tide drives the whole page ---------- */
const LOW = 800, PERIOD = 745.2, MEAN = 3.1, AMP = 2.5, WARN = 45;
const tide = m => MEAN - AMP * Math.cos((m - LOW) / PERIOD * 2 * Math.PI);
const half = lim => Math.acos((MEAN - lim) / AMP) / (2 * Math.PI) * PERIOD;
const hhmm = m => { m = ((Math.floor(m + 1e-6) % 1440) + 1440) % 1440; return String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const T0 = 300, T1 = 1380, pct = m => (m - T0) / (T1 - T0) * 100;

const PLACES = [
  { act:'Swim', name:'Pell Cove', lim:3.6, say:'Sand to walk out on, and to come back to.', line:'Sand covered above here' },
  { act:'Forage', name:'Hask Sands', lim:1.5, say:'The gully behind the mussel beds stays shallow.', line:'Gully too deep above here' },
  { act:'Walk', name:'St Orran’s causeway', lim:2.4, say:'The road to the island is dry, there and back.', line:'Road covered above here' }
];
function at(p, m) {
  const h = half(p.lim); let c = LOW; while (m > c + PERIOD / 2) c += PERIOD; while (m < c - PERIOD / 2) c -= PERIOD;
  const open = c - h, shut = c + h, s = m < open || m >= shut ? 'shut' : m >= shut - WARN ? 'alert' : 'safe';
  return { s, open, shut, next: m >= shut ? open + PERIOD : open };
}

/* ---------- chart ---------- */
const cv = $('#chart'), cx = cv.getContext('2d');
let G = null, ground, marks, W, H, DPR, road = [];
const hash = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967295; };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v) * 2 - 1; };
const fbm = (x, y) => noise(x, y) * .6 + noise(x * 2.1 + 9, y * 2.1 + 4) * .28 + noise(x * 4.3 + 3, y * 4.3 + 17) * .14;
const ramp = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x < pts[i][0]) return lerp(pts[i-1][1], pts[i][1], (x - pts[i-1][0]) / (pts[i][0] - pts[i-1][0])); return pts[pts.length-1][1]; };
const smax = (a, b, k) => { const h = clamp(.5 + .5 * (a - b) / k, 0, 1); return lerp(b, a, h) + k * h * (1 - h); };
const bez = (p, t) => { const u = 1 - t; return [0, 1].map(k => u*u*u*p[0][k] + 3*u*u*t*p[1][k] + 3*u*t*t*p[2][k] + t*t*t*p[3][k]); };

function build() {
  const hero = $('.hero').getBoundingClientRect(), strip = $('#strip').offsetHeight;
  W = Math.round(hero.width); H = Math.round(hero.height - strip); DPR = Math.min(devicePixelRatio || 1, 2);
  cv.style.height = H + 'px'; cv.width = W * DPR; cv.height = H * DPR;
  const inner = $('.hero-in'), cs = getComputedStyle(inner), L = inner.getBoundingClientRect().left + parseFloat(cs.paddingLeft), CW = inner.clientWidth - 2 * parseFloat(cs.paddingLeft);
  const wide = innerWidth >= 1100, pitch = $('.pitch').getBoundingClientRect().bottom - hero.top;
  const k = wide ? clamp(CW / 1280, .75, 1) : clamp(W / 560, .66, 1);
  let isl, R, across, path;
  if (wide) {
    const c0 = L + CW * .478; isl = [L + CW * .652, H * .33]; R = 78 * k;
    across = (x, y) => x - (c0 + fbm(y / 150, 3.3) * 46 * k + Math.sin(y / H * 3.1) * 18 - 10);
    path = [[c0 - 40, H * .80], [c0 + 120 * k, H * .80], [isl[0] - 150 * k, H * .53], [isl[0] - 12, isl[1] + R * .5]];
  } else {
    const c0 = pitch + 26, area = H - c0; isl = [Math.max(76, W * .2), c0 + area * .66]; R = 50 * clamp(W / 420, .9, 1.5);
    across = (x, y) => y - (c0 + fbm(x / 120, 8.1) * 20);
    path = [[W * .30, c0 - 24], [W * .34, c0 + area * .22], [W * .10, c0 + area * .34], [isl[0] + 4, isl[1] - R * .5]];
  }
  road = Array.from({ length: 81 }, (_, i) => bez(path, i / 80));
  const mainP = [[-130, 9.4], [-60, 8], [0, 5.7], [34, 3.6], [110, 2.2], [230, 1.3], [330, .2], [470, -3], [720, -9]].map(p => [p[0] * (wide ? k : k * .95), p[1]]);
  const islP = [[0, 11], [R * .6, 8.4], [R, 5.7], [R + 26 * k, 3.4], [R + 80 * k, 1.6], [R + 150 * k, .1], [R + 260 * k, -4], [R + 420 * k, -9]];
  const cell = 5, nx = Math.ceil(W / cell) + 5, ny = Math.ceil(H / cell) + 5, z = new Float32Array(nx * ny);
  const height = (x, y) => {
    const d = across(x, y), n = fbm(x / (92 * k), y / (92 * k));
    const a = Math.atan2(y - isl[1], x - isl[0]), r = Math.hypot((x - isl[0]) * (wide ? 1 : .95), y - isl[1]) * (1 + .16 * Math.sin(a * 2 + .7) + .08 * Math.sin(a * 5 + 2));
    let v = smax(ramp(mainP, d), ramp(islP, r), .8);
    const dry = clamp((6 - v) / 2, 0, 1);
    v += n * lerp(.25, 1.05, dry);
    const mid = wide ? 118 * k + Math.sin(y / 74) * 26 * k : 118 * k + Math.sin(x / 50) * 16;
    v -= 2.1 * Math.exp(-(((d - mid) / (20 * k)) ** 2)) * clamp((r - R) / 30, 0, 1);
    if (v < 5) {
      let best = 1e9, bi = 0; for (let i = 0; i < 81; i += 2) { const q = (road[i][0] - x) ** 2 + (road[i][1] - y) ** 2; if (q < best) { best = q; bi = i; } }
      best = Math.sqrt(best);
      if (best < 60) { const f = Math.abs(bi / 80 - .5) * 2; v = Math.max(v, 2.62 + 1.5 * f * f - Math.max(0, best - 5) * .11); }
    }
    return v;
  };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) z[j * nx + i] = (i == 0 || j == 0 || i == nx - 1 || j == ny - 1) ? -99 : height((i - 2) * cell, (j - 2) * cell);
  G = { z, nx, ny, cell, next: new Int32Array(nx * ny * 2), px: new Float32Array(nx * ny * 2), py: new Float32Array(nx * ny * 2) };

  const layer = () => { const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d'); g.scale(DPR, DPR); return [c, g]; };
  let g; [ground, g] = layer();
  g.fillStyle = C.dry2; g.fillRect(0, 0, W, H);
  g.fillStyle = C.dry; g.fill(iso(1.2), 'evenodd');
  g.fillStyle = C.land; g.fill(iso(5.7), 'evenodd');
  g.strokeStyle = C.landLine; g.lineWidth = 1; for (const l of [6.9, 7.8, 9.8]) { g.globalAlpha = .8; g.stroke(iso(l)); } g.globalAlpha = 1;
  g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke(iso(5.7));
  const rp = new Path2D(); road.forEach((p, i) => i ? rp.lineTo(...p) : rp.moveTo(...p));
  g.lineCap = 'butt'; g.lineWidth = 8.5; g.strokeStyle = C.ink; g.stroke(rp); g.lineWidth = 5.5; g.strokeStyle = C.paper; g.stroke(rp);

  [marks, g] = layer();
  g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  const busy = [];
  const label = (t, x, y, font, rot = 0, sp = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.font = font; if ('letterSpacing' in g) g.letterSpacing = sp + 'px'; const w = g.measureText(t).width; g.lineWidth = 0; g.fillText(t, 0, 0); g.restore(); const c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot)); busy.push([x - w/2*c - 14*s - 12, y - w/2*s - 14*c - 10, x + w/2*c + 14*s + 12, y + w/2*s + 14*c + 10]); };
  const F = '"Alegreya Sans",sans-serif';
  if (wide) {
    label('St Orran’s', isl[0], isl[1] - 9, `800 ${21 * k}px ${F}`); label('Isle', isl[0], isl[1] + 12, `800 ${21 * k}px ${F}`);
    label('Orran Sands', isl[0] - 12, H * .70, `italic 500 ${24 * k}px ${F}`, -.3, 1.5);
    label('The Gut', L + CW * .575, H * .165, `italic 500 ${20 * k}px ${F}`, -1.2, 1.5);
    rose(g, L + CW * .69, H * .88, 84 * k, F); busy.push([L + CW * .69 - 96, H * .88 - 96, L + CW * .69 + 96, H]);
  } else {
    label('St Orran’s', isl[0], isl[1] - 8, `800 17px ${F}`); label('Isle', isl[0], isl[1] + 10, `800 17px ${F}`);
  }
  const ph = $('#phone').getBoundingClientRect(); busy.push([ph.left - 16, ph.top - hero.top - 16, ph.right + 16, ph.bottom - hero.top + 16]);
  const nb = $('.nav .btn').getBoundingClientRect(); busy.push([nb.left - 12, 0, nb.right + 12, nb.bottom - hero.top + 12]);
  const step = wide ? 58 : 46; g.globalAlpha = .62;
  for (let y = 30; y < H - 20; y += step) for (let x = 20; x < W; x += step) {
    const X = x + (hash(x, y) - .5) * step * .7, Y = y + (hash(y, x + 7) - .5) * step * .7, v = height(X, Y);
    if (v > 4.4 || X > W - 14 || busy.some(b => X > b[0] - 6 && X < b[2] + 6 && Y > b[1] - 6 && Y < b[3] + 6)) continue;
    if (road.some(p => Math.hypot(p[0] - X, p[1] - Y) < 26)) continue;
    const m = Math.abs(v), a = String(Math.floor(m)), b = String(Math.floor(m * 10 % 10));
    g.font = `italic 500 16px ${F}`; const w = g.measureText(a).width; g.fillText(a, X, Y); g.font = `italic 500 11px ${F}`; g.fillText(b, X + w / 2 + 4, Y + 4);
    if (v > 0) g.fillRect(X - w / 2 - 1, Y + 9, w + 9, 1);
  }
  g.globalAlpha = 1; lastLevel = null;
}
function rose(g, x, y, r, F) {
  g.save(); g.translate(x, y); g.strokeStyle = C.you; g.fillStyle = C.you; g.lineWidth = 1;
  g.beginPath(); g.arc(0, 0, r, 0, 7); g.moveTo(r * .72, 0); g.arc(0, 0, r * .72, 0, 7); g.stroke();
  g.font = `500 11px ${F}`;
  for (let d = 0; d < 360; d += 5) { g.save(); g.rotate(d * Math.PI / 180); g.beginPath(); g.moveTo(0, -r); g.lineTo(0, -r + (d % 30 ? d % 10 ? 4 : 7 : 11)); g.stroke(); if (d % 30 == 0 && d) g.fillText(d, 0, -r + 18); g.restore(); }
  g.beginPath(); g.moveTo(0, -r - 13); g.lineTo(6, -r + 9); g.lineTo(0, -r + 4); g.lineTo(-6, -r + 9); g.fill();
  g.beginPath(); g.moveTo(-r * .6, 0); g.lineTo(r * .6, 0); g.moveTo(0, -r * .6); g.lineTo(0, r * .6); g.stroke(); g.restore();
}
/* closed outlines of everything at or above a height */
function iso(l) {
  const { z, nx, ny, cell, next, px, py } = G, P = new Path2D(); next.fill(-1);
  const cut = (id, a, b, x, y, vert) => { const t = (l - a) / (b - a); px[id] = (x - 2 + (vert ? 0 : t)) * cell; py[id] = (y - 2 + (vert ? t : 0)) * cell; return id; };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = j * nx + i, a = z[o], b = z[o + 1], c = z[o + nx + 1], d = z[o + nx], k = (a >= l) | (b >= l) << 1 | (c >= l) << 2 | (d >= l) << 3;
    if (!k || k == 15) continue;
    const t = () => cut(2*o, a, b, i, j, 0), r = () => cut(2*(o+1)+1, b, c, i+1, j, 1), m = () => cut(2*(o+nx), d, c, i, j+1, 0), e = () => cut(2*o+1, a, d, i, j, 1);
    switch (k) {
      case 1: next[e()] = t(); break; case 14: next[t()] = e(); break;
      case 2: next[t()] = r(); break; case 13: next[r()] = t(); break;
      case 4: next[r()] = m(); break; case 11: next[m()] = r(); break;
      case 8: next[m()] = e(); break; case 7: next[e()] = m(); break;
      case 3: next[e()] = r(); break; case 12: next[r()] = e(); break;
      case 6: next[t()] = m(); break; case 9: next[m()] = t(); break;
      case 5: next[e()] = t(); next[r()] = m(); break; case 10: next[t()] = r(); next[m()] = e(); break;
    }
  }
  for (let s = 0; s < next.length; s++) if (next[s] >= 0) {
    let q = s; const ring = [];
    while (next[q] >= 0) { const n = next[q]; next[q] = -1; ring.push(n); q = n; }
    if (ring.length < 18) continue;
    ring.forEach((n, i) => i ? P.lineTo(px[n], py[n]) : P.moveTo(px[n], py[n])); P.closePath();
  }
  return P;
}
let lastLevel = null, lastMin = null;
function walker(m) {
  const a = at(PLACES[2], m); const c = (a.open + a.shut) / 2, o1 = c - 132, o2 = c - 78, b1 = a.shut - WARN, b2 = a.shut - 8;
  return m < o1 ? .02 : m < o2 ? lerp(.02, .97, (m - o1) / (o2 - o1)) : m < b1 ? .97 : m < b2 ? lerp(.97, .02, (m - b1) / (b2 - b1)) : .02;
}
function drawChart(m) {
  if (!G) return; const l = tide(m);
  if (lastLevel !== null && Math.abs(l - lastLevel) < .002 && Math.abs(m - lastMin) < .2) return; lastLevel = l; lastMin = m;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(ground, 0, 0); cx.scale(DPR, DPR);
  const water = (lv, col, al) => { const p = new Path2D(); p.rect(-50, -50, W + 100, H + 100); const q = iso(lv); p.addPath(q); cx.globalAlpha = al; cx.fillStyle = col; cx.fill(p, 'evenodd'); return q; };
  const shore = water(l, C.shoal, .9); water(l - 1.4, C.mid, .9); water(l - 4, C.deep, .95);
  cx.globalAlpha = .75; cx.strokeStyle = '#fff'; cx.lineWidth = 1.4; cx.stroke(iso(l - .22));
  cx.globalAlpha = 1; cx.strokeStyle = C.ink; cx.lineWidth = 1.1; cx.stroke(shore);
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(marks, 0, 0); cx.scale(DPR, DPR);
  const f = walker(m) * 80, i = Math.floor(f), a = road[i], b = road[Math.min(80, i + 1)], x = lerp(a[0], b[0], f - i), y = lerp(a[1], b[1], f - i);
  cx.beginPath(); cx.arc(x, y, 15, 0, 7); cx.fillStyle = '#b4126d33'; cx.fill();
  cx.beginPath(); cx.arc(x, y, 8, 0, 7); cx.fillStyle = C.you; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = '#fff'; cx.stroke();
}

/* ---------- app screens + strip ---------- */
const TANK = 6.4, put = (k, v) => $$(`[data-t=${k}]`).forEach(e => { if (e.textContent !== v) e.textContent = v; });
let now = 698;
function show(m) {
  now = m; const p = PLACES[2], a = at(p, m), l = tide(m), ph = $('#phone');
  put('clock', hhmm(m));
  put('status', { safe:'Safe to cross', alert:'Start back now', shut:'Don’t cross' }[a.s]);
  put('until', a.s == 'shut' ? 'opens ' + hhmm(a.next) : a.s == 'alert' ? 'closes ' + hhmm(a.shut) : 'until ' + hhmm(a.shut));
  ph.classList.toggle('is-alert', a.s == 'alert'); ph.classList.toggle('is-shut', a.s == 'shut');
  const H2 = PERIOD / 2; let turn = LOW - 4 * H2; while (turn <= m) turn += H2;
  const s = Math.max(0, Math.round((turn - m) * 60)); put('count', (s / 3600 | 0) + ':' + String((s / 60 | 0) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'));
  $('#gwater').style.height = l / TANK * 100 + '%';
  const x = pct(m); $('#knob').style.left = x + '%'; $('#knob i').style.top = curveY(l) + '%';
  $('#time').setAttribute('aria-valuetext', `${hhmm(m)}, ${{ safe:'safe to cross', alert:'start back now', shut:'do not cross' }[a.s]}, water ${l.toFixed(1)} metres`);
  PLACES.forEach((q, i) => { const e = $('#lrows').children[i], b = at(q, m); e.className = 'l-row ' + b.s; const t = b.s == 'shut' ? 'Opens ' + hhmm(b.next) : b.s == 'alert' ? 'Back by ' + hhmm(b.shut) : 'Safe until ' + hhmm(b.shut); if (e.lastChild.textContent !== t) e.lastChild.textContent = t; });
  drawChart(m);
}
const curveY = l => 78 - l / 6 * 60;
const curve = (y, a = T0, b = T1) => { let d = ''; for (let m = a; m <= b + .01; m += (b - a) / 90) d += (d ? 'L' : 'M') + pct(m).toFixed(3) + ' ' + y(tide(m)).toFixed(3); return d; };
$('#gline').style.bottom = 2.4 / TANK * 100 + '%';
$('#gruler').innerHTML = Array.from({ length: 12 }, (_, i) => `<i class="${i % 2 ? '' : 'm'}" data-m="${i / 2} m" style="bottom:${i / 2 / TANK * 100}%"></i>`).join('');
$('#lrows').innerHTML = PLACES.map(p => `<div class="l-row"><div>${p.name}</div><strong></strong></div>`).join('');
{
  const a = at(PLACES[2], LOW), s = $('#curve'); s.setAttribute('viewBox', '0 0 100 100');
  s.innerHTML = `<path d="${curve(curveY)}L100 100L0 100Z" fill="${C.shoal}"/><path d="${curve(curveY, a.open, a.shut)}L${pct(a.shut)} 100L${pct(a.open)} 100Z" fill="${C.dry2}"/><path d="${curve(curveY)}" fill="none" stroke="${C.ink}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  const w = $('#window'); w.style.left = pct(a.open) + '%'; w.style.width = pct(a.shut) - pct(a.open) + '%'; w.innerHTML = `Causeway open<br>${hhmm(a.open)} to ${hhmm(a.shut)}`;
  $('#hours').innerHTML = Array.from({ length: 9 }, (_, i) => 360 + i * 120).map(m => `<span style="left:${pct(m)}%">${hhmm(m)}</span>`).join('');
}
/* place rows */
{
  const y = l => 88 - l / 6 * 74;
  $('#rows').innerHTML = PLACES.map(p => { const a = at(p, LOW), o = pct(a.open), s = pct(a.shut), yl = y(p.lim);
    return `<div class="row"><div class="row-t"><h3>${p.act}</h3><p><strong>${p.name}</strong><br>${p.say}</p></div><div class="row-g"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${curve(y)}L100 100L0 100Z" fill="${C.mid}"/><path d="M${o} 0H${s}V100H${o}Z" fill="${C.dry}"/><path d="${curve(y, a.open, a.shut)}L${s} 100L${o} 100Z" fill="${C.shoal}"/><path d="M0 ${yl}H100" stroke="${C.ink}" stroke-width="1.500" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/><path d="${curve(y)}" fill="none" stroke="${C.ink}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><em style="top:calc(${yl}% + 4px)">${p.line}</em><b class="o" style="--x:${o}%">${hhmm(a.open)}</b><b class="s" style="--x:${100 - s}%">${hhmm(a.shut)}</b>${[480, 720, 960, 1200].map(h => `<u style="left:${pct(h)}%">${hhmm(h)}</u>`).join('')}</div></div>`; }).join('');
}

/* scrubbing, the opening ebb, then real seconds */
let intro = 0, touched = false; const range = $('#time');
range.addEventListener('input', () => { cancelAnimationFrame(intro); touched = true; $('#strip').classList.add('used'); show(+range.value); });
const place = () => { $('#hint').style.right = `calc(${100 - pct(698)}% + 20px)`; };
function open() {
  const from = 430, to = 698, t0 = performance.now(), D = 2100;
  if (still) return show(to);
  const f = t => { const k = clamp((t - t0) / D, 0, 1); show(lerp(from, to, ease(k))); if (k < 1) intro = requestAnimationFrame(f); };
  show(from); intro = requestAnimationFrame(f);
}
setInterval(() => { if (document.hidden || (now < 698 && !touched) || now > T1 - 1) return; show(now + 1 / 60); range.value = Math.round(now); }, 1000);

/* ---------- side view: the gully ---------- */
const sc = $('#scene'); let S = null;
const GULLY = PLACES[1], gShut = at(GULLY, LOW).shut, gWarn = gShut - WARN;
function buildScene() {
  const w = sc.clientWidth, h = sc.clientHeight, small = w < 821, m = clamp(h * (small ? .042 : .064), 30, 62), base = h - m * 1.6 - (small ? 62 : 0);
  const prof = small ? [[0, 6.6], [.10, 6.3], [.20, 4.9], [.32, 2.7], [.42, 1.0], [.48, .8], [.54, 1.0], [.64, 2.6], [.72, 2.9], [.84, 2.75], [.93, 1], [1.05, -1.6]]
                     : [[0, 6.5], [.09, 6.3], [.17, 5.0], [.29, 2.7], [.385, 1.0], [.43, .8], [.475, 1.0], [.56, 2.6], [.64, 2.95], [.76, 2.75], [.86, 1.1], [1.02, -1.6]];
  const gz = u => { let i = 1; while (i < prof.length - 1 && u > prof[i][0]) i++; const a = prof[i-1], b = prof[i], d = b[0] - a[0], t = clamp((u - a[0]) / d, 0, 1), sl = j => { const q = prof[Math.max(0, j - 1)], s = prof[Math.min(prof.length - 1, j + 1)]; return (s[1] - q[1]) / (s[0] - q[0]); };
    return (2*t**3 - 3*t*t + 1) * a[1] + (t**3 - 2*t*t + t) * d * sl(i - 1) + (3*t*t - 2*t**3) * b[1] + (t**3 - t*t) * d * sl(i); };
  const Y = v => base - v * m; let top = '';
  for (let i = 0; i <= 160; i++) { const u = i / 160; top += (i ? 'L' : 'M') + (u * w).toFixed(1) + ' ' + Y(gz(u)).toFixed(1); }
  const shift = d => { let s = ''; for (let i = 0; i <= 80; i++) { const u = i / 80; s += (i ? 'L' : 'M') + (u * w).toFixed(1) + ' ' + (Y(gz(u) * (1 - d * .13)) + d * m * .62).toFixed(1); } return s; };
  let grass = ''; for (let i = 0; i < 26; i++) { const u = .004 + i * .0052 * (small ? .9 : 1), x = u * w, y = Y(gz(u)) + 2, b = (hash(i, 5) - .3) * 14, q = (10 + hash(i, 9) * 20) * (small ? .75 : 1); grass += `M${x} ${y}q${b * .2} ${-q * .6} ${b} ${-q}`; }
  const px = (small ? .48 : .43) * w; let post = '';
  for (let i = 0; i < 6; i++) post += `<rect x="${px - 5}" y="${Y(1.3 + i * .5)}" width="10" height="${m * .5 + 1}" fill="${i % 2 ? C.paper : C.ink}"/>`;
  sc.setAttribute('viewBox', `0 0 ${w} ${h}`);
  sc.innerHTML = `<path d="M${w * .7} ${Y(3.75)}q${w * .05} ${-m * .5} ${w * .12} ${-m * .42}t${w * .1} ${-m * .1}t${w * .13} ${m * .5}Z" fill="${C.mid}"/>
    <g>${post}<rect x="${px - 5}" y="${Y(3.8)}" width="10" height="${m * 3}" fill="none" stroke="${C.ink}" stroke-width="2"/></g>
    <clipPath id="air"><path d="${top}L${w} 0L0 0Z"/></clipPath><path d="${top}L${w} ${h}L0 ${h}Z" fill="${C.land}" stroke="${C.ink}" stroke-width="2.500"/><path d="${shift(1.6)}M0 0${shift(3)}" fill="none" stroke="${C.landLine}" stroke-width="1.500"/>
    ${[['Beach', small ? .13 : .17], ['Gully', small ? .48 : .43], ['Sandbar', small ? .77 : .69]].map(([t, u]) => `<text x="${u * w}" y="${Y(gz(u)) + m * (t == 'Beach' ? small ? 3.4 : 1.5 : .5) + 4}" text-anchor="middle" font-size="${small ? 16 : 20}" font-weight="700" fill="${C.ink}">${t}</text>`).join('')}
    <path d="${grass}" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g id="man"></g><g clip-path="url(#air)"><rect id="sea" x="0" width="${w}" height="${h}" fill="${C.shoal}" opacity=".88"/><path id="surf" stroke="${C.ink}" stroke-width="2" d="M0 0H${w}"/></g><path d="${top}" fill="none" stroke="${C.ink}" stroke-width="2.500"/>
    <g id="buzz"><rect rx="12" width="250" height="78" fill="${C.you}"/><text x="18" y="33" fill="#fff" font-size="25" font-weight="800">Start back now</text><text x="18" y="59" fill="#fff" font-size="18">Hask Sands closes at ${hhmm(gShut)}</text><path d="M0 0" id="tail" fill="${C.you}"/></g>`;
  S = { w, h, m, Y, gz, small }; scene();
}
function figure(f, dir, step, busy) {
  const a = Math.sin(step) * 17;
  return `<g transform="scale(${f * dir} ${f})" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M0 -44L${a * .5} -22L${a * .75 - 1} -2h7" stroke="${C.ink}" stroke-width="9"/><path d="M0 -44L${-a * .4} -22L${-a * .8 - 1} -2h7" stroke="${C.ink}" stroke-width="9"/>
    ${busy ? `<path d="M-5 -46Q-6 -70 10 -78L18 -70Q14 -56 9 -44Z" fill="${C.you}" stroke="${C.you}" stroke-width="7"/><path d="M14 -72L24 -48" stroke="${C.you}" stroke-width="7.500"/><path d="M24 -48L31 -3M25 -3h13" stroke="${C.ink}" stroke-width="3"/><circle cx="20" cy="-89" r="9" fill="${C.ink}"/><path d="M12 -93Q20 -104 29 -92Z" fill="${C.land}" stroke="${C.ink}" stroke-width="2.500"/>`
      : `<path d="M-6 -46L-7 -76Q0 -84 8 -76L8 -46Z" fill="${C.you}" stroke="${C.you}" stroke-width="7"/><path d="M1 -74L${9 - a * .2} -52L15 -46" stroke="${C.ink}" stroke-width="2" opacity="0"/><path d="M0 -72L11 -50" stroke="${C.you}" stroke-width="7.500"/><circle cx="2" cy="-94" r="9" fill="${C.ink}"/><path d="M-7 -97Q1 -109 11 -97Z" fill="${C.land}" stroke="${C.ink}" stroke-width="2.500"/>`}
    <path d="${busy ? 'M-30 -18h20l-3 17h-14zM-30 -18q10 -18 20 0' : 'M4 -36h18l-3 16h-12zM4 -36q8 -18 18 0'}" fill="${C.paper}" stroke="${C.ink}" stroke-width="2.500"/></g>`;
}
function scene() {
  if (!S) return; const box = $('.flood').getBoundingClientRect(), p = clamp(-box.top / (box.height - innerHeight), 0, 1);
  const marksT = [[0, LOW], [.12, LOW + 10], [.36, gWarn], [.44, gWarn + 4], [.68, gShut], [.76, gShut + 5], [1, LOW + 205]];
  const m = ramp(marksT, p), l = tide(m), { w, Y, gz, small } = S;
  $('#ftime').textContent = hhmm(m);
  const st = m >= LOW + 180 ? 4 : m >= gShut - .5 ? 3 : m >= gWarn + 9 ? 2 : m >= gWarn - .5 ? 1 : 0; $$('#fsteps li').forEach((e, i) => e.classList.toggle('on', i == st));
  $('#sea').setAttribute('y', Y(l)); $('#surf').setAttribute('transform', `translate(0 ${Y(l)})`);
  const out = small ? .76 : .69, home = small ? .2 : .175, k = clamp((m - gWarn - 4) / (gShut - gWarn - 14), 0, 1), u = lerp(out, home, k), busy = m < gWarn - .5;
  const f = S.m * 1.72 / 104, X = u * w, foot = Y(gz(u));
  $('#man').setAttribute('transform', `translate(${X} ${foot + 1})`); $('#man').innerHTML = figure(f, busy ? 1 : -1, k > 0 && k < 1 ? k * 44 : .35, busy);
  const on = m >= gWarn - .5 && m < gShut - .5, bz = $('#buzz'), bs = small ? .86 : 1, bx = clamp(X - 125 * bs, 14, w - 250 * bs - 14);
  bz.setAttribute('transform', `translate(${bx} ${foot - S.m * 1.72 - 102 * bs - 8}) scale(${bs})`); bz.style.opacity = on ? 1 : 0;
  const tx = clamp((X - bx) / bs, 24, 226); $('#tail').setAttribute('d', `M${tx - 10} 76h20l-10 16z`);
}

/* ---------- offline switch ---------- */
$('#sig').addEventListener('click', e => { const b = e.currentTarget, on = b.getAttribute('aria-checked') != 'true'; b.setAttribute('aria-checked', on); $('#phone2').classList.toggle('nosig', !on); $('#sigsay').textContent = on ? 'Signal on. Three places saved.' : 'Signal off. Same places, same times.'; });

/* ---------- price coast ---------- */
const PINS = [['Pell Cove', .07], ['Hask Sands', .19], ['St Orran’s', .315], ['Merrow Bay', .43], ['The Skerries', .60], ['Fennel Strand', .70], ['Gull Bar', .80], ['Withy Point', .92]];
const coast = $('#coast'), saved = new Set([0, 2]);
PINS.forEach(([n], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pinb'; b.innerHTML = `<i></i>${n}`; b.setAttribute('aria-pressed', saved.has(i)); b.setAttribute('aria-label', 'Save ' + n);
  b.onclick = () => { saved.has(i) ? saved.delete(i) : saved.add(i); b.setAttribute('aria-pressed', saved.has(i)); const c = saved.size; $('#tprice').textContent = c > 2 ? '€3 a month' : 'Free'; $('#tsay').textContent = `${c} place${c == 1 ? '' : 's'} saved`; }; coast.append(b); });
function buildCoast() {
  const w = coast.clientWidth, h = coast.clientHeight, tall = w < 821, svg = $('#coastline'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const len = tall ? h : w, edge = t => tall ? w * .36 + fbm(t * 5.2, 2.2) * w * .3 : h * .44 + fbm(t * 8.5, 6.4) * h * .36;
  const line = off => { let d = ''; for (let i = -2; i <= 242; i++) { const t = i / 240, e = edge(t) - off * (1 + .5 * fbm(t * 7, 40)); d += (d ? 'L' : 'M') + (tall ? `${e.toFixed(1)} ${(t * len).toFixed(1)}` : `${(t * len).toFixed(1)} ${e.toFixed(1)}`); } return d; };
  const shut = tall ? `L${-9} ${h + 9}L-9 -9Z` : null;
  const fill = d => tall ? d + shut : d + `L${w + 9} ${h + 9}L-9 ${h + 9}Z`;
  const s = tall ? -1 : 1;
  svg.innerHTML = `<path d="${fill(line(58 * s * (tall ? .6 : 1)))}" fill="${C.shoal}"/><path d="${fill(line(26 * s * (tall ? .7 : 1)))}" fill="${C.dry}" stroke="${C.ink}" stroke-width="1"/><path d="${fill(line(0))}" fill="${C.land}" stroke="${C.ink}" stroke-width="2"/><path d="${line(-62 * s)}" fill="none" stroke="${C.landLine}"/><path d="${line(-84 * s)}" fill="none" stroke="${C.landLine}"/>`;
  $$('.pinb').forEach((b, i) => { const t = tall ? .06 + i * .125 : PINS[i][1], e = edge(t) + (tall ? 8 : -10); b.style.left = (tall ? e : t * len) + 'px'; b.style.top = (tall ? t * len : e) + 'px'; });
}

/* ---------- phone visitors ---------- */
$('#homeward').innerHTML = `<path d="M-9 118Q260 70 520 84T909 40V169H-9Z" fill="${C.land}" stroke="${C.ink}" stroke-width="2.500"/><g transform="translate(640 85)">${figure(.72, 1, .9, false)}</g>`;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), droid = /Android/.test(navigator.userAgent);
$$('.stores').forEach(s => { const a = $('[data-os=ios]', s), b = $('[data-os=android]', s); if (droid) s.prepend(b); (droid ? a : b).classList.add('alt'); });
if (ios || droid) { const a = $(`.get [data-os=${ios ? 'ios' : 'android'}]`); $('#dockbtn').href = a.href; $('#dockbtn').textContent = a.textContent; }
const vis = { hero: true, get: false }, dock = () => $('#dock').classList.toggle('on', !vis.hero && !vis.get);
new IntersectionObserver(es => { es.forEach(e => vis[e.target.id == 'get' ? 'get' : 'hero'] = e.isIntersecting); dock(); }).observe($('.pitch .stores'));
new IntersectionObserver(es => { vis.get = es[0].isIntersecting; dock(); }, { rootMargin: '0px 0px 300px' }).observe($('#get'));

/* ---------- start ---------- */
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; scene(); }); }, { passive: true });
let lw = 0, rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { buildScene(); if (innerWidth != lw || innerWidth > 820) { lw = innerWidth; build(); buildCoast(); show(now); } }, 120); });
lw = innerWidth; buildScene(); buildCoast(); place();
const fonts = Promise.all(['800 20px', 'italic 500 16px', '500 16px'].map(f => document.fonts.load(f + ' "Alegreya Sans"'))).catch(() => {});
Promise.race([fonts, new Promise(r => setTimeout(r, 1200))]).then(() => { build(); open(); });
fonts.then(() => { build(); show(now); });
})();
