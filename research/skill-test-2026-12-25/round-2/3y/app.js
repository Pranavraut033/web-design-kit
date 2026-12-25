(() => {
'use strict';
const KEY = 'evenly.v1';
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const WEEK = [1,2,3,4,5,6,0];
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const keyOf = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dateOf = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); };
const shift = (k, n) => { const d = dateOf(k); d.setDate(d.getDate()+n); return keyOf(d); };
const fmt = (k, o) => dateOf(k).toLocaleDateString('en-GB', o);

let today = keyOf(new Date());
let selected = today;
let activeId = null;      // row holding the list's single tab stop
let state, storageOk = true, lastDue = null, lastDone = null;

function sample() {
  const habits = [
    ['water','Drink water on waking',[0,1,2,3,4,5,6],.94],
    ['read','Read 20 pages',[0,1,2,3,4,5,6],.78],
    ['walk','Walk for 30 minutes',[0,1,2,3,4,5,6],.72],
    ['stretch','Stretch',[1,2,3,4,5],.82],
    ['strength','Strength training',[1,3,5],.74],
    ['sleep','Lights out by 23:00',[0,1,2,3,4,5,6],.6],
  ];
  let seed = 41;                                   // fixed seed: the same sample every time
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const s = { habits: [], done: {} };
  habits.forEach(([id,name,days,p]) => {
    s.habits.push({ id, name, days, created: shift(today,-119) });
    const done = s.done[id] = {};
    for (let i = 119; i > 0; i--) {
      const k = shift(today,-i);
      if (days.includes(dateOf(k).getDay()) && rand() < (i < 30 ? Math.min(p+.06,.97) : p-.05)) done[k] = 1;
    }
  });
  // a believable current run, and a morning that is partly ticked
  for (let i = 1; i <= 12; i++) s.done.water[shift(today,-i)] = 1;
  for (let i = 1; i <= 6; i++) s.done.read[shift(today,-i)] = 1;
  s.done.water[today] = 1; s.done.stretch[today] = 1;
  return s;
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.habits) && s.done) return s;
  } catch { /* unreadable or blocked: start from the sample */ }
  return sample();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; }
  catch { storageOk = false; }
  $('storeError').hidden = storageOk;
}

const isDone = (h,k) => !!(state.done[h.id] && state.done[h.id][k]);
const isDue = (h,k) => k >= h.created && h.days.includes(dateOf(k).getDay());
// a tick on an unscheduled or pre-creation day never counts
const dueOn = k => state.habits.filter(h => isDue(h,k));
const tally = k => { const due = dueOn(k); return { due: due.length, done: due.filter(h => isDone(h,k)).length }; };

function streaks(h) {
  let best = 0, run = 0;
  for (let k = h.created; k <= today; k = shift(k,1)) {
    if (!isDue(h,k)) continue;
    if (isDone(h,k)) best = Math.max(best, ++run);
    else if (k !== today) run = 0;                 // an unticked today does not break a run yet
  }
  return { now: run, best };
}
function rate(h, from, to) {
  let due = 0, done = 0;
  for (let k = from; k <= to; k = shift(k,1)) if (isDue(h,k) && (k !== today || isDone(h,k))) { due++; if (isDone(h,k)) done++; }
  return { due, done };
}
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const schedule = days => days.length === 7 ? 'Every day'
  : days.join() === '1,2,3,4,5' ? 'Weekdays'
  : WEEK.filter(d => days.includes(d)).map(d => DAY_NAMES[d]).join(', ');

/* ---------- render ---------- */
function renderLevel(animate) {
  const { due, done } = tally(selected);
  const isToday = selected === today;
  $('dayTitle').textContent = isToday ? 'Today' : fmt(selected, { weekday:'long', day:'numeric', month:'short' });
  const num = $('doneNum');
  if (animate && lastDone !== done && !reduced.matches) {
    const from = done > lastDone ? '60%' : '-60%';
    num.animate([{ transform:`translateY(${from})`, opacity:0 }, { transform:'none', opacity:1 }], { duration:300, easing:'cubic-bezier(.2,0,0,1)' });
  }
  num.textContent = done; lastDone = done;
  $('dueNum').textContent = due;
  // bubble: far left with nothing done, between the lines when all is done
  const bubble = $('bubble');
  const travel = bubble.parentElement.clientWidth / 2 - 50;
  const off = due ? 1 - done / due : 0;
  bubble.style.transform = `translateX(${-off * travel}px)`;
  lastDue = due;
  const left = due - done;
  $('levelNote').textContent = !due ? 'Nothing scheduled.'
    : !left ? 'Level. Everything is done.'
    : isToday ? `${plural(left,'habit')} to go before it sits level.`
    : `${plural(left,'habit')} not ticked.`;
}

const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
function renderList(drawId) {
  const list = $('habitList');
  const due = dueOn(selected);
  if (!due.some(h => h.id === activeId)) activeId = due[0]?.id ?? null;
  list.replaceChildren(...due.map(h => {
    const done = isDone(h, selected);
    const li = el('li','habit');
    const b = el('button','tick' + (h.id === drawId ? ' draw' : ''));
    b.type = 'button'; b.dataset.id = h.id; b.setAttribute('aria-pressed', done);
    b.tabIndex = h.id === activeId ? 0 : -1;
    const box = el('span','box'); box.innerHTML = CHECK;
    const text = el('span');
    const s = streaks(h);
    text.append(el('span','name',h.name), el('span','meta',`${schedule(h.days)} · ${s.now ? s.now + ' in a row' : 'no streak yet'}`));
    const week = el('span','week'); week.setAttribute('aria-hidden','true');
    for (let i = 6; i >= 0; i--) { const k = shift(selected,-i); week.append(el('i', !isDue(h,k) ? 'off' : isDone(h,k) ? 'on' : '')); }
    week.title = '7 days up to this one';
    b.append(box, text, week);
    const rm = el('button','remove','×');
    rm.type = 'button'; rm.dataset.remove = h.id; rm.tabIndex = b.tabIndex;
    rm.setAttribute('aria-label', `Remove ${h.name}`); rm.title = 'Remove habit';
    li.append(b, rm);
    return li;
  }));
  const rest = state.habits.filter(h => !isDue(h, selected));
  $('restNote').hidden = !rest.length;
  $('restNote').textContent = 'Not scheduled this day: ' + rest.map(h => h.name).join(', ');
  $('emptyState').hidden = state.habits.length > 0;
  $('listTitle').textContent = selected === today ? 'Habits for today' : `Habits for ${fmt(selected,{ day:'numeric', month:'long' })}`;
  $('backToday').hidden = selected === today;
}

function renderStreaks() {
  const from = shift(today,-29);
  $('streakRows').replaceChildren(...state.habits.map(h => {
    const tr = el('tr'), s = streaks(h), r = rate(h, from, today);
    const th = el('th', null, h.name); th.scope = 'row';
    const td = el('td'), wrap = el('div','rate'), bar = el('div','bar'), fill = el('i');
    const pct = r.due ? Math.round(r.done / r.due * 100) : null;
    fill.style.width = (pct ?? 0) + '%'; bar.append(fill); bar.setAttribute('aria-hidden','true');
    wrap.append(bar, el('span', null, pct == null ? 'New' : pct + '%')); td.append(wrap);
    tr.append(th, el('td','num',s.now), el('td','num best',s.best), td);
    return tr;
  }));
  document.querySelector('.streaks table').hidden = !state.habits.length;
  $('streakEmpty').hidden = state.habits.length > 0;
}

function renderMonth() {
  const from = shift(today,-29);
  $('monthRange').textContent = `${fmt(from,{day:'numeric',month:'short'})} to ${fmt(today,{day:'numeric',month:'short'})}`;
  const sum = (a,b) => state.habits.reduce((t,h) => { const r = rate(h,a,b); return { due:t.due+r.due, done:t.done+r.done }; }, { due:0, done:0 });
  const now = sum(from, today), before = sum(shift(today,-59), shift(today,-30));
  const pct = x => x.due ? Math.round(x.done / x.due * 100) : null;
  $('statRate').textContent = pct(now) == null ? '–' : pct(now) + '%';
  const delta = pct(now) != null && pct(before) != null ? pct(now) - pct(before) : null;
  $('statDelta').textContent = delta == null ? 'no earlier data' : delta === 0 ? 'same as the 30 before' : `${delta > 0 ? 'up' : 'down'} ${plural(Math.abs(delta),'point')} on the 30 before`;

  const byWeekday = {}; let full = 0; const cells = [];
  const focusKey = selected >= from ? selected : today;
  for (let i = 0; i < (dateOf(from).getDay() + 6) % 7; i++) cells.push(el('span'));
  for (let k = from; k <= today; k = shift(k,1)) {
    const { due, done } = tally(k);
    if (due && done === due) full++;
    if (due && (k !== today || done === due)) { const w = byWeekday[dateOf(k).getDay()] ||= [0,0]; w[0] += done; w[1] += due; }
    const b = el('button','day' + (due && done === due ? ' full' : ''));
    b.type = 'button'; b.dataset.day = k; b.tabIndex = k === focusKey ? 0 : -1;
    b.setAttribute('aria-pressed', k === selected);
    if (k === today) b.setAttribute('aria-current','date');
    const label = `${fmt(k,{weekday:'long',day:'numeric',month:'long'})}: ${due ? `${done} of ${due} done` : 'nothing scheduled'}`;
    b.setAttribute('aria-label', label); b.title = label;
    const well = el('span','well'), fill = el('i');
    fill.style.height = (due ? done / due * 100 : 0) + '%';
    if (!done) fill.hidden = true;
    well.append(fill);
    b.append(el('span','n',dateOf(k).getDate()), well);
    cells.push(b);
  }
  $('cal').replaceChildren(...cells);
  $('statFull').textContent = full;
  const top = Object.entries(byWeekday).sort((a,b) => b[1][0]/b[1][1] - a[1][0]/a[1][1])[0];
  $('statBest').textContent = top && top[1][0] ? DAY_NAMES[top[0]] : '–';
  $('statBestSub').textContent = top && top[1][0] ? `${Math.round(top[1][0]/top[1][1]*100)}% done` : 'no ticks yet';
}

function render({ animate = false, drawId = null } = {}) {
  renderLevel(animate); renderList(drawId); renderStreaks(); renderMonth();
}

/* ---------- toast with undo ---------- */
let undo = null, timer = 0, remaining = 0, started = 0;
function toast(text, fn) {
  undo = fn;
  $('toastText').textContent = text;
  $('toast').hidden = false;
  remaining = 6000; resume();
}
function resume() { clearTimeout(timer); if (!$('toast').hidden) { started = Date.now(); timer = setTimeout(hideToast, remaining); } }
function pause() { clearTimeout(timer); remaining = Math.max(1500, remaining - (Date.now() - started)); }
function hideToast() { clearTimeout(timer); $('toast').hidden = true; undo = null; }
function runUndo() { if (!undo) return; const fn = undo; hideToast(); fn(); save(); render(); focusActive(); }
['pointerenter','focusin'].forEach(e => $('toast').addEventListener(e, pause));
['pointerleave','focusout'].forEach(e => $('toast').addEventListener(e, resume));
$('undoBtn').onclick = runUndo;
$('toastClose').onclick = () => { hideToast(); focusActive(); };

const focusActive = () => (document.querySelector('.tick[tabindex="0"]') || $('addBtn')).focus();

/* ---------- list ---------- */
$('habitList').addEventListener('click', e => {
  const tick = e.target.closest('.tick'), rm = e.target.closest('.remove');
  if (tick) {
    const id = tick.dataset.id, days = state.done[id] ||= {};
    activeId = id;
    if (days[selected]) delete days[selected]; else days[selected] = 1;
    save();
    // detail 0 = keyboard: no tick animation on repeated key presses
    render({ animate:true, drawId: days[selected] && e.detail ? id : null });
    document.querySelector(`.tick[data-id="${CSS.escape(id)}"]`).focus({ preventScroll:true });
  } else if (rm) {
    const i = state.habits.findIndex(h => h.id === rm.dataset.remove);
    const [habit] = state.habits.splice(i,1);
    save(); render(); focusActive();
    toast(`Removed “${habit.name}”`, () => state.habits.splice(i,0,habit));
  }
});
function rove(e, items, step) {
  const i = items.indexOf(e.target);
  if (i < 0) return null;
  const n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length-1 : e.key in step ? i + step[e.key] : null;
  if (n == null) return null;
  e.preventDefault();
  const next = items[Math.max(0, Math.min(items.length-1, n))];
  items[i].tabIndex = -1; next.tabIndex = 0; next.focus();
  return next;
}
$('habitList').addEventListener('keydown', e => rove(e, [...document.querySelectorAll('.tick')], { ArrowUp:-1, ArrowDown:1 }));
$('habitList').addEventListener('focusin', e => {
  const row = e.target.closest('.habit'); if (!row) return;
  activeId = row.firstChild.dataset.id;
  document.querySelectorAll('.habit').forEach(li => [...li.children].forEach(b => b.tabIndex = li === row ? 0 : -1));
});

/* ---------- calendar ---------- */
function pick(k) {
  selected = k; render({ animate:true });
  document.querySelector(`.day[data-day="${k}"]`)?.focus({ preventScroll:true });
}
$('cal').addEventListener('click', e => {
  const d = e.target.closest('.day'); if (!d) return;
  pick(d.dataset.day);
  if (matchMedia('(max-width: 900px)').matches) document.querySelector('.level').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' });
});
$('cal').addEventListener('keydown', e => rove(e, [...document.querySelectorAll('.day')], { ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7 }));
$('backToday').onclick = () => { selected = today; render({ animate:true }); focusActive(); };

/* ---------- new habit ---------- */
const dialog = $('addDialog'), nameInput = $('nameInput');
let opener = null, picked = new Set();
$('dayPicker').append(...WEEK.map(d => {
  const b = el('button', null, DAY_NAMES[d]); b.type = 'button'; b.dataset.d = d;
  b.onclick = () => { picked.has(d) ? picked.delete(d) : picked.add(d); b.setAttribute('aria-pressed', picked.has(d)); };
  return b;
}));
function openAdd(e) {
  opener = e.currentTarget;
  $('addForm').reset(); $('formError').textContent = ''; nameInput.removeAttribute('aria-invalid');
  picked = new Set(WEEK);
  [...$('dayPicker').children].forEach(b => b.setAttribute('aria-pressed','true'));
  dialog.showModal(); nameInput.focus();
}
$('addBtn').onclick = openAdd;
document.querySelector('[data-add]').onclick = openAdd;
$('cancelAdd').onclick = () => dialog.close();
dialog.addEventListener('close', () => (opener && opener.offsetParent ? opener : $('addBtn')).focus());
$('addForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const problem = !name ? 'Give the habit a name, such as “Water the plants”.'
    : state.habits.some(h => h.name.toLowerCase() === name.toLowerCase()) ? 'You already have a habit with this name. Choose another.'
    : !picked.size ? 'Pick at least one day.' : '';
  $('formError').textContent = problem;
  if (problem) { nameInput.setAttribute('aria-invalid', !name || picked.size > 0); (picked.size ? nameInput : $('dayPicker').firstChild).focus(); return; }
  const habit = { id: 'h' + Date.now().toString(36), name, days: [...picked].sort(), created: today };
  state.habits.push(habit); selected = today; activeId = habit.id;
  save(); render(); dialog.close();
  if (isDue(habit, today)) focusActive();
  else toast(`Added “${name}”. It first shows on its next scheduled day.`, () => state.habits = state.habits.filter(h => h !== habit));
});

$('resetBtn').onclick = () => {
  const old = state;
  state = sample(); selected = today; save(); render();
  toast('Sample data restored', () => state = old);
};

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && undo && !dialog.open && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); runUndo(); }
});

function labelToday() { $('todayLabel').textContent = fmt(today, { weekday:'short', day:'numeric', month:'short' }); }
// a page left open overnight moves to the new day
document.addEventListener('visibilitychange', () => {
  const k = keyOf(new Date());
  if (!document.hidden && k !== today) { today = selected = k; labelToday(); render(); }
});
addEventListener('resize', () => renderLevel(false));

state = load(); save(); labelToday(); render();
})();
