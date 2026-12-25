'use strict';
const KEY = 'evenly.v1';
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const shift = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const fmt = (s, o) => new Intl.DateTimeFormat('en-GB', o).format(parse(s));
const short = s => fmt(s, { day: 'numeric', month: 'short' });
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const pct = x => x === null ? '–' : Math.round(x * 100) + '%';
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

/* ---------- data ---------- */
let today = iso(new Date());
let selected = today;

// Made-up sample data, the same on every reset: four months of history ending today.
function sample() {
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const make = (id, name, cue, rate, run, doneToday) => {
    const done = {};
    for (let i = 119; i >= 1; i--) if (rnd() < rate || i <= run) done[shift(today, -i)] = 1;
    if (run) delete done[shift(today, -run - 1)];
    if (doneToday) done[today] = 1;
    return { id, name, cue, start: shift(today, -119), done };
  };
  return [
    make('water', 'Drink water on waking', 'One full glass', .91, 23, true),
    make('walk', 'Walk outside', '20 minutes, before lunch', .78, 9, true),
    make('read', 'Read', '10 pages before bed', .72, 4, false),
    make('stretch', 'Stretch', 'After shutting the laptop', .61, 2, false),
    make('phone', 'Phone out of the bedroom', 'By 22:30', .55, 0, false),
    make('journal', 'Write three lines', 'With the evening tea', .68, 12, false),
  ];
}

let habits;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return sample();
    const data = JSON.parse(raw);
    if (!Array.isArray(data) || !data.every(h => h && h.id && h.name && h.start && h.done)) throw new Error('shape');
    return data;
  } catch {
    warn('Your saved habits could not be read, so sample data is shown. Ticking anything will replace the saved copy.');
    return sample();
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(habits)); $('notice').hidden = true; }
  catch { warn('This browser is not letting Evenly save. Changes will be lost when you close the page.'); }
}
function warn(text) { $('notice').textContent = text; $('notice').hidden = false; }

const active = day => habits.filter(h => h.start <= day);
function share(day) {
  const a = active(day);
  return a.length ? a.filter(h => h.done[day]).length / a.length : null;
}
// A streak stays alive through today until the day is over.
function streak(h) {
  let day = h.done[today] ? today : shift(today, -1), n = 0;
  while (h.done[day]) { n++; day = shift(day, -1); }
  return n;
}
function best(h) {
  let top = 0, run = 0;
  for (let day = h.start; day <= today; day = shift(day, 1)) { run = h.done[day] ? run + 1 : 0; top = Math.max(top, run); }
  return top;
}
const window30 = back => Array.from({ length: 30 }, (_, i) => shift(today, i - 29 - back));
function totals(days) {
  let done = 0, all = 0, full = 0, counted = 0;
  for (const d of days) {
    const a = active(d); if (!a.length) continue;
    const n = a.filter(h => h.done[d]).length;
    done += n; all += a.length; counted++; if (n === a.length) full++;
  }
  return { rate: all ? done / all : null, full, counted };
}

/* ---------- rolling number: only changed digits move ---------- */
function roll(node, value) {
  const text = String(value), prev = node.dataset.v;
  if (prev === text) return;
  node.dataset.v = text;
  node.setAttribute('role', 'img');
  node.setAttribute('aria-label', text);
  const up = Number(text) > Number(prev);
  const still = prev === undefined || matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.replaceChildren(...[...text].map((ch, i) => {
    const col = el('span'), old = prev?.[prev.length - text.length + i];
    col.append(el('b', '', ch));
    if (!still && old !== ch) {
      const was = el('b', '', old ?? '\u00a0');
      up ? col.prepend(was) : col.append(was);
      col.firstChild.animate(
        [{ marginTop: up ? '0' : '-1em' }, { marginTop: up ? '-1em' : '0' }],
        { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
      ).onfinish = () => col.replaceChildren(el('b', '', ch));
    }
    return col;
  }));
}

/* ---------- habit list ---------- */
const SVGNS = 'http://www.w3.org/2000/svg';
function icon(box, d) {
  const s = document.createElementNS(SVGNS, 'svg'), p = document.createElementNS(SVGNS, 'path');
  s.setAttribute('viewBox', box); s.setAttribute('aria-hidden', 'true');
  p.setAttribute('d', d); p.setAttribute('pathLength', '1'); s.append(p);
  return s;
}

function buildList() {
  $('list').replaceChildren(...active(selected).map(h => {
    const li = el('li', 'habit'); li.dataset.id = h.id;
    const tick = el('span', 'tick'), box = el('input');
    box.type = 'checkbox'; box.id = 'c-' + h.id; box.checked = !!h.done[selected];
    tick.append(box, icon('0 0 44 44', 'M12.5 22.5l6.5 6.5 12.5-13.5'));
    const label = el('label'); label.htmlFor = box.id;
    label.append(el('b', '', h.name), el('span', '', h.cue));
    const seven = el('div', 'seven'); seven.setAttribute('role', 'img');
    const streakBox = el('div', 'streak'), now = el('span', 'now');
    now.append(el('span', 'roll'), el('span', 'unit'));
    streakBox.append(now, el('small'));
    const rm = el('button', 'btn remove'); rm.type = 'button';
    rm.setAttribute('aria-label', 'Remove ' + h.name); rm.title = 'Remove habit';
    rm.append(icon('0 0 16 16', 'm4 4 8 8M12 4l-8 8'));
    box.addEventListener('change', () => {
      box.checked ? h.done[selected] = 1 : delete h.done[selected];
      save(); refresh();
    });
    rm.addEventListener('click', () => remove(h));
    li.append(tick, label, seven, streakBox, rm);
    return li;
  }));
}

function refreshList() {
  for (const li of $('list').children) {
    const h = habits.find(x => x.id === li.dataset.id);
    li.classList.toggle('done', !!h.done[selected]);
    const days = Array.from({ length: 7 }, (_, i) => shift(today, i - 6));
    const seven = li.querySelector('.seven');
    seven.replaceChildren(...days.map(d => {
      const s = el('span', d === selected ? 'sel' : '');
      s.append(el('i', d < h.start ? 'na' : h.done[d] ? 'on' : ''), fmt(d, { weekday: 'narrow' }));
      return s;
    }));
    seven.setAttribute('aria-label', `Done ${days.filter(d => h.done[d]).length} of the last 7 days`);
    const n = streak(h);
    roll(li.querySelector('.streak .roll'), n);
    li.querySelector('.unit').textContent = n === 1 ? 'day' : 'days';
    li.querySelector('small').textContent = `Best ${best(h)}`;
  }
}

/* ---------- the day's vial ---------- */
function refreshLevel() {
  const list = active(selected), done = list.filter(h => h.done[selected]).length, left = list.length - done;
  const isToday = selected === today;
  $('dayTitle').textContent = isToday ? 'Today' : selected === shift(today, -1) ? 'Yesterday' : fmt(selected, { weekday: 'long' });
  $('dayDate').textContent = fmt(selected, { weekday: 'long', day: 'numeric', month: 'long' });
  roll($('doneCount'), done);
  $('ofCount').textContent = `of ${list.length} done`;
  $('fluid').style.width = list.length ? (done / list.length * 100) + '%' : '0';
  $('fluid').classList.toggle('none', !done);
  $('marks').replaceChildren(...list.map(() => el('i')));
  const names = list.filter(h => !h.done[selected]).map(h => h.name);
  $('levelNote').textContent = !list.length ? 'No habits on this day.'
    : !left ? (isToday ? 'Level. Everything for today is done.' : 'A full day: everything was done.')
    : isToday ? `${left} to go: ${names.slice(0, 2).join(', ')}${left > 2 ? ` and ${left - 2} more` : ''}.`
    : `${left} missed. Tick anything you did and forgot to mark.`;
  $('toToday').disabled = isToday;
  $('next').disabled = isToday;
  $('prev').disabled = selected <= window30(0)[0];
}

/* ---------- month ---------- */
function buildBars() {
  $('bars').replaceChildren(...window30(0).map(d => {
    const b = el('button'); b.type = 'button'; b.dataset.d = d; b.append(el('i'));
    b.addEventListener('click', () => select(d));
    return b;
  }));
}
function refreshMonth() {
  const days = window30(0), now = totals(days), before = totals(window30(30));
  for (const b of $('bars').children) {
    const d = b.dataset.d, s = share(d), on = d === selected;
    b.firstChild.style.height = (s || 0) * 100 + '%';
    b.firstChild.style.visibility = s === null ? 'hidden' : '';
    b.setAttribute('aria-pressed', on);
    b.tabIndex = on ? 0 : -1;
    const text = `${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}: ${s === null ? 'no habits yet' : pct(s) + ' done'}`;
    b.setAttribute('aria-label', text); b.title = text;
  }
  $('range').textContent = `${short(days[0])} to ${short(today)}`;
  $('xFirst').textContent = short(days[0]);
  $('fRate').textContent = pct(now.rate);
  $('fFull').textContent = now.counted ? `${now.full} of ${now.counted}` : '–';
  const diff = now.rate === null || before.rate === null ? null : Math.round(now.rate * 100) - Math.round(before.rate * 100);
  $('fTrend').textContent = diff === null ? '–' : diff === 0 ? 'Same' : `${diff > 0 ? '+' : '−'}${plural(Math.abs(diff), 'pt')}`;
  $('avg').hidden = now.rate === null;
  $('avg').style.bottom = (now.rate || 0) * 100 + '%';
  $('avgText').textContent = now.rate === null ? '' : `Dashed line: average, ${pct(now.rate)}.`;

  const rates = habits.map(h => {
    const mine = days.filter(d => d >= h.start);
    return { name: h.name, r: mine.filter(d => h.done[d]).length / mine.length };
  }).sort((a, b) => b.r - a.r);
  $('rates').replaceChildren(...(rates.length ? rates.map(x => {
    const li = el('li'), track = el('span', 'track'), fill = el('i'), name = el('span', 'n', x.name);
    name.title = x.name; fill.style.width = x.r * 100 + '%'; track.append(fill);
    li.append(name, track, el('span', 'v', pct(x.r)));
    return li;
  }) : [el('li', '', 'Nothing to compare yet.')]));

  const week = [1, 2, 3, 4, 5, 6, 0].map(w => {
    const mine = days.filter(d => parse(d).getDay() === w);
    return { r: totals(mine).rate, short: fmt(mine[0], { weekday: 'short' }), long: fmt(mine[0], { weekday: 'long' }) };
  });
  const known = week.filter(x => x.r !== null);
  const low = known.length > 1 ? known.reduce((a, b) => b.r < a.r ? b : a) : null;
  const high = known.length > 1 ? known.reduce((a, b) => b.r > a.r ? b : a) : null;
  $('week').replaceChildren(...week.map(x => {
    const li = el('li', x === low && low.r < high.r ? 'low' : '');
    li.append(el('span', '', x.short), el('b', '', pct(x.r)));
    return li;
  }));
  $('weekNote').textContent = !low ? 'This fills in as days pass.'
    : low.r === high.r ? 'Every weekday is level.'
    : `${low.long}s are your weakest day (dashed); ${high.long}s are your strongest.`;
}

function refresh() {
  $('empty').hidden = habits.length > 0;
  document.querySelector('.col-labels').hidden = !habits.length;
  document.querySelector('.count').hidden = !active(selected).length;
  refreshList(); refreshLevel(); refreshMonth();
}
function render() { buildList(); refresh(); }

function select(day) {
  if (day < window30(0)[0] || day > today) return;
  selected = day; render();
}
$('prev').addEventListener('click', () => { select(shift(selected, -1)); if ($('prev').disabled) $('next').focus(); });
$('next').addEventListener('click', () => { select(shift(selected, 1)); if ($('next').disabled) $('prev').focus(); });
$('toToday').addEventListener('click', () => { select(today); $('prev').focus(); });
$('bars').addEventListener('keydown', e => {
  const to = { ArrowLeft: shift(selected, -1), ArrowRight: shift(selected, 1), Home: window30(0)[0], End: today }[e.key];
  if (!to) return;
  e.preventDefault(); select(to);
  $('bars').querySelector('[aria-pressed="true"]').focus();
});

/* ---------- add, remove, undo ---------- */
let opener;
function openDialog(e) {
  opener = e.currentTarget;
  $('form').reset(); $('nameErr').textContent = ''; $('name').removeAttribute('aria-invalid');
  $('dlg').showModal();
}
$('add').addEventListener('click', openDialog);
document.querySelector('[data-add]').addEventListener('click', openDialog);
$('cancel').addEventListener('click', () => $('dlg').close());
$('dlg').addEventListener('close', () => (opener.offsetParent ? opener : $('add')).focus());
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('name').value.trim();
  const problem = !name ? 'Give the habit a name, for example “Stretch”.'
    : habits.some(h => h.name.toLowerCase() === name.toLowerCase()) ? `You already track “${name}”. Use a different name.` : '';
  $('nameErr').textContent = problem;
  $('name').setAttribute('aria-invalid', !!problem);
  if (problem) return $('name').focus();
  const h = { id: 'h' + Date.now(), name, cue: $('cue').value.trim(), start: today, done: {} };
  habits.push(h); selected = today; save(); render();
  opener = $('c-' + h.id);
  $('dlg').close();
  $('live').textContent = `${name} added.`;
});

let undoFn = null, timer = 0;
function toast(text, undo) {
  undoFn = undo;
  $('toastMsg').textContent = text;
  $('live').textContent = text + '. Undo is available.';
  $('toast').hidden = false;
  countdown();
}
function countdown() {
  clearTimeout(timer);
  if (!$('toast').matches(':hover, :focus-within')) timer = setTimeout(dismiss, 6000);
}
function dismiss() {
  if ($('toast').contains(document.activeElement)) $('add').focus();
  $('toast').hidden = true; undoFn = null; clearTimeout(timer);
}
for (const type of ['pointerenter', 'focusin']) $('toast').addEventListener(type, () => clearTimeout(timer));
for (const type of ['pointerleave', 'focusout']) $('toast').addEventListener(type, () => setTimeout(() => undoFn && countdown()));
function undo() { const fn = undoFn; if (!fn) return; dismiss(); fn(); }
$('undo').addEventListener('click', undo);
$('close').addEventListener('click', dismiss);
document.addEventListener('keydown', e => {
  if ($('dlg').open || /^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
  if (e.key === 'Escape') dismiss();
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && undoFn) { e.preventDefault(); undo(); }
});

function remove(h) {
  const i = habits.indexOf(h);
  habits.splice(i, 1); save(); render();
  const boxes = $('list').querySelectorAll('input');
  (boxes[Math.min(i, boxes.length - 1)] || $('add')).focus();
  toast(`Removed “${h.name}”`, () => { habits.splice(i, 0, h); save(); render(); $('c-' + h.id)?.focus(); });
}
$('reset').addEventListener('click', () => {
  const old = habits;
  habits = sample(); selected = today; save(); render();
  toast('Sample data restored', () => { habits = old; save(); render(); });
});

// A tab left open over midnight moves on to the new day.
document.addEventListener('visibilitychange', () => {
  if (document.hidden || iso(new Date()) === today) return;
  today = selected = iso(new Date()); buildBars(); render();
});

habits = load();
buildBars();
render();
