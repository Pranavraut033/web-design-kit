const $ = id => document.getElementById(id);
const STORE = 'evenly-v1';
let today = addDays(new Date(), 0);
let habits = load();
let selected = null; // date key picked in the month view

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (Array.isArray(saved) && saved.every(h => h.id && h.days && h.done)) return saved;
  } catch {}
  return sample(today);
}
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(habits)); } catch {}
}
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const fmt = (d, o) => d.toLocaleDateString('en-GB', o);
const streakText = h => {
  const n = currentStreak(h, today);
  return n ? `${n} in a row` : 'No streak yet';
};
const schedule = h => h.days.length === 7 ? 'Every day' : h.days.map(n => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][n]).join(', ');

function render() {
  const t = dayTally(habits, today);
  $('date').textContent = fmt(today, { weekday: 'long', day: 'numeric', month: 'long' });
  const left = t.total - t.done;
  $('summary').textContent = !t.total ? 'Nothing scheduled today.' :
    left ? `${t.done} of ${t.total} done. ${left} to go.` : `All ${t.total} done for today.`;
  const meter = $('meter');
  meter.setAttribute('aria-valuemax', t.total);
  meter.setAttribute('aria-valuenow', t.done);
  meter.replaceChildren(...t.list.map((_, i) => el('i', { className: i < t.done ? 'on' : '' })));

  $('habits').replaceChildren(...t.list.map(h => {
    const box = el('input', { type: 'checkbox', id: h.id, checked: !!h.done[key(today)] });
    box.onchange = () => {
      if (box.checked) h.done[key(today)] = true; else delete h.done[key(today)];
      save(); render(); $(h.id).focus();
    };
    return el('li', {}, el('label', { className: 'habit' }, box,
      el('span', {}, el('b', { textContent: h.name }), el('small', { textContent: `${schedule(h)} · ${streakText(h)}` }))));
  }));
  const rest = habits.filter(h => !due(h, today));
  $('resting').textContent = rest.length ? `Not scheduled today: ${rest.map(h => h.name).join(', ')}.` : '';

  $('streaks').replaceChildren(...[...habits]
    .sort((a, b) => currentStreak(b, today) - currentStreak(a, today))
    .map(h => el('tr', {}, el('th', { scope: 'row', textContent: h.name }),
      el('td', { textContent: currentStreak(h, today) }),
      el('td', { textContent: bestStreak(h, today) }))));

  renderMonth();
}

function renderMonth() {
  const filter = $('filter'), choice = filter.value;
  filter.replaceChildren(el('option', { value: '', textContent: 'All habits' }),
    ...habits.map(h => el('option', { value: h.id, textContent: h.name })));
  filter.value = choice;
  if (filter.selectedIndex < 0) filter.value = '';
  const shown = filter.value ? habits.filter(h => h.id === filter.value) : habits;

  const days = Array.from({ length: 30 }, (_, i) => addDays(today, i - 29));
  const tallies = days.map(d => dayTally(shown, d));
  const done = tallies.reduce((s, t) => s + t.done, 0);
  const total = tallies.reduce((s, t) => s + t.total, 0);
  const full = tallies.filter(t => t.total && t.done === t.total).length;
  $('stats').replaceChildren(...[
    ['Completion', total ? Math.round(done / total * 100) + '%' : '–'],
    ['Check-ins', `${done} of ${total}`],
    ['Full days', full],
  ].map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));

  // Columns run Monday to Sunday.
  $('weekdays').replaceChildren(...['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(w => el('span', { textContent: w })));
  const blanks = Array.from({ length: (days[0].getDay() + 6) % 7 }, () => el('span'));
  $('cal').replaceChildren(...blanks, ...days.map((d, i) => {
    const t = tallies[i], k = key(d);
    const label = `${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}: ${t.total ? `${t.done} of ${t.total} done` : 'nothing scheduled'}`;
    const b = el('button', { type: 'button', title: label, className: i === 29 ? 'now' : '' }, el('span', { textContent: d.getDate() }));
    b.style.setProperty('--p', t.total ? t.done / t.total : 0);
    b.dataset.key = k;
    b.setAttribute('aria-label', label);
    b.setAttribute('aria-pressed', k === selected);
    b.onclick = () => { selected = k; renderMonth(); $('cal').querySelector(`[data-key="${k}"]`).focus(); };
    return b;
  }));

  const i = days.findIndex(d => key(d) === selected);
  if (i < 0) return;
  const t = tallies[i];
  const names = ok => t.list.filter(h => !!h.done[selected] === ok).map(h => h.name).join(', ') || 'none';
  $('detail').textContent = `${fmt(days[i], { day: 'numeric', month: 'long' })}. Done: ${names(true)}. ${i === 29 ? 'Still open' : 'Missed'}: ${names(false)}.`;
}

$('filter').onchange = renderMonth;
$('add').onsubmit = e => {
  e.preventDefault();
  const name = $('name').value.trim();
  if (!name) return;
  habits.push({ id: 'h' + Date.now(), name, days: [0, 1, 2, 3, 4, 5, 6], since: key(today), done: {} });
  $('name').value = '';
  save(); render();
};
$('reset').onclick = () => {
  if (!confirm('Replace your ticks and added habits with the sample data?')) return;
  habits = sample(today); selected = null;
  $('detail').textContent = 'Select a day to see what was done.';
  save(); render();
};
// Roll over to a new day if the tab is left open past midnight.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && key(new Date()) !== key(today)) { today = addDays(new Date(), 0); render(); }
});
render();
