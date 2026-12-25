const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const REST_HOURS = 11;
const TOAST_MS = 6000;

const STAFF = [
  { name: 'Priya Nair', job: 'Shift lead', can: ['Barista', 'Floor', 'Kitchen'], max: 40 },
  { name: 'Tom Baker', job: 'Barista', can: ['Barista', 'Floor'], max: 40 },
  { name: 'Amara Okafor', job: 'Barista', can: ['Barista'], max: 30 },
  { name: 'Lewis Grant', job: 'Cook', can: ['Kitchen'], max: 40 },
  { name: 'Sofia Marin', job: 'Kitchen and bar', can: ['Kitchen', 'Barista'], max: 40 },
  { name: 'Jay Patel', job: 'Floor', can: ['Floor'], max: 20 },
  { name: 'Hannah Cole', job: 'Floor and bar', can: ['Floor', 'Barista'], max: 40 },
  { name: 'Dan Whitlock', job: 'Kitchen', can: ['Kitchen', 'Floor'], max: 24 },
];
const SHIFT = { E: [7, 15], M: [9, 17], L: [11, 19], S: [10, 16] };
const ROLE = { B: 'Barista', K: 'Kitchen', F: 'Floor' };
// One row per person, Mon to Sun. "EB" = early, barista. H = holiday, X = sick, . = not rostered.
const PLAN = [
  'EB EB EB .  EB EB .',
  'MB .  MB LB .  .  SB',
  '.  MB LB .  .  .  EB',
  'EK EK EK EK EK .  .',
  '.  LK .  MK MB EK .',
  'SF .  H  H  H  LF .',
  'LF .  SF LF .  .  MF',
  '.  .  MF .  LK LK X',
];
const GAPS = [[4, 'L', 'F'], [5, 'M', 'B'], [5, 'S', 'F'], [6, 'M', 'K'], [6, 'S', 'F']];

const parse = code => {
  if (code === '.') return null;
  if (code === 'H') return { off: 'Holiday' };
  if (code === 'X') return { off: 'Sick' };
  return { start: SHIFT[code[0]][0], end: SHIFT[code[0]][1], role: ROLE[code[1]] };
};
const sample = () => ({
  cells: PLAN.map(row => row.trim().split(/\s+/).map(parse)),
  gaps: GAPS.map(([day, s, r], id) => ({ id, day, start: SHIFT[s][0], end: SHIFT[s][1], role: ROLE[r] })),
  next: GAPS.length,
});

const now = new Date();
const today = (now.getDay() + 6) % 7;
const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - today);
const dates = DAYS.map((_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
const KEY = 'rota-' + monday.toDateString();

let state = sample();
try { state = JSON.parse(localStorage.getItem(KEY)) || state; } catch { /* storage blocked: sample week */ }
let history = [];
let day = today;

const $ = id => document.getElementById(id);
const sheet = $('sheet');
const first = p => STAFF[p].name.split(' ')[0];
const hh = h => String(h).padStart(2, '0') + ':00';
const span = s => `${hh(s.start)}–${hh(s.end)}`;
const paid = s => s.end - s.start - (s.end - s.start > 6 ? 0.5 : 0); // half-hour unpaid break
const hours = p => state.cells[p].reduce((t, c) => t + (c && !c.off ? paid(c) : 0), 0);
const dot = d => `<i class="dot" style="--c:var(--d${d})" aria-hidden="true"></i>`;
const dateLabel = d => `${LONG[d]} ${dates[d].getDate()}`;
const sortedGaps = () => [...state.gaps].sort((a, b) => a.day - b.day || a.start - b.start);

function check(p, g) {
  const person = STAFF[p], c = state.cells[p][g.day];
  let no = '';
  if (c?.off) no = c.off === 'Sick' ? 'Off sick' : 'On holiday';
  else if (c) no = `Already on ${span(c)}`;
  else if (!person.can.includes(g.role)) no = `Not trained for ${g.role.toLowerCase()}`;
  const total = hours(p) + paid(g);
  const warn = [];
  if (total > person.max) warn.push(`${total - person.max}h over their ${person.max}h week`);
  const prev = state.cells[p][g.day - 1], next = state.cells[p][g.day + 1];
  if (prev?.end && 24 - prev.end + g.start < REST_HOURS) warn.push(`only ${24 - prev.end + g.start}h rest after ${DAYS[g.day - 1]}`);
  if (next?.start && 24 - g.end + next.start < REST_HOURS) warn.push(`only ${24 - g.end + next.start}h rest before ${DAYS[g.day + 1]}`);
  return { p, no, warn, total };
}

const gapButton = (g, where) => `<button type="button" class="gapcell" data-k="${where}-${g.id}" data-gap="${g.id}" aria-label="Unfilled ${g.role} shift, ${dateLabel(g.day)}, ${span(g)}. Choose someone"><b>${span(g)}</b><span>${g.role} needed</span></button>`;
const shiftButton = (p, d, c, where) => `<button type="button" class="shift" style="--c:var(--d${d})" data-k="${where}-${p}-${d}" data-shift="${p},${d}" aria-label="${STAFF[p].name}, ${dateLabel(d)}, ${span(c)}, ${c.role}. Change"><b>${span(c)}</b><span>${c.role}</span></button>`;

function render() {
  const gaps = sortedGaps();
  $('summary').innerHTML = gaps.length
    ? `<strong>${gaps.length} ${gaps.length === 1 ? 'shift' : 'shifts'} still ${gaps.length === 1 ? 'needs' : 'need'} someone.</strong>`
    : 'Every shift has someone on it.';

  $('needs').innerHTML = gaps.length ? gaps.map(g => {
    const n = STAFF.filter((_, p) => !check(p, g).no).length;
    return `<li><button type="button" class="need" data-k="need-${g.id}" data-gap="${g.id}">${dot(g.day)}<b>${DAYS[g.day]} ${dates[g.day].getDate()} · ${span(g)}</b><span class="go" aria-hidden="true">&rsaquo;</span><small>${g.role} · ${n ? n + ' free to cover' : 'nobody free'}</small></button></li>`;
  }).join('') : '<li class="alldone">Nothing to fill. Print the rota or take someone off a shift to reopen it.</li>';

  const offs = state.cells.flatMap((row, p) => ['Sick', 'Holiday'].map(kind => {
    const ds = row.flatMap((c, d) => c?.off === kind ? [DAYS[d]] : []);
    return ds.length ? `<li><b>${STAFF[p].name}</b><span>${kind}<br>${ds.join(', ')}</span></li>` : '';
  })).join('');
  $('offs').innerHTML = offs || '<li>Nobody is on holiday or sick.</li>';

  const cls = d => d === today ? ' class="today"' : '';
  $('grid').innerHTML = `<colgroup><col class="who">${'<col>'.repeat(7)}</colgroup>
    <thead><tr><th scope="col">Staff</th>${DAYS.map((n, d) => `<th scope="col"${cls(d)}${d === today ? ' aria-current="date"' : ''}><span class="day">${dot(d)}${n} ${dates[d].getDate()}</span><small>${d === today ? 'Today · ' : ''}${state.cells.filter(r => r[d] && !r[d].off).length} on</small></th>`).join('')}</tr></thead>
    <tbody><tr class="open"><th scope="row">Needs someone</th>${DAYS.map((_, d) => `<td${cls(d)}>${gaps.filter(g => g.day === d).map(g => gapButton(g, 'cell')).join('') || '<span class="none" aria-label="No gaps">–</span>'}</td>`).join('')}</tr>
    ${STAFF.map((s, p) => `<tr><th scope="row">${s.name}<span>${s.job}</span><span class="${hours(p) > s.max ? 'over' : ''}">${hours(p)} of ${s.max}h${hours(p) > s.max ? ', over' : ''}</span></th>${state.cells[p].map((c, d) => `<td${cls(d)}>${
      !c ? '<span class="none" aria-label="Not working">·</span>' : c.off ? `<div class="leave"><span>${c.off}</span></div>` : shiftButton(p, d, c, 's')}</td>`).join('')}</tr>`).join('')}</tbody>`;
  rove($('grid').querySelector('button'));

  $('days').innerHTML = DAYS.map((n, d) => {
    const k = gaps.filter(g => g.day === d).length;
    return `<button type="button" data-k="day-${d}" data-day="${d}" aria-pressed="${d === day}">${dot(d)}${n}<span>${dates[d].getDate()}</span><em>${k ? k + ' gap' + (k > 1 ? 's' : '') : ''}</em></button>`;
  }).join('');
  const working = STAFF.map((s, p) => ({ s, p, c: state.cells[p][day] }));
  $('dayview').innerHTML = `<h2>${dateLabel(day)}</h2>${gaps.filter(g => g.day === day).map(g => gapButton(g, 'mob')).join('')}
    <ul>${working.filter(w => w.c && !w.c.off).sort((a, b) => a.c.start - b.c.start).map(w => `<li><div><b>${w.s.name}</b><small>${hours(w.p)} of ${w.s.max}h this week</small></div>${shiftButton(w.p, day, w.c, 'm')}</li>`).join('')}
    ${working.filter(w => w.c?.off).map(w => `<li><div><b>${w.s.name}</b></div><div class="leave"><span>${w.c.off}</span></div></li>`).join('')}</ul>`;
}

/* One tab stop for the whole table; arrows move between shifts. */
function rove(el) {
  if (!el) return;
  $('grid').querySelectorAll('button').forEach(b => { b.tabIndex = b === el ? 0 : -1; });
}
$('grid').addEventListener('focusin', e => rove(e.target.closest('button')));
$('grid').addEventListener('keydown', e => {
  const move = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
  const btn = e.target.closest('button');
  if (!move || !btn) return;
  e.preventDefault();
  const [dr, dc] = move;
  const rows = [...$('grid').querySelectorAll('tbody tr')];
  const td = btn.parentElement;
  let r = rows.indexOf(td.parentElement), c = td.cellIndex;
  if (dr) {
    const stacked = dr > 0 ? btn.nextElementSibling : btn.previousElementSibling;
    if (stacked) return stacked.focus();
  }
  for (r += dr, c += dc; rows[r] && c > 0 && c < 8; r += dr, c += dc) {
    const found = rows[r].cells[c].querySelector('button');
    if (found) return found.focus();
  }
});

const find = k => [...document.querySelectorAll(`[data-k="${k}"]`)].find(el => el.offsetParent);
let opener = null;

function openSheet(html, from) {
  opener = from;
  sheet.innerHTML = html;
  sheet.showModal();
  (sheet.querySelector('[data-first]') || sheet.querySelector('button')).focus();
}
const head = (title, sub, d) => `<div class="sheet-head"><div><h2 id="sheet-title">${dot(d)}${title}</h2><p>${sub}</p></div><button type="button" class="btn" data-close>Close</button></div>`;

function openGap(id, from) {
  const g = state.gaps.find(x => x.id === id);
  const all = STAFF.map((_, p) => check(p, g));
  const free = all.filter(c => !c.no).sort((a, b) => a.warn.length - b.warn.length || a.total / STAFF[a.p].max - b.total / STAFF[b.p].max);
  openSheet(`${head(`${dateLabel(g.day)}, ${span(g)}`, `${g.role} · ${paid(g)} paid hours`, g.day)}
    <h3>Can cover</h3>
    ${free.length ? `<ul class="people">${free.map((c, i) => `<li><div><b>${STAFF[c.p].name}</b><small>${hours(c.p)}h now, ${c.total}h with this</small>${c.warn.map(w => `<small class="warn">&#9888; ${w[0].toUpperCase() + w.slice(1)}</small>`).join('')}</div><button type="button" class="btn${i === 0 ? ' primary' : ''}"${i === 0 ? ' data-first' : ''} data-assign="${c.p},${g.id}" aria-label="Assign ${STAFF[c.p].name}">Assign ${first(c.p)}</button></li>`).join('')}</ul>`
      : `<p>Nobody on the team is free and trained for this one. Move someone off another ${DAYS[g.day]} shift first, or find agency cover.</p>`}
    <h3>Can't cover</h3>
    <ul class="people blocked">${all.filter(c => c.no).map(c => `<li><b>${STAFF[c.p].name}</b><small>${c.no}</small></li>`).join('')}</ul>`, from);
}

function openShift(p, d, from) {
  const c = state.cells[p][d];
  openSheet(`${head(STAFF[p].name, `${dateLabel(d)}, ${span(c)} · ${c.role}`, d)}
    <p class="note" style="margin-top:12px">Either choice puts this shift back under “Needs someone”. You can undo it.</p>
    <div class="stack">
      <button type="button" class="btn primary" data-drop="${p},${d},sick">${first(p)} has called in sick</button>
      <button type="button" class="btn" data-drop="${p},${d},off">Take ${first(p)} off this shift</button>
    </div>`, from);
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { say('This browser is blocking storage, so changes will be lost on reload.'); }
}

/* Every change goes through here so it can be undone. */
function change(fn, message, focusKey) {
  history.push(JSON.stringify(state));
  fn();
  render();
  save();
  toast(message, true);
  const el = focusKey && find(focusKey());
  if (el) { el.focus(); el.classList.add('flash'); }
}

function undo() {
  if (!history.length) return;
  state = JSON.parse(history.pop());
  render();
  save();
  toast('Undone.', history.length > 0);
}

let timer;
function say(text) { $('live').textContent = text; }
function toast(text, canUndo) {
  $('toast-msg').textContent = text;
  $('undo').hidden = !canUndo;
  $('toast').hidden = false;
  say(text + (canUndo ? ' Undo is available.' : ''));
  arm();
}
function arm() {
  clearTimeout(timer);
  timer = setTimeout(() => { if (!$('toast').matches(':hover, :focus-within')) $('toast').hidden = true; else arm(); }, TOAST_MS);
}

document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.gap) openGap(+t.dataset.gap, t.dataset.k);
  else if (t.dataset.shift) openShift(...t.dataset.shift.split(',').map(Number), t.dataset.k);
  else if (t.dataset.day) { day = +t.dataset.day; render(); find('day-' + day).focus(); }
  else if (t.hasAttribute('data-close')) sheet.close();
  else if (t.dataset.assign) {
    const [p, id] = t.dataset.assign.split(',').map(Number);
    const g = state.gaps.find(x => x.id === id);
    sheet.close();
    day = g.day;
    change(() => {
      state.cells[p][g.day] = { start: g.start, end: g.end, role: g.role };
      state.gaps = state.gaps.filter(x => x.id !== id);
    }, `${first(p)} is on ${DAYS[g.day]}, ${span(g)}.`, () => find(`s-${p}-${g.day}`) ? `s-${p}-${g.day}` : `m-${p}-${g.day}`);
  } else if (t.dataset.drop) {
    const [ps, ds, why] = t.dataset.drop.split(',');
    const p = +ps, d = +ds, c = state.cells[p][d], id = state.next;
    sheet.close();
    change(() => {
      state.gaps.push({ id, day: d, start: c.start, end: c.end, role: c.role });
      state.next++;
      state.cells[p][d] = why === 'sick' ? { off: 'Sick' } : null;
    }, `${DAYS[d]} ${span(c)} needs someone now.`, () => find(`cell-${id}`) ? `cell-${id}` : `mob-${id}`);
  } else if (t.id === 'undo') undo();
  else if (t.id === 'toast-close') $('toast').hidden = true;
  else if (t.id === 'print') window.print();
  else if (t.id === 'reset') {
    if (JSON.stringify(state) === JSON.stringify(sample())) toast('This is already the starting week.', false);
    else change(() => { state = sample(); }, 'Week reset to the sample rota.');
  }
});

sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => find(opener)?.focus());
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !sheet.open) { e.preventDefault(); undo(); }
});

$('logo').style.setProperty('--c', `var(--d${today})`);
const fmt = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
$('range').textContent = `Week of ${fmt(dates[0])} to ${fmt(dates[6])}`;
render();
