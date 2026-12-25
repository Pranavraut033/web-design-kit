const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(.2, 0, 0, 1)';
const board = $('#board'), jobSheet = $('#job'), newSheet = $('#new'), menu = $('#menu');

/* ---------- jobs ---------- */

const STORE = `benchrest.jobs:${location.pathname}`;
let jobs = load();
let openId = null;      // job shown in the sheet
let current = null;     // job that holds the board's tab stop
let byKeyboard = false; // keyboard actions are not animated

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (Array.isArray(saved) && saved.every(j => [j.work, j.parts, j.notes].every(Array.isArray))) return saved;
  } catch { /* fall through to the sample */ }
  return sampleJobs();
}

function save() {
  try { localStorage.setItem(STORE, JSON.stringify(jobs)); $('#unsaved').hidden = true; }
  catch { $('#unsaved').hidden = false; }
}

const find = id => jobs.find(j => j.id === Number(id));
const stageName = id => STAGES.find(s => s.id === id).name;
const onBoard = j => STAGES.some(s => s.id === j.stage);
const daysOver = j => (onBoard(j) && j.stage !== 'ready' ? Math.max(0, Day.gap(Day.today(), j.due)) : 0);
const missing = j => j.parts.filter(p => p.state !== 'here');
const marks = j => j.work.filter(w => !w.done).map(w => Bikes.zoneOf(w.text)).filter(Boolean);
const byPromise = (a, b) => a.due.localeCompare(b.due) || a.id - b.id;
const inStage = id => jobs.filter(j => j.stage === id).sort(byPromise);

/* ---------- pieces ---------- */

const patch = j => `<span class="patch">${icon('late')}${plural(daysOver(j), 'day')} overdue</span>`;

function promise(j) {
  if (j.stage === 'ready') return `<span class="when">Ready since ${Day.near(j.since)}</span>`;
  if (daysOver(j)) return patch(j);
  if (j.due === Day.today()) return '<span class="tag-today">Promised today</span>';
  return `<span class="when">Promised ${Day.near(j.due)}</span>`;
}

const moveButton = j => `<button type="button" class="btn btn-quiet" data-act="move" aria-haspopup="menu" aria-label="Move ${j.id} ${esc(j.bike)}">Move${icon('move')}</button>`;

const openButton = j => `<button type="button" class="open" data-act="open" aria-describedby="keys">${esc(j.bike)}</button>`;

function row(j) {
  const actions = j.stage === 'ready'
    ? `<button type="button" class="btn btn-quiet" data-act="collected" aria-label="${j.id} ${esc(j.bike)} collected">${icon('check')}Collected</button>${moveButton(j)}`
    : moveButton(j);
  return `<li class="job" data-job="${j.id}">
    <div class="job-top">
      ${Bikes.draw(j.type, j.paint)}
      <div class="job-who"><h3>${openButton(j)}</h3><p>${esc(j.customer)}</p></div>
      <span class="num"><span class="sr-only">Job </span>${j.id}</span>
    </div>
    ${j.stage === 'parts' ? awaited(j) : j.stage === 'ready' ? `<p class="job-line job-phone">${icon('phone')}${esc(j.phone || 'No phone number')}${promise(j)}</p>`
      : `<p class="job-line">${esc(j.work.map((w, i) => (i ? w.text[0].toLowerCase() + w.text.slice(1) : w.text)).join(', '))}</p>`}
    <div class="job-foot">${j.stage === 'ready' ? '' : promise(j)}<span class="job-acts">${actions}</span></div>
  </li>`;
}

/* In this column the part is the news, so it replaces the list of work. */
function awaited(j) {
  const out = missing(j);
  if (!j.parts.length) return '<p class="job-line job-note">No part written down yet. <button type="button" class="link" data-act="addpart">Add it</button></p>';
  if (!out.length) return '<p class="job-line job-note">All the parts are here. <button type="button" class="link" data-act="tostand">Put it on the stand</button></p>';
  const lands = out.map(p => p.eta).filter(Boolean).sort().pop();
  const slip = lands && !daysOver(j) ? Day.gap(lands, j.due) : 0;
  return `<ul class="awaited">${out.map(p => `<li><span><strong>${esc(p.name)}</strong><br>${partWhen(p)}</span>
      <button type="button" class="btn btn-quiet" data-act="arrived" data-part="${j.parts.indexOf(p)}" aria-label="${esc(p.name)} has arrived">${icon('check')}Arrived</button></li>`).join('')}</ul>
    ${slip > 0 ? `<p class="job-line job-slip">${icon('alert')}Comes ${plural(slip, 'day')} after you promised the bike</p>` : ''}`;
}

function partWhen(p) {
  if (p.state === 'order') return 'Not ordered yet';
  if (!p.eta) return 'Ordered, no date given';
  return Day.gap(p.eta, Day.today()) < 0 ? `Should have come ${Day.near(p.eta)}` : `Due ${Day.near(p.eta)}`;
}

function standCard(j) {
  const left = j.work.filter(w => !w.done).length, note = j.notes.at(-1);
  return `<li class="job job-stand" data-job="${j.id}">
    <div class="stand-head">
      <div><h3>${openButton(j)}</h3><p>${esc(j.customer)}</p></div>
      <span class="num"><span class="sr-only">Job </span>${j.id}</span>
    </div>
    <div class="stand-body">
      ${Bikes.draw(j.type, j.paint, { stand: true, marks: marks(j) })}
      <div class="stand-work"><p class="stand-left">${!j.work.length ? 'No work listed' : left ? `${left} of ${j.work.length} left` : 'All done'}</p>${checks(j)}</div>
    </div>
    ${note ? `<p class="stand-note"><time datetime="${note.on}">${Day.short(note.on)}</time> ${esc(note.text)}</p>` : ''}
    <div class="job-foot">${promise(j)}<span class="job-acts">
      <button type="button" class="btn ${left ? 'btn-line' : 'btn-chalk'}" data-act="toready">Ready to collect</button>
      <button type="button" class="btn btn-line" data-act="move" aria-haspopup="menu" aria-label="Move ${j.id} ${esc(j.bike)}">Move${icon('move')}</button></span></div>
  </li>`;
}

const checks = j => `<ul class="checks">${j.work.map((w, i) => `<li><label class="check"><input type="checkbox" data-act="tick" data-work="${i}"${w.done ? ' checked' : ''}><span>${esc(w.text)}</span></label></li>`).join('')}</ul>`;

function empty(stage) {
  const next = inStage('waiting')[0];
  const text = {
    waiting: 'No bikes waiting. New jobs land here.',
    parts: 'Nothing is held up by a part.',
    ready: 'No bikes to hand back yet.',
    stand: next ? `Nothing on the stand. ${esc(next.bike)} is next, it is promised first.` : 'Nothing on the stand.',
  }[stage];
  const act = stage === 'stand' && next ? `<button type="button" class="btn btn-chalk" data-next="${next.id}">Put ${next.id} on the stand</button>`
    : stage === 'waiting' ? '<button type="button" class="btn btn-line-dark" data-new>Add a job</button>' : '';
  return `<li class="empty"><p>${text}</p>${act}</li>`;
}

/* ---------- board ---------- */

$$('.stage', board).forEach(el => {
  el.innerHTML = `<h2 id="h-${el.dataset.stage}">${stageName(el.dataset.stage)} <span class="count"></span></h2><div class="scroller"><ul class="list"></ul><div class="after"></div></div>`;
});

function render() {
  const held = board.contains(document.activeElement) && document.activeElement.closest('[data-job]')
    ? { id: document.activeElement.closest('[data-job]').dataset.job, act: document.activeElement.dataset.act, work: document.activeElement.dataset.work } : null;

  $('#today').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  for (const el of $$('.stage', board)) {
    const list = inStage(el.dataset.stage);
    $('.count', el).textContent = list.length;
    $('.list', el).innerHTML = list.length ? list.map(el.dataset.stage === 'stand' ? standCard : row).join('') : empty(el.dataset.stage);
    el.classList.toggle('is-full', list.length > 2);
  }
  const gone = jobs.filter(j => j.stage === 'gone' && j.since === Day.today());
  const after = $('[data-stage=ready] .after'), wasOpen = $('details', after)?.open;
  after.innerHTML = gone.length ? `<details class="gone"${wasOpen ? ' open' : ''}><summary>Collected today: ${gone.length}</summary><ul>${gone.map(j =>
    `<li><span>${j.id} ${esc(j.bike)}</span><button type="button" class="link" data-back="${j.id}">Put back</button></li>`).join('')}</ul></details>` : '';

  renderLate();
  renderSwitch();
  rove();
  if (held) {
    const card = $(`[data-job="${held.id}"]`, board);
    (card && ($(`[data-act="${held.act}"]${held.work ? `[data-work="${held.work}"]` : ''}`, card) || $('.open', card)))?.focus({ preventScroll: true });
  }
}

function renderLate() {
  const late = jobs.filter(daysOver).sort(byPromise);
  $('#late').classList.toggle('is-clear', !late.length);
  $('#late').innerHTML = late.length
    ? `<h2 id="late-title">${late.length === 1 ? '1 job is' : `${late.length} jobs are`} overdue</h2><ul>${late.map(j =>
      `<li><button type="button" class="patch patch-btn" data-late="${j.id}">${icon('late')}<span>${j.id} ${esc(j.bike)}</span><b>${plural(daysOver(j), 'day')} overdue</b></button></li>`).join('')}</ul>`
    : '<h2 id="late-title">Nothing is overdue</h2>';
}

function renderSwitch() {
  const had = $('#switch').contains(document.activeElement) && document.activeElement.dataset.view;
  $('#switch').innerHTML = STAGES.map(s => {
    const list = inStage(s.id);
    return `<button type="button" data-view="${s.id}" aria-pressed="${board.dataset.view === s.id}">${s.short}<span>${list.length}</span></button>`;
  }).join('');
  if (had) $(`#switch [data-view=${had}]`).focus();
}

function show(view) { board.dataset.view = view; renderSwitch(); rove(); }

/* One tab stop for the whole board: only the current card's controls can be tabbed to. */
function rove() {
  const cards = $$('[data-job]', board), seen = cards.filter(c => c.offsetParent);
  if (!seen.some(c => c.dataset.job === String(current))) current = seen[0]?.dataset.job;
  cards.forEach(c => $$('button, input', c).forEach(b => { b.tabIndex = c.dataset.job === String(current) ? 0 : -1; }));
}

function goTo(id, { flash = false } = {}) {
  const card = $(`[data-job="${id}"]`, board);
  if (!card) return;
  current = String(id);
  rove();
  card.scrollIntoView({ block: 'nearest' });
  $('.open', card).focus({ preventScroll: true });
  if (flash) { card.classList.add('is-new'); setTimeout(() => card.classList.remove('is-new'), 1800); }
}

/* ---------- changes ---------- */

/* Re-renders, then lets every card glide from where it was. The moved card travels above the columns. */
function glide(change, movedId, from) {
  const before = new Map($$('[data-job]', board).map(c => [c.dataset.job, c.getBoundingClientRect()]));
  change();
  render();
  const moved = movedId && $(`[data-job="${movedId}"]`, board);
  if (moved) { current = String(movedId); rove(); moved.scrollIntoView({ block: 'nearest' }); }
  if (byKeyboard || !before.size) return;
  for (const card of $$('[data-job]', board)) {
    const to = card.getBoundingClientRect(), was = card === moved ? from || before.get(card.dataset.job) : before.get(card.dataset.job);
    if (!was || !was.width || !to.width) continue;
    if (calm.matches) { if (card === moved) card.animate([{ opacity: 0 }, { opacity: 1 }], 150); continue; }
    const dx = was.left - to.left, dy = was.top - to.top;
    if (!dx && !dy) continue;
    if (card !== moved) { card.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 320, easing: EASE }); continue; }
    const flyer = lifted(card, to);
    card.style.opacity = '0';
    flyer.animate([{ transform: `translate(${was.left}px, ${was.top}px)` }, { transform: `translate(${to.left}px, ${to.top}px)` }], { duration: 320, easing: EASE })
      .finished.finally(() => { flyer.remove(); card.style.opacity = ''; });
  }
}

function lifted(card, box) {
  const el = document.createElement('ul');
  el.className = `flyer${card.classList.contains('job-stand') ? ' on-tin' : ''}`;
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  el.style.width = `${box.width}px`;
  el.append(card.cloneNode(true));
  el.style.transform = `translate(${box.left}px, ${box.top}px)`;
  document.body.append(el);
  return el;
}

function move(id, stage, from) {
  const j = find(id), was = { stage: j.stage, since: j.since };
  if (j.stage === stage) return;
  const hadFocus = board.contains(document.activeElement) || document.activeElement === document.body;
  glide(() => { j.stage = stage; j.since = Day.today(); save(); }, id, from);
  if (hadFocus && !jobSheet.open) {
    if (onBoard(j) && $(`[data-job="${id}"]`, board)?.offsetParent) goTo(id, { flash: byKeyboard });
    else ($('.open[tabindex="0"]', board) || $('#add')).focus({ preventScroll: true });
  }
  if (openId === j.id && jobSheet.open) paint('head', 'stage');
  toast(stage === 'gone' ? `${j.id} ${j.bike} collected` : `${j.id} ${j.bike} moved to ${stageName(stage)}`, () => {
    glide(() => { Object.assign(j, was); save(); }, id);
    if (jobSheet.open) paint('head', 'stage'); else if (onBoard(j)) goTo(id);
  });
}

function tick(id, i, done) {
  find(id).work[i].done = done;
  save();
  render();
}

function arrived(id, i) {
  const j = find(id), p = j.parts[i], was = { ...p };
  Object.assign(p, { state: 'here', eta: '' });
  save(); render();
  if (jobSheet.open) paint('parts');
  toast(`${p.name} is here`, () => { Object.assign(p, was); save(); render(); if (jobSheet.open) paint('parts'); });
}

function remove(list, item, text, after) {
  const at = list.indexOf(item);
  list.splice(at, 1);
  save(); after();
  toast(text, () => { list.splice(at, 0, item); save(); after(); });
}

/* ---------- message with undo ---------- */

const toastEl = $('#toast'), slot = $('#toast-slot');
let undoFn = null, toastTimer = 0;

function toast(text, undo) {
  undoFn = undo;
  /* A modal sheet makes the rest of the page inert, so the message has to live inside it. */
  (document.querySelector('dialog[open]') || document.body).append(slot);
  $('#toast-text').textContent = text;
  $('#undo').hidden = !undo;
  toastEl.inert = false;
  slot.offsetWidth;
  slot.classList.add('up');
  $('#live').textContent = text + (undo ? '. Undo is available.' : '');
  wait();
}

const wait = () => { clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, undoFn ? 6000 : 4000); };

function hideToast() {
  clearTimeout(toastTimer);
  if (toastEl.contains(document.activeElement)) (jobSheet.open ? $('.sheet-close', jobSheet) : $('.open[tabindex="0"]', board))?.focus({ preventScroll: true });
  slot.classList.remove('up');
  toastEl.inert = true;
  undoFn = null;
}

function undo() {
  if (!undoFn) return;
  const fn = undoFn;
  hideToast();
  fn();
  $('#live').textContent = 'Undone';
}

$('#undo').addEventListener('click', undo);
$('#toast-close').addEventListener('click', hideToast);
for (const e of ['pointerenter', 'focusin']) toastEl.addEventListener(e, () => clearTimeout(toastTimer));
for (const e of ['pointerleave', 'focusout']) toastEl.addEventListener(e, () => slot.classList.contains('up') && wait());

/* ---------- move menu ---------- */

let menuFor = null, menuFrom = null;

function openMenu(trigger, id) {
  const j = find(id);
  menuFor = id; menuFrom = trigger;
  menu.innerHTML = STAGES.map(s => `<button type="button" role="menuitem" tabindex="-1" data-to="${s.id}"${s.id === j.stage ? ' aria-disabled="true"' : ''}>${s.name}${s.id === j.stage ? '<small>Here now</small>' : ''}</button>`).join('')
    + (j.stage === 'ready' ? '<button type="button" role="menuitem" tabindex="-1" data-to="gone">Collected</button>' : '');
  menu.classList.toggle('is-instant', byKeyboard);
  menu.showPopover();
  const t = trigger.getBoundingClientRect(), m = { w: menu.offsetWidth, h: menu.offsetHeight };
  const up = t.bottom + m.h + 12 > innerHeight && t.top > m.h + 12;
  menu.style.left = `${Math.max(8, Math.min(t.right - m.w, innerWidth - m.w - 8))}px`;
  menu.style.top = `${up ? t.top - m.h - 4 : Math.min(t.bottom + 4, innerHeight - m.h - 8)}px`;
  menu.style.transformOrigin = `right ${up ? 'bottom' : 'top'}`;
  trigger.setAttribute('aria-expanded', 'true');
  $('[data-to]:not([aria-disabled])', menu).focus();
}

menu.addEventListener('toggle', e => {
  if (e.newState === 'open') return;
  menuFrom?.removeAttribute('aria-expanded');
});
menu.addEventListener('keydown', e => {
  const items = $$('[data-to]', menu), i = items.indexOf(document.activeElement);
  const to = { ArrowDown: (i + 1) % items.length, ArrowUp: (i - 1 + items.length) % items.length, Home: 0, End: items.length - 1 }[e.key];
  if (to != null) { e.preventDefault(); items[to].focus(); }
  if (e.key === 'Tab') { e.preventDefault(); menu.hidePopover(); menuFrom.focus(); }
});
menu.addEventListener('click', e => {
  const item = e.target.closest('[data-to]');
  if (!item || item.getAttribute('aria-disabled')) return;
  menu.hidePopover();
  menuFrom.focus({ preventScroll: true });
  move(menuFor, item.dataset.to);
});

/* ---------- board events ---------- */

document.addEventListener('pointerdown', () => { byKeyboard = false; document.body.classList.remove('by-keys'); }, true);
document.addEventListener('keydown', () => { byKeyboard = true; document.body.classList.add('by-keys'); }, true);

board.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.new != null) return openNew(b);
  if (b.dataset.next) return move(b.dataset.next, 'stand');
  if (b.dataset.back) return move(b.dataset.back, 'ready');
  const id = b.closest('[data-job]')?.dataset.job;
  if (!id) return;
  const act = {
    open: () => openJob(id, b), move: () => openMenu(b, id), collected: () => move(id, 'gone'), toready: () => move(id, 'ready'), tostand: () => move(id, 'stand'),
    arrived: () => arrived(id, Number(b.dataset.part)), addpart: () => { openJob(id, b); $('[name=part]', jobSheet).focus(); },
  }[b.dataset.act];
  act?.();
});
board.addEventListener('change', e => {
  if (e.target.dataset.act === 'tick') tick(e.target.closest('[data-job]').dataset.job, Number(e.target.dataset.work), e.target.checked);
});
board.addEventListener('focusin', e => {
  const card = e.target.closest('[data-job]');
  if (card && card.dataset.job !== current) { current = card.dataset.job; rove(); }
});
board.addEventListener('keydown', e => {
  const card = e.target.closest('[data-job]');
  if (!card || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key.toLowerCase() === 'm') { e.preventDefault(); return openMenu($('[data-act=move]', card), card.dataset.job); }
  const cols = $$('.stage', board).map(s => $$('[data-job]', s).filter(c => c.offsetParent)).filter(c => c.length);
  const x = cols.findIndex(c => c.includes(card)), y = cols[x].indexOf(card);
  const next = {
    ArrowDown: () => cols[x][y + 1], ArrowUp: () => cols[x][y - 1],
    ArrowRight: () => cols[x + 1]?.[Math.min(y, cols[x + 1].length - 1)], ArrowLeft: () => cols[x - 1]?.[Math.min(y, cols[x - 1].length - 1)],
    Home: () => cols[x][0], End: () => cols[x].at(-1),
  }[e.key];
  if (!next) return;
  e.preventDefault();
  if (next()) goTo(next().dataset.job);
});
$('#late').addEventListener('click', e => { const b = e.target.closest('[data-late]'); if (b) openJob(b.dataset.late, b); });
$('#switch').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) show(b.dataset.view); });
$('#add').addEventListener('click', e => openNew(e.currentTarget));
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && undoFn && !e.target.matches('input:not([type=checkbox]), textarea')) { e.preventDefault(); undo(); }
  if (e.key === 'Escape' && slot.classList.contains('up') && !document.querySelector('dialog[open], :popover-open') && !drag) hideToast();
});

/* ---------- dragging a job to another stage (mouse and pen; touch uses the Move menu) ---------- */

let drag = null;

board.addEventListener('pointerdown', e => {
  const card = e.target.closest('[data-job]');
  if (!card || e.button || e.pointerType === 'touch' || drag || (e.target.closest('button, label') && !e.target.closest('.open'))) return;
  if (!matchMedia('(min-width: 760px)').matches) return;
  drag = { id: card.dataset.job, pointer: e.pointerId, x: e.clientX, y: e.clientY, over: null, el: null };
});
addEventListener('pointermove', e => {
  if (!drag || drag.home || e.pointerId !== drag.pointer) return;
  if (!drag.el) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
    const card = $(`[data-job="${drag.id}"]`, board), box = card.getBoundingClientRect();
    Object.assign(drag, { card, box, el: lifted(card, box), left: box.left, top: box.top });
    drag.el.classList.add('is-lifted');
    card.classList.add('is-source');
    document.body.classList.add('is-dragging');
    getSelection().removeAllRanges();
  }
  drag.left = drag.box.left + e.clientX - drag.x;
  drag.top = drag.box.top + e.clientY - drag.y;
  drag.el.style.transform = `translate(${drag.left}px, ${drag.top}px)`;
  const over = $$('.stage', board).find(s => { const r = s.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
  if (over !== drag.over) { drag.over?.classList.remove('is-over'); drag.over = over; if (over && !over.contains(drag.card)) over.classList.add('is-over'); }
});

function letGo(drop) {
  const d = drag;
  if (!d || d.home) return;
  if (!d.el) { drag = null; return; }
  d.over?.classList.remove('is-over');
  document.body.classList.remove('is-dragging');
  addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); }, { capture: true, once: true, signal: AbortSignal.timeout(50) });
  const stage = drop && d.over?.dataset.stage;
  if (stage && stage !== find(d.id).stage) {
    d.el.remove(); drag = null;
    byKeyboard = false;
    return move(d.id, stage, { left: d.left, top: d.top, width: d.box.width });
  }
  d.home = true;
  const end = d.card.getBoundingClientRect();
  d.el.classList.remove('is-lifted');
  d.el.animate([{ transform: `translate(${d.left}px, ${d.top}px)` }, { transform: `translate(${end.left}px, ${end.top}px)` }], { duration: calm.matches ? 0 : 240, easing: EASE })
    .finished.finally(() => { d.el.remove(); $$('.is-source', board).forEach(c => c.classList.remove('is-source')); drag = null; });
}
addEventListener('pointerup', e => drag?.pointer === e.pointerId && letGo(true));
addEventListener('pointercancel', () => letGo(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && drag) letGo(false); });
addEventListener('blur', () => letGo(false));
board.addEventListener('dragstart', e => e.preventDefault());

/* ---------- sheets ---------- */

function openSheet(sheet, opener) {
  sheet.opener = opener && { el: opener, job: opener.closest('[data-job]')?.dataset.job, late: opener.dataset.late };
  sheet.classList.toggle('is-instant', byKeyboard);
  if (slot.classList.contains('up')) hideToast();
  sheet.showModal();
  sheet.scrollTop = 0;
}

for (const sheet of [jobSheet, newSheet]) {
  let pressedOutside = false;
  sheet.addEventListener('pointerdown', e => { pressedOutside = e.target === sheet; });
  sheet.addEventListener('click', e => { if ((e.target === sheet && pressedOutside) || e.target.closest('.sheet-close')) sheet.close(); });
  sheet.addEventListener('close', () => {
    if (slot.parentElement === sheet) document.body.append(slot);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const o = sheet.opener || {};
    sheet.opener = null;
    if (o.el?.isConnected) o.el.focus({ preventScroll: true });
    else if (o.late && $(`[data-late="${o.late}"]`)) $(`[data-late="${o.late}"]`).focus({ preventScroll: true });
    else if (o.job && $(`[data-job="${o.job}"]`, board)) goTo(o.job);
    else $('#add').focus({ preventScroll: true });
  });
}
jobSheet.addEventListener('close', () => { openId = null; });

const closeButton = `<button type="button" class="btn-icon sheet-close" aria-label="Close">${icon('close')}</button>`;

/* ---------- one job ---------- */

function openJob(id, opener) {
  const j = find(id);
  if (!j) return;
  openId = j.id;
  jobSheet.innerHTML = `<div class="sheet-tin" data-part-of="head"></div>
    <div class="sheet-body">
      <section data-part-of="stage" aria-label="Stage and promised day"></section>
      <section data-part-of="work" aria-labelledby="t-work"></section>
      <section data-part-of="parts" aria-labelledby="t-parts"></section>
      <section data-part-of="notes" aria-labelledby="t-notes"></section>
      <button type="button" class="link link-danger" data-do="delete">Delete this job</button>
    </div>`;
  paint('head', 'stage', 'work', 'parts', 'notes');
  if (!byKeyboard && !calm.matches) $('.bike', jobSheet).classList.add('is-marking');
  openSheet(jobSheet, opener);
  history.replaceState(null, '', `#job-${j.id}`);
}

const sections = {
  head: j => `${closeButton}
    ${Bikes.draw(j.type, j.paint, { stand: j.stage === 'stand', marks: marks(j), label: `${Bikes.TYPES[j.type].label} bike, ${Bikes.PAINT[j.paint][0].toLowerCase()}` })}
    <div class="sheet-title"><p class="num">Job ${j.id}</p><h2 id="job-title">${esc(j.bike)}</h2>
      <p>${esc(j.customer)}${j.phone ? `<br><a href="tel:${esc(j.phone.replace(/\s/g, ''))}">${esc(j.phone)}</a>` : ''}</p>${j.stage === 'gone' ? '' : promise(j)}</div>`,

  stage: j => `<div class="seg" role="group" aria-label="Stage">${STAGES.map(s => `<button type="button" data-do="stage" data-to="${s.id}" aria-pressed="${s.id === j.stage}">${s.name}</button>`).join('')}</div>
    <div class="promise-row"><label for="f-due">Promised for</label><input class="field" type="date" id="f-due" value="${j.due}" required></div>`,

  work: j => `<h3 id="t-work">Work</h3>${j.work.length ? checks(j) : '<p class="none">Nothing listed yet.</p>'}
    <form class="add-line" data-add="work"><label class="sr-only" for="f-work">More work</label><input class="field" id="f-work" name="text" placeholder="Add something else to do" autocomplete="off"><button class="btn btn-line-dark">Add</button></form>`,

  parts: j => `<h3 id="t-parts">Parts</h3>${j.parts.length ? `<ul class="parts">${j.parts.map((p, i) => `<li>
      <div class="part-name"><strong>${esc(p.name)}</strong><span>${p.state === 'here' ? 'In the workshop' : partWhen(p)}</span></div>
      <select class="field" data-part="${i}" aria-label="Where is ${esc(p.name)}?">${[['here', 'Here'], ['order', 'To order'], ['ordered', 'Ordered']].map(([v, t]) => `<option value="${v}"${v === p.state ? ' selected' : ''}>${t}</option>`).join('')}</select>
      ${p.state === 'ordered' ? `<input class="field" type="date" data-eta="${i}" value="${p.eta}" aria-label="Day ${esc(p.name)} is due">` : ''}
      <button type="button" class="btn-icon" data-do="unpart" data-i="${i}" aria-label="Remove ${esc(p.name)}">${icon('close')}</button></li>`).join('')}</ul>` : '<p class="none">No parts needed so far.</p>'}
    <form class="add-line" data-add="part"><label class="sr-only" for="f-part">Part</label><input class="field" id="f-part" name="part" placeholder="Part name and size" autocomplete="off">
      <label class="sr-only" for="f-state">Where is it?</label><select class="field" id="f-state" name="state"><option value="order">To order</option><option value="ordered">Ordered</option><option value="here">Here</option></select><button class="btn btn-line-dark">Add</button></form>`,

  notes: j => `<h3 id="t-notes">Notes</h3>${j.notes.length ? `<ol class="notes">${j.notes.map(n => `<li><time datetime="${n.on}">${Day.short(n.on)}</time><p>${esc(n.text)}</p></li>`).join('')}</ol>` : '<p class="none">No notes yet.</p>'}
    <form class="add-note" data-add="note"><label class="sr-only" for="f-note">New note</label><textarea class="field" id="f-note" name="text" rows="2" placeholder="Write a note for each other"></textarea><button class="btn btn-line-dark">Add note</button></form>`,
};

function paint(...names) {
  const j = find(openId);
  if (!j) return;
  for (const name of names) {
    const el = $(`[data-part-of=${name}]`, jobSheet), a = document.activeElement;
    const key = el.contains(a) && ['do', 'to', 'part', 'eta', 'work', 'i'].filter(k => a.dataset[k] != null).map(k => `[data-${k}="${a.dataset[k]}"]`).join('');
    const typed = el.contains(a) && a.id;
    el.innerHTML = sections[name](j);
    if (key || typed) (typed ? $(`#${typed}`, el) : $(key, el) || $('.field', el))?.focus({ preventScroll: true });
  }
}

jobSheet.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'), j = find(openId);
  if (!b || !j) return;
  if (b.dataset.do === 'stage') move(j.id, b.dataset.to);
  if (b.dataset.do === 'unpart') { const p = j.parts[b.dataset.i]; remove(j.parts, p, `${p.name} removed`, () => { render(); if (openId === j.id) paint('parts'); }); }
  if (b.dataset.do === 'delete') { jobSheet.close(); remove(jobs, j, `${j.id} ${j.bike} deleted`, render); }
});
jobSheet.addEventListener('change', e => {
  const j = find(openId), t = e.target;
  if (t.dataset.act === 'tick') { tick(j.id, Number(t.dataset.work), t.checked); return paint('head'); }
  if (t.id === 'f-due') { if (!t.value) { t.value = j.due; return; } j.due = t.value; save(); render(); return paint('head'); }
  if (t.dataset.part) { const p = j.parts[t.dataset.part]; p.state = t.value; if (p.state !== 'ordered') p.eta = ''; }
  else if (t.dataset.eta) j.parts[t.dataset.eta].eta = t.value;
  else return;
  save(); render(); paint('parts');
});
jobSheet.addEventListener('submit', e => {
  e.preventDefault();
  const j = find(openId), form = e.target, f = new FormData(form), input = $('input, textarea', form);
  const text = String(f.get('text') || f.get('part') || '').trim();
  if (!text) return input.focus();
  if (form.dataset.add === 'work') j.work.push({ text, done: false });
  if (form.dataset.add === 'part') j.parts.push({ name: text, state: f.get('state'), eta: '' });
  if (form.dataset.add === 'note') j.notes.push({ on: Day.today(), text });
  save(); render();
  const name = { work: 'work', part: 'parts', note: 'notes' }[form.dataset.add];
  paint(name);
  if (name === 'work') paint('head');
  $(`[data-add="${form.dataset.add}"] .field`, jobSheet).focus();
});
jobSheet.addEventListener('keydown', e => {
  if (e.target.id === 'f-note' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); e.target.form.requestSubmit(); }
});

/* ---------- a new job ---------- */

const nextId = () => Math.max(400, ...jobs.map(j => j.id)) + 1;
const lines = text => text.split('\n').map(s => s.trim()).filter(Boolean);

function buildNew() {
  const err = id => `<p class="error" id="e-${id}" hidden></p>`;
  newSheet.innerHTML = `<form novalidate>
    <div class="sheet-tin">${closeButton}<div id="preview"></div>
      <div class="sheet-title"><p class="num" id="new-num"></p><h2 id="new-title">New job</h2><p id="preview-text"></p></div></div>
    <div class="sheet-body">
      <div class="pair">
        <div><label for="n-customer">Customer</label><input class="field" id="n-customer" name="customer" autocomplete="off" aria-describedby="e-customer">${err('customer')}</div>
        <div><label for="n-phone">Phone <span class="hint">optional</span></label><input class="field" id="n-phone" name="phone" type="tel" autocomplete="off"></div>
      </div>
      <div><label for="n-bike">Bike</label><input class="field" id="n-bike" name="bike" placeholder="Make and model" autocomplete="off" aria-describedby="e-bike">${err('bike')}</div>
      <fieldset><legend>Kind</legend><div class="kinds">${Object.entries(Bikes.TYPES).map(([k, t]) =>
        `<label><input type="radio" name="type" value="${k}"${k === 'hybrid' ? ' checked' : ''}><span>${Bikes.draw(k, 'white')}${t.label}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Frame colour</legend><div class="paints">${Object.entries(Bikes.PAINT).map(([k, [name, hex]]) =>
        `<label title="${name}"><input type="radio" name="paint" value="${k}"${k === 'green' ? ' checked' : ''} aria-label="${name}"><span style="--paint:${hex}"></span></label>`).join('')}</div></fieldset>
      <div><label for="n-work">What needs doing</label><textarea class="field" id="n-work" name="work" rows="3" placeholder="One thing per line" aria-describedby="e-work"></textarea>${err('work')}</div>
      <div class="pair">
        <div><label for="n-due">Promised for</label><input class="field" id="n-due" name="due" type="date" aria-describedby="e-due">${err('due')}</div>
      </div>
      <div><label for="n-note">Note <span class="hint">optional</span></label><textarea class="field" id="n-note" name="note" rows="2"></textarea></div>
    </div>
    <div class="sheet-foot"><button class="btn btn-primary">Add to waiting</button><button type="button" class="btn btn-line-dark sheet-close">Cancel</button></div>
  </form>`;
  const form = $('form', newSheet);
  let tried = false;

  const problems = () => {
    const f = form.elements;
    return {
      customer: f.customer.value.trim() ? '' : 'Write down whose bike it is.',
      bike: f.bike.value.trim() ? '' : 'Write the make or model, so you can find it on the rack.',
      work: lines(f.work.value).length ? '' : 'Write at least one thing to do.',
      due: !f.due.value ? 'Pick the day you promised it for.' : f.due.value < Day.today() ? 'That day has passed. Pick today or later.' : '',
    };
  };
  const mark = found => Object.entries(found).forEach(([k, text]) => {
    const p = $(`#e-${k}`, form);
    p.hidden = !text;
    p.innerHTML = text && icon('alert') + text;
    form.elements[k].setAttribute('aria-invalid', String(!!text));
  });
  const preview = () => {
    const f = form.elements, work = lines(f.work.value);
    newSheet.style.setProperty('--paint', Bikes.PAINT[f.paint.value][1]);
    $('#preview').innerHTML = Bikes.draw(f.type.value, f.paint.value, { marks: work.map(Bikes.zoneOf).filter(Boolean) });
    $('#preview-text').textContent = f.bike.value.trim() || `${Bikes.PAINT[f.paint.value][0]} ${Bikes.TYPES[f.type.value].label.toLowerCase()} bike`;
  };
  newSheet.refresh = () => {
    $('#new-num').textContent = `Job ${nextId()}`;
    form.elements.due.min = Day.today();
    if (!form.elements.due.value) form.elements.due.value = Day.work(3);
    preview();
  };
  form.addEventListener('input', () => { preview(); if (tried) mark(problems()); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const found = problems(), bad = Object.keys(found).find(k => found[k]);
    tried = true;
    mark(found);
    if (bad) return form.elements[bad].focus();
    const f = form.elements, j = {
      id: nextId(), customer: f.customer.value.trim(), phone: f.phone.value.trim(), bike: f.bike.value.trim(), type: f.type.value, paint: f.paint.value,
      stage: 'waiting', due: f.due.value, since: Day.today(), work: lines(f.work.value).map(text => ({ text, done: false })), parts: [],
      notes: f.note.value.trim() ? [{ on: Day.today(), text: f.note.value.trim() }] : [],
    };
    tried = false;
    form.reset();
    mark({ customer: '', bike: '', work: '', due: '' });
    jobs.push(j);
    save();
    board.dataset.view = 'waiting';
    render();
    newSheet.opener = { job: j.id };
    newSheet.close();
    goTo(j.id, { flash: true });
    toast(`${j.id} ${j.bike} added to Waiting`, () => { jobs.splice(jobs.indexOf(j), 1); save(); render(); });
  });
}

function openNew(opener) {
  newSheet.refresh();
  openSheet(newSheet, opener);
  $('#n-customer').focus();
  history.replaceState(null, '', '#new-job');
}

/* ---------- start ---------- */

function route() {
  const id = location.hash.match(/^#job-(\d+)$/)?.[1];
  if (id && find(id) && openId !== Number(id)) { if (jobSheet.open) jobSheet.close(); openJob(id); }
  else if (location.hash === '#new-job' && !newSheet.open) openNew();
}

buildNew();
render();
route();
addEventListener('hashchange', route);
/* Two people, possibly two windows: follow changes made in the other one, and the date at midnight. */
addEventListener('storage', e => { if (e.key === STORE && e.newValue) { jobs = JSON.parse(e.newValue); render(); if (jobSheet.open) paint('head', 'stage', 'work', 'parts', 'notes'); } });
let shownDay = Day.today();
setInterval(() => { if (shownDay !== Day.today()) { shownDay = Day.today(); render(); } }, 60000);
