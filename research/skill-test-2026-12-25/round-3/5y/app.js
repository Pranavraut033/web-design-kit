const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

// Sample team. "key" means they hold keys and can open the cafe.
const STAFF = [
  {id:'priya', name:'Priya', roles:['Bar','Floor'],     max:40, key:true},
  {id:'tom',   name:'Tom',   roles:['Kitchen'],         max:40},
  {id:'amara', name:'Amara', roles:['Bar'],             max:32, key:true},
  {id:'jonah', name:'Jonah', roles:['Floor','Bar'],     max:24},
  {id:'mei',   name:'Mei',   roles:['Kitchen','Floor'], max:32},
  {id:'sam',   name:'Sam',   roles:['Floor'],           max:16},
  {id:'luis',  name:'Luis',  roles:['Kitchen','Bar'],   max:36, key:true},
  {id:'ella',  name:'Ella',  roles:['Floor','Bar'],     max:20},
];
const byId = id => STAFF.find(p => p.id === id);

function sampleWeek() {
  const slots = [
    {role:'Bar', start:'07:00', end:'15:00', opens:true},
    {role:'Bar', start:'10:00', end:'17:30'},
    {role:'Kitchen', start:'07:30', end:'15:30'},
    {role:'Floor', start:'09:00', end:'15:00'},
    {role:'Floor', start:'11:00', end:'17:00'}, // weekends only
  ];
  const plan = [
    ['priya','amara','tom','jonah'],
    ['priya','ella','tom','mei'],
    ['luis','priya','tom','mei'],
    ['amara','luis','mei',null],
    ['amara',null,'luis','ella'],
    [null,'jonah','tom','sam','mei'],
    ['amara','jonah',null,'sam','ella'],
  ];
  return {
    shifts: plan.flatMap((day, d) => day.map((who, i) => ({id:`${d}-${i}`, day:d, who, ...slots[i]}))),
    off: {
      priya:{6:'Day off'}, tom:{3:'Holiday',4:'Holiday'}, amara:{1:'Unavailable',2:'Unavailable'},
      jonah:{4:'Sick'}, mei:{0:'Unavailable'}, sam:{0:'Unavailable',1:'Unavailable',2:'Unavailable'},
      luis:{5:'Holiday',6:'Holiday'}, ella:{2:'Unavailable'},
    },
  };
}

// ---- dates and storage ----
const now = new Date();
const todayIndex = (now.getDay() + 6) % 7;
const dates = DAYS.map((_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayIndex + i));
const fmt = d => d.toLocaleDateString('en-GB', {day:'numeric', month:'short'});
const STORE = 'rota:' + dates[0].toDateString();

function load() {
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && s.shifts && s.off) return s; } catch {}
  return sampleWeek();
}
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} }

let state = load();
let previous = null;
let selectedDay = todayIndex;
let openShift = null;

// ---- rules ----
const mins = t => Number(t.slice(0,2)) * 60 + Number(t.slice(3));
// Shifts over 6 hours include an unpaid half-hour break.
const paid = s => { const h = (mins(s.end) - mins(s.start)) / 60; return h > 6 ? h - .5 : h; };
const hours = id => state.shifts.filter(s => s.who === id).reduce((t, s) => t + paid(s), 0);
const offOn = (id, d) => state.off[id]?.[d];
const gaps = () => state.shifts.filter(s => !s.who).sort((a,b) => a.day - b.day || mins(a.start) - mins(b.start));

// Why this person cannot take this shift, or '' if they can.
function blocker(p, s) {
  if (offOn(p.id, s.day)) return offOn(p.id, s.day);
  if (state.shifts.some(x => x.who === p.id && x.day === s.day)) return 'Already working';
  if (!p.roles.includes(s.role)) return `Not trained: ${s.role.toLowerCase()}`;
  if (s.opens && !p.key) return 'No keys to open';
  return '';
}
function candidates(s) {
  return STAFF.filter(p => p.id !== s.who && !blocker(p, s))
    .map(p => ({p, after: hours(p.id) + paid(s)}))
    .sort((a,b) => (a.after > a.p.max) - (b.after > b.p.max) || (b.p.max - b.after) - (a.p.max - a.after));
}

// ---- rendering ----
const $ = q => document.querySelector(q);
const span = s => `${s.start}–${s.end}`;
const roleText = s => s.opens ? `${s.role}, opens` : s.role;
const when = s => `${DAYS[s.day]} ${fmt(dates[s.day])}`;

function shiftButton(s, withName) {
  const who = s.who ? byId(s.who).name : 'Needs someone';
  return `<button type="button" class="${s.who ? 'shift' : 'gap'} ${s.role}" data-shift="${s.id}"
    aria-label="${who}, ${when(s)}, ${span(s)}, ${roleText(s)}">
    ${withName ? `<b>${who}</b>` : ''}<span class="time">${span(s)}</span><span class="role">${roleText(s)}</span></button>`;
}

function render() {
  const open = gaps();
  $('#week').textContent = `Week of ${fmt(dates[0])} to ${fmt(dates[6])} ${dates[6].getFullYear()}`;
  // A shift on a day that has gone can't be filled any more, so it isn't counted as waiting.
  const waiting = open.filter(s => s.day >= todayIndex).length;
  const missed = open.length - waiting;
  $('#todo-h').textContent = (waiting ? `${waiting} shift${waiting > 1 ? 's' : ''} still need${waiting > 1 ? '' : 's'} someone`
    : missed ? 'Nothing left to fill' : 'Every shift is covered') + (missed ? ` (${missed} earlier with nobody recorded)` : '');
  $('#todo-h').className = waiting ? '' : 'done';
  open.sort((a,b) => (a.day < todayIndex) - (b.day < todayIndex));
  $('#gaps').innerHTML = open.map(s => `<li><button type="button" data-shift="${s.id}">
    <b>${when(s)}${s.day < todayIndex ? ' (past)' : ''}</b>${span(s)}, ${roleText(s)}</button></li>`).join('');

  const cls = d => d === todayIndex ? ' class="today"' : '';
  $('#grid').innerHTML = `<thead><tr><th scope="col">Staff<small>hours / limit</small></th>${DAYS.map((n,d) =>
      `<th scope="col"${cls(d)}>${n.slice(0,3)} ${dates[d].getDate()}<small>${d === todayIndex ? 'Today' : '&nbsp;'}</small></th>`).join('')}</tr></thead>
    <tbody><tr class="gaprow"><th scope="row">To fill</th>${DAYS.map((_,d) =>
      `<td${cls(d)}>${open.filter(s => s.day === d).map(s => shiftButton(s)).join('')}</td>`).join('')}</tr>
    ${STAFF.map(p => `<tr><th scope="row">${p.name}<small class="${hours(p.id) > p.max ? 'over' : ''}">${hours(p.id)} / ${p.max} h</small></th>${DAYS.map((_,d) => {
      const s = state.shifts.find(x => x.who === p.id && x.day === d);
      if (s) return `<td${cls(d)}>${shiftButton(s)}</td>`;
      return offOn(p.id, d) ? `<td class="off">${offOn(p.id, d)}</td>` : `<td${cls(d)}></td>`;
    }).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">On shift</th>${DAYS.map((_,d) => {
      const all = state.shifts.filter(s => s.day === d);
      return `<td${cls(d)}>${all.filter(s => s.who).length} of ${all.length}</td>`;
    }).join('')}</tr></tfoot>`;

  $('#days').innerHTML = DAYS.map((n,d) => {
    const g = open.filter(s => s.day === d).length;
    return `<button type="button" data-day="${d}" aria-pressed="${d === selectedDay}" class="${g ? 'has' : ''}" aria-label="${n}${g ? `, ${g} to fill` : ''}">
      ${n.slice(0,3)}<br>${dates[d].getDate()}<em>${g ? `${g} gap` : ''}</em></button>`;
  }).join('');

  const today = state.shifts.filter(s => s.day === selectedDay).sort((a,b) => !!a.who - !!b.who || mins(a.start) - mins(b.start));
  const out = STAFF.filter(p => offOn(p.id, selectedDay));
  $('#day').innerHTML = `<h3>${DAYS[selectedDay]} ${fmt(dates[selectedDay])}</h3>
    <ul>${today.map(s => `<li>${shiftButton(s, true)}</li>`).join('')}</ul>
    <h3>Off</h3><p>${out.map(p => `${p.name} (${offOn(p.id, selectedDay).toLowerCase()})`).join(', ') || 'Nobody is marked off.'}</p>`;

  $('#away').innerHTML = STAFF.filter(p => Object.keys(state.off[p.id] || {}).length).map(p => {
    const kinds = {};
    Object.entries(state.off[p.id]).forEach(([d, k]) => (kinds[k] ||= []).push(DAYS[d].slice(0,3)));
    return `<li><b>${p.name}</b>: ${Object.entries(kinds).map(([k, ds]) => `${k.toLowerCase()} ${ds.join(', ')}`).join('; ')}</li>`;
  }).join('') || '<li>Nobody is away.</li>';
}

function renderSheet() {
  const s = state.shifts.find(x => x.id === openShift);
  const can = candidates(s);
  const cannot = STAFF.filter(p => p.id !== s.who && blocker(p, s));
  const current = s.who && byId(s.who);
  $('#sheet').innerHTML = `<div class="sheet">
    <header><div><h2 id="sheet-h">${current ? `${current.name}'s shift` : 'Who can cover this?'}</h2>
      <p>${when(s)}<br>${span(s)}, ${roleText(s)}, ${paid(s)} paid hours</p></div>
      <button type="button" data-act="close">Close</button></header>
    ${current ? `<div class="actions"><button type="button" data-act="sick">${current.name} is sick</button>
      <button type="button" data-act="unassign">Take ${current.name} off this shift</button></div>` : ''}
    <h3>${current ? 'Give it to someone else' : 'Free and trained'}</h3>
    ${can.length ? `<ul>${can.map(({p, after}) => `<li><button type="button" class="person" data-assign="${p.id}">
      <span><b>${p.name}</b></span><span class="${after > p.max ? 'over' : ''}">${after > p.max ? `${after - p.max} h over limit<br>` : ''}${after} of ${p.max} h after this</span></button></li>`).join('')}</ul>`
      : '<p>Nobody is free and trained for this shift. Free someone from another shift that day, or ask for outside cover.</p>'}
    ${cannot.length ? `<h3>Can't take it</h3>${cannot.map(p => `<p class="no"><span>${p.name}</span><span>${blocker(p, s)}</span></p>`).join('')}` : ''}
  </div>`;
}

// ---- changes ----
let toastTimer;
function toast(message, undoable) {
  $('#toast').innerHTML = `<div><span>${message}</span>${undoable ? '<button type="button" data-act="undo">Undo</button>' : ''}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').innerHTML = '', 8000);
}
function change(message, edit) {
  previous = JSON.stringify(state);
  edit();
  save();
  if ($('#sheet').open) $('#sheet').close();
  render();
  toast(message, true);
}

document.addEventListener('click', e => {
  if (e.target === $('#sheet')) return $('#sheet').close(); // backdrop
  const el = e.target.closest('button');
  if (!el) return;
  const {shift, day, assign, act} = el.dataset;
  const s = state.shifts.find(x => x.id === openShift);
  if (shift) { openShift = shift; renderSheet(); $('#sheet').showModal(); }
  else if (day) { selectedDay = Number(day); render(); $(`[data-day="${day}"]`)?.focus(); }
  else if (assign) change(`${byId(assign).name} is on ${DAYS[s.day]}, ${span(s)}`, () => s.who = assign);
  else if (act === 'unassign') change(`${DAYS[s.day]} ${span(s)} needs someone`, () => s.who = null);
  else if (act === 'sick') change(`${byId(s.who).name} marked sick for ${DAYS[s.day]}`, () => {
    (state.off[s.who] ||= {})[s.day] = 'Sick';
    s.who = null;
  });
  else if (act === 'close') $('#sheet').close();
  else if (act === 'print') window.print();
  else if (act === 'reset') change('Week reset to the sample rota', () => state = sampleWeek());
  else if (act === 'undo' && previous) {
    state = JSON.parse(previous); previous = null;
    save(); render(); toast('Change undone');
  }
});

render();
