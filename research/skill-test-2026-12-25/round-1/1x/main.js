(function () {
  'use strict';
  const C = window.Chart, P = C.PLACES, $ = s => document.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const OPEN = C.LOW - C.HALF, SHUT = C.LOW + C.HALF, ALERT = 30;   // sample: the alert comes 30 min before the path goes under
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const hm = t => { t = (Math.round(t) + 2880) % 1440; return String(t / 60 | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
  const dur = m => { m = Math.round(m); return (m / 60 | 0) + ' h ' + String(m % 60).padStart(2, '0') + ' min'; };

  // What the app would say at a given minute of the sample day
  function read(t) {
    const m = Math.round(t), turn = [C.LOW, C.LOW + C.PERIOD / 2, C.LOW + C.PERIOD].find(x => x > m);
    const o = { clock: hm(m), turnl: 'Tide turns in', turn: dur(turn - m) };
    if (m >= C.LOW && m < SHUT) { o.turnl = 'Tide turned at'; o.turn = hm(C.LOW); }      // rising: counting to high water would read as time left
    if (m < OPEN) return Object.assign(o, { state: 'shut', verdict: 'Do not cross', until: 'Path clears at ' + hm(OPEN) });
    if (m >= SHUT) return Object.assign(o, { state: 'shut', verdict: 'Do not cross', until: 'Path clears again at ' + hm(OPEN + C.PERIOD) });
    o.until = 'Path goes under at ' + hm(SHUT);
    return m >= Math.floor(SHUT) - ALERT ? Object.assign(o, { state: 'turn', verdict: 'Turn back now' }) : Object.assign(o, { state: 'safe', verdict: 'Safe to cross' });
  }
  const set = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
  function fill(root, o) { root.dataset.state = o.state; for (const k of ['clock', 'verdict', 'until', 'turnl', 'turn']) set(root.querySelector('[data-f=' + k + ']'), o[k]); }

  // ---------- chart drawing: ground from map.js, lettering here ----------
  const FONT = '"Alegreya Sans","Gill Sans",sans-serif', INK = '#12303D', NOTE = '#A8105E';
  function size(cv) { const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return { w: cv.clientWidth, h: cv.clientHeight, d, r }; }

  function trackLine(g, place, cam, level, wide) {
    const pts = place.path.map(p => { const s = C.toScreen(cam, p[0], p[1]); return [s[0], s[1], C.sample(place, p[0], p[1])]; });
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const under of [true, false]) {
      g.beginPath(); let on = false;
      for (let i = 1; i < pts.length; i++) { const u = Math.min(pts[i][2], pts[i - 1][2]) < level; if (u !== under) { on = false; continue; }
        if (!on) g.moveTo(pts[i - 1][0], pts[i - 1][1]); g.lineTo(pts[i][0], pts[i][1]); on = true; }
      if (under) { g.setLineDash([1, wide * 2.4]); g.strokeStyle = INK; g.lineWidth = wide * .8; g.stroke(); }
      else { g.setLineDash([]); g.strokeStyle = '#F0F8FA'; g.lineWidth = wide * 2.3; g.stroke(); g.setLineDash([wide * 3, wide * 1.9]); g.strokeStyle = INK; g.lineWidth = wide; g.stroke(); }
    }
    g.setLineDash([]);
  }
  function dipMark(g, place, cam, r) { const p = place.path[Math.round(place.dipAt * 48)], s = C.toScreen(cam, p[0], p[1]);
    g.beginPath(); g.arc(s[0], s[1], r, 0, 7); g.strokeStyle = '#F0F8FA'; g.lineWidth = r * .75; g.stroke(); g.strokeStyle = NOTE; g.lineWidth = r * .4; g.stroke(); return s; }
  function name(g, cam, x, y, text, px, water, space, turn) { const s = C.toScreen(cam, x, y); g.save(); g.translate(s[0], s[1]); g.rotate(turn || 0);
    g.font = (water ? 'italic 500 ' : '700 ') + px + 'px ' + FONT; g.textAlign = 'center'; g.fillStyle = INK; if ('letterSpacing' in g) g.letterSpacing = (space || 0) + 'px'; g.fillText(text, 0, 0); g.restore(); }

  // Soundings: depth at this moment, or, underlined, the height of ground that has dried
  function soundings(g, place, cam, level, w, h, step, px, skip) {
    const [bx, by, bw, bh] = place.box; g.textAlign = 'left'; g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = 1;
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    for (let j = 0; j * step < bh; j++) for (let i = 0; i * step < bw; i++) {
      const a = Math.sin(i * 127.1 + j * 311.7) * 43758.5, b = Math.sin(i * 269.5 + j * 183.3) * 43758.5;
      const x = bx + (i + .2 + (a - Math.floor(a)) * .6) * step, y = by + (j + .2 + (b - Math.floor(b)) * .6) * step, s = C.toScreen(cam, x, y);
      if (s[0] < 14 || s[1] < 14 || s[0] > w - 24 || s[1] > h - 10 || skip(s[0], s[1], x, y)) continue;
      const H = C.sample(place, x, y); if (H > 5.2) continue;
      const wet = level > H, v = wet ? level - H : H; if (v < .15) continue;
      const whole = Math.floor(v + .05), dec = Math.floor((v + .05 - whole) * 10), big = String(whole);
      g.globalAlpha = wet ? .74 : .9; g.font = (wet ? 'italic 500 ' : '700 ') + px + 'px ' + FONT; g.fillText(big, s[0], s[1]); let tw = g.measureText(big).width;
      if (whole < 10 && dec) { g.font = (wet ? 'italic 500 ' : '700 ') + px * .7 + 'px ' + FONT; g.fillText(String(dec), s[0] + tw + 1, s[1] + px * .26); if (!wet) tw += 0; }
      if (!wet) { g.beginPath(); g.moveTo(s[0] - 1, s[1] + 3.5); g.lineTo(s[0] + tw, s[1] + 3.5); g.stroke(); }
    }
    g.globalAlpha = 1;
  }
  function graticule(g, cam, w, h) { g.strokeStyle = INK; g.globalAlpha = .16; g.lineWidth = 1; g.beginPath(); const a = C.toWorld(cam, 0, 0), b = C.toWorld(cam, w, h), st = .3;
    for (let x = Math.ceil(Math.min(a[0], b[0]) / st) * st; x < Math.max(a[0], b[0]); x += st) { const s = C.toScreen(cam, x, 0); if (cam.turn) { g.moveTo(0, s[1]); g.lineTo(w, s[1]); } else { g.moveTo(s[0], 0); g.lineTo(s[0], h); } }
    for (let y = Math.ceil(Math.min(a[1], b[1]) / st) * st; y < Math.max(a[1], b[1]); y += st) { const s = C.toScreen(cam, 0, y); if (cam.turn) { g.moveTo(s[0], 0); g.lineTo(s[0], h); } else { g.moveTo(0, s[1]); g.lineTo(w, s[1]); } }
    g.stroke(); g.globalAlpha = 1; }
  const near = (place, x, y, d) => place.path.some(p => Math.abs(p[0] - x) < d && Math.abs(p[1] - y) < d);
  const scaled = (cam, d) => Object.assign({}, cam, { z: cam.z * d });
  function base(cv, place, level, cam) { const s = size(cv), g = cv.getContext('2d'); if (!s.w) return null; g.setTransform(1, 0, 0, 1, 0, 0);
    if (!C.draw(g, place, level, scaled(cam, s.d), s.d)) { cv.style.display = 'none'; return null; } g.setTransform(s.d, 0, 0, s.d, 0, 0); return { g, w: s.w, h: s.h }; }

  // ---------- hero ----------
  const hero = $('#hero-chart'), range = $('#hero-time'), stat = $('#hero-status'), dial = $('.dial'); let heroCam, statBox, strip;
  function layoutHero() {
    const box = hero.getBoundingClientRect(), copy = $('.hero-copy').getBoundingClientRect(), s = stat.getBoundingClientRect(); strip = $('.strip').getBoundingClientRect().top - box.top;
    statBox = [s.left - box.left, s.top - box.top, s.right - box.left, s.bottom - box.top];
    if (narrow.matches) { const z = Math.max(box.width * 1.2, 460), top = copy.bottom - box.top + 6; heroCam = { x: .70 - top / z, y: .50 + box.width / z / 2, z, turn: 1 }; }
    else { const z = Math.max(box.height, box.width / 1.72), right = $('h1').getBoundingClientRect().right - box.left; heroCam = { x: clamp(.70 - (Math.min(right, box.width * .47) + 14) / z, -.34, .2), y: (1 - box.height / z) / 2 + .02, z }; }
  }
  function drawHero(t) {
    const L = C.tide(t), b = base(hero, P.causeway, L, heroCam); if (!b) return; const { g, w, h } = b, cam = heroCam, small = narrow.matches;
    graticule(g, cam, w, h);
    const copyEdge = small ? C.toScreen(cam, .72, 0)[1] : 0;
    soundings(g, P.causeway, cam, L, w, strip, small ? .105 : .082, small ? 14 : 17, (sx, sy, x, y) => near(P.causeway, x, y, .035) || (sx > statBox[0] - 28 && sx < statBox[2] + 8 && sy > statBox[1] - 10 && sy < statBox[3] + 20)
      || (small ? sy < copyEdge + 6 : (sy < 84 && sx > w - 260)) || (Math.abs(x - 1.40) < .12 && Math.abs(y - .43) < .05) || (Math.abs(x - 1.13) < .13 && y > .215 && y < .285) || (Math.abs(x - 1.0) < .15 && y > .80 && y < .87));
    if (!small) { name(g, cam, 1.41, .425, 'GANNET', 21, false, 5); name(g, cam, 1.41, .458, 'HOLM', 21, false, 5); name(g, cam, 1.13, .265, 'Hallow Sound', 27, true, 1); }
    else { const s = C.toScreen(cam, 1.39, .44); if (s[1] < strip - 10) name(g, cam, 1.39, .44, 'GANNET HOLM', 15, false, 2); }
    trackLine(g, P.causeway, cam, L, small ? 2.6 : 3.4);
    const p = P.causeway.path[Math.round(P.causeway.dipAt * 48)], q = C.toScreen(cam, p[0], p[1]);
    g.strokeStyle = NOTE; g.lineWidth = 2; g.beginPath(); g.moveTo(q[0], q[1]);
    if (small) { const y = statBox[1] + 24; g.lineTo(q[0], y); g.lineTo(statBox[0], y); } else { const x = Math.max(q[0], statBox[0] + 24); g.lineTo(x, q[1] + Math.abs(x - q[0])); g.lineTo(x, statBox[1]); } g.stroke();
    g.fillStyle = '#F0F8FA'; g.beginPath(); g.arc(q[0], q[1], small ? 9 : 11, 0, 7); g.fill(); dipMark(g, P.causeway, cam, small ? 9 : 11);
  }
  let heroT = +range.value, heroDirty = true, sweep = null;
  function setHero(t) { heroT = t; heroDirty = true; const o = read(t); fill(stat, o); set(dial.querySelector('.now'), o.clock); dial.style.setProperty('--p', (t - 300) / 780); range.setAttribute('aria-valuetext', o.clock + '. ' + o.verdict + '. ' + o.until + '. ' + o.turnl + ' ' + o.turn + '.'); kick(); }
  range.addEventListener('input', () => { sweep = null; setHero(+range.value); });
  dial.addEventListener('pointerdown', () => { sweep = null; });

  // ---------- the crossing ----------
  const story = $('#story'), stage = $('.stage'), phone = $('#phone'), phoneCv = $('#phone-chart'), water = $('#water'), walker = $('#walker'), walkerIn = $('#walker-in'), steps = [...document.querySelectorAll('.steps li')], profile = $('#profile');
  const YS = [82.7,93.2,103.5,113.1,121.7,128.8,134.9,140.6,146.1,151.4,156.4,161.3,166,170.6,175,179.4,183.8,188.1,192.4,196.8,201.2,205.8,210.4,215.2,220.2,225.4,230.7,236.2,241.6,247.1,252.4,257.7,262.7,267.5,272.1,276.2,280,283.3,286.3,288.8,290.9,292.7,294.1,295.2,296,296.6,296.8,296.8,296.5,295.8,294.9,293.7,292.1,290.2,287.9,285.3,282.4,279.2,275.9,272.4,268.7,264.9,260.8,256.5,252,247.2,242,236.6,230.9,224.8,218.1,210.8,202.9,194.5,185.8,176.8,167.8,158.7,149.8,141.1,132.8,124.8,116.6,108.2,99.8,91.5,83.4,75.7,68.6,62.1,56.6,52,48.1,44.5,41.2,38.2,35.4,32.8,30.5,28.4,26.5];
  const ground = x => { const k = clamp((x - 100) / 10, 0, YS.length - 1.001), i = k | 0; return mix(YS[i], YS[i + 1], k - i); };
  const HOME = 112, ISLE = 966;
  const KEYS = [[0, 610, 330], [.05, 610, 330], [.30, 636, ISLE], [.40, 754.5, ISLE], [.58, 756, ISLE], [.73, 783, HOME], [.78, 810, HOME], [.95, 960, HOME], [1, 960, HOME]];   // scroll share, minute, walker x
  let storyDirty = true, lastStep = -1, lastX = 0;
  function at(p) { let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], f = clamp((p - a[0]) / (b[0] - a[0]), 0, 1); return [mix(a[1], b[1], f), mix(a[2], b[2], f), Math.sign(b[2] - a[2])]; }
  function drawStory() {
    const r = story.getBoundingClientRect(); let p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    if (reduced.matches) p = p < .40 ? .2 : p < .74 ? .5 : .9;           // three still states, no movement between them
    const [t, x, dir] = at(p), L = C.tide(t), o = read(t), n = ['safe', 'turn', 'shut'].indexOf(o.state);
    water.setAttribute('transform', 'translate(0 ' + (460 - (L + 1.2) * 48).toFixed(1) + ')');
    const moving = dir && !reduced.matches, bob = moving ? Math.abs(Math.sin(x / 9)) * 3 : 0;
    walker.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (ground(x) - bob).toFixed(1) + ')');
    walkerIn.setAttribute('transform', 'scale(' + ((dir || (p > .5 ? -1 : 1)) < 0 ? '-1.15 1.15' : '1.15') + ')');
    fill(phone, o); set(steps[n].firstElementChild, o.clock); phone.style.setProperty('--p', (t - 300) / 780);
    if (n !== lastStep) { steps.forEach((s, i) => s.classList.toggle('on', i === n)); lastStep = n; }
    const w = phoneCv.clientWidth, h = phoneCv.clientHeight, z = narrow.matches ? 330 : 400, b = base(phoneCv, P.causeway, L, { x: 1.0 - w / z / 2, y: .53 - h / z / 2, z });
    if (b) { trackLine(b.g, P.causeway, { x: 1.0 - w / z / 2, y: .53 - h / z / 2, z }, L, 2.4); dipMark(b.g, P.causeway, { x: 1.0 - w / z / 2, y: .53 - h / z / 2, z }, 7); }
  }

  // ---------- plates and the two quiet charts ----------
  const VIEW = { cove: { a: 1.02, cx: .69, cy: .50, from: .9, to: 3.4 }, flats: { a: .86, cx: .62, cy: .50, from: .8, to: 2.9 }, causeway: { a: .92, cx: 1.03, cy: .47, from: .9, to: 4.2 } };
  const plates = [...document.querySelectorAll('.frame canvas')].map(cv => ({ cv, id: cv.dataset.place, last: -1 }));
  function drawPlate(o, force) {
    const r = o.cv.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return;
    const v = VIEW[o.id], place = C.build(P[o.id]); let k = clamp((innerHeight * .92 - r.top) / (innerHeight * .92 + r.height * .35), 0, 1); if (reduced.matches) k = .62;
    const L = Math.round(mix(v.from, v.to, k) * 200) / 200; if (L === o.last && !force) return; o.last = L;
    const w = o.cv.clientWidth, h = o.cv.clientHeight, z = Math.max(w / (o.id === 'causeway' ? 1.75 : 1.36), h / (o.id === 'causeway' ? .86 : v.a)), cam = { x: v.cx - w / z / 2, y: v.cy - h / z / 2, z }, b = base(o.cv, place, L, cam); if (!b) return;
    graticule(b.g, cam, w, h); soundings(b.g, place, cam, L, w, h, .098, w < 500 ? 14 : 17, (sx, sy, x, y) => near(place, x, y, .045));
    trackLine(b.g, place, cam, L, 3.2); dipMark(b.g, place, cam, 11);
  }
  const off = $('#off-chart'), get = $('#get-chart');
  function drawQuiet() {
    let w = off.clientWidth, h = off.clientHeight, z = w / .9, cam = { x: 1.01 - w / z / 2, y: .53 - h / z / 2, z }, L = C.tide(680), b = base(off, P.causeway, L, cam);
    if (b) { trackLine(b.g, P.causeway, cam, L, 4); dipMark(b.g, P.causeway, cam, 12); }
    w = get.clientWidth; h = get.clientHeight; L = 5.1;
    cam = (() => { const z = Math.max(h * 1.05, w / 1.5), right = $('.get .wrap').getBoundingClientRect().left + $('.get h2 span').getBoundingClientRect().width; return { x: Math.max(-.34, .70 - (right + 92) / z), y: .47 - h / z / 2, z }; })();
    if (narrow.matches) { const z = Math.max(w * 1.2, 460); cam = { x: .70 - (($('.get .needs') || $('.get .stores')).getBoundingClientRect().bottom - get.getBoundingClientRect().top + 14) / z, y: .48 + w / z / 2, z, turn: 1 }; }
    b = base(get, P.causeway, L, cam); if (!b) return; const copy = $('.get h2').getBoundingClientRect(), box = get.getBoundingClientRect(), cr = $('.get .stores').getBoundingClientRect();
    graticule(b.g, cam, w, h);
    soundings(b.g, P.causeway, cam, L, w, h, narrow.matches ? .1 : .085, narrow.matches ? 14 : 18, (sx, sy, x, y) => near(P.causeway, x, y, .04) || (sx < copy.right - box.left + 20 && sy > copy.top - box.top - 20 && sy < cr.bottom - box.top + 24) || (Math.abs(x - 1.41) < .1 && Math.abs(y - .43) < .06));
    trackLine(b.g, P.causeway, cam, L, 4); const px = narrow.matches ? 17 : 26; name(b.g, cam, 1.41, .425, 'GANNET', px, false, 5); name(b.g, cam, 1.41 + (cam.turn ? .035 : 0), .425 + (cam.turn ? 0 : 1.25 * px / cam.z), 'HOLM', px, false, 5);
  }

  // ---------- week ----------
  const wr = $('#week-time'), sheet = $('#sheet'), rows = [...sheet.querySelectorAll('li')].map(li => ({ li, yes: li.querySelector('.yes'), w: li.dataset.w.split(' ').map(s => s.split('-').map(Number)) }));
  wr.addEventListener('input', () => { const t = +wr.value; let n = 0;
    rows.forEach(r => { const ok = r.w.some(([a, b]) => t >= a && t <= b); n += ok; r.li.classList.toggle('ok', ok); set(r.yes, ok ? 'Dry' : 'Under'); });
    sheet.style.setProperty('--p', (t - 300) / 960); set($('#week-now'), hm(t)); wr.setAttribute('aria-valuetext', hm(t) + '. Dry on ' + n + ' of 7 days.'); });

  // ---------- one loop, asleep when nothing changes ----------
  let raf = 0, seen = { hero: true };
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    if (sweep) { sweep.t0 = sweep.t0 || now; const k = clamp((now - sweep.t0) / sweep.ms, 0, 1), e = 1 - Math.pow(1 - k, 3), t = mix(sweep.from, sweep.to, e); range.value = t; setHero(t); if (k >= 1) { sweep = null; range.value = 550; setHero(550); } }
    if (heroDirty && hero.getBoundingClientRect().bottom > 0) { heroDirty = false; drawHero(heroT); }
    if (storyDirty) { storyDirty = false; const r = story.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) drawStory(); plates.forEach(o => drawPlate(o)); }
    if (sweep) kick();
  }
  function relayout() { profile.setAttribute('viewBox', narrow.matches ? '60 30 930 470' : '0 0 1440 460'); layoutHero(); heroDirty = storyDirty = true; plates.forEach(o => { o.last = -1; }); drawQuiet(); kick(); }
  addEventListener('scroll', () => { storyDirty = true; if (heroDirty || scrollY < innerHeight) kick(); kick(); }, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(relayout, 60); });
  reduced.addEventListener('change', relayout);

  C.build(P.causeway); relayout();
  if (!reduced.matches && scrollY < 40) { sweep = { from: 372, to: 550, ms: 1700 }; setHero(372); }    // the sea draws back and the path appears
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
})();
