'use strict';
const STAGES = [
  {id:'waiting', name:'Waiting',           short:'Waiting'},
  {id:'stand',   name:'On the stand',      short:'Stand'},
  {id:'parts',   name:'Waiting for parts', short:'Parts'},
  {id:'ready',   name:'Ready to collect',  short:'Ready'}
];
const PEOPLE = ['Nell','Idris'];
const PART = {stock:'In stock', order:'To order', ordered:'Ordered', in:'Arrived'};
const COMMON = [['Mend rear puncture',14],['Mend front puncture',14],['Adjust gears',18],['Adjust brakes',18],['Fit new chain',15],['True rear wheel',22],['Fit brake pads',16],['Full service',75]];
const HOOKS = 14, KEY = 'benchrest.v1';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title = s => esc(s).replace(/\S+-\S+/g, '<span class="nb">$&</span>');
const money = n => '£' + n.toFixed(2);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- dates ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const today = () => parse(iso(new Date()));
const diff = s => Math.round((parse(s) - today()) / 864e5);
/* n working days from today; the workshop is shut on Sundays */
function workday(n){
  const d = today(), step = Math.sign(n);
  for (let left = Math.abs(n); left > 0;){ d.setDate(d.getDate()+step); if (d.getDay() !== 0) left--; }
  return iso(d);
}
function dayName(s){
  const n = diff(s);
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  if (n === -1) return 'yesterday';
  if (n < -1 && n > -14) return `${-n} days ago`;
  if (n > 1 && n < 7) return parse(s).toLocaleDateString('en-GB', {weekday:'long'});
  return parse(s).toLocaleDateString('en-GB', {weekday:'short', day:'numeric', month:'short'});
}

/* ---------- data ---------- */
function sample(){
  const w = (t, price, done = 0) => ({t, price, done:!!done});
  const p = (t, price, status, eta) => ({t, price, status, eta: eta ?? ''});
  const n = (by, ago, t) => ({by, at: workday(-ago), t});
  const d = workday;
  return {next:428, collected:[], jobs:[
    {id:412, stage:'parts', type:'mountain', colour:'Orange', bike:'Orange mountain bike', name:'Colm Breslin', phone:'07700 900142', due:d(-3), who:'Idris', hook:3,
      work:[w('Replace bent gear hanger',18), w('Adjust gears',18), w('True rear wheel',22,1)],
      parts:[p('Gear hanger, bolt-on',14.5,'ordered',d(1)), p('Gear cable, inner',3.5,'stock')],
      notes:[n('Idris',2,'First hanger was the wrong shape. Sent it back and reordered. Colm knows it is running late.'), n('Nell',6,'Fell on the gear side. Derailleur itself is straight. Old hanger is taped to the frame.')]},
    {id:415, stage:'stand', type:'step', colour:'Yellow', bike:'Yellow step-through', name:'Marguerite Sall', phone:'07700 900418', due:d(-1), who:'Nell', hook:1,
      work:[w('Replace 3 broken spokes, rear wheel',28,1), w('True rear wheel',22), w('Fit new rear tyre',12)],
      parts:[p('Spokes, 264 mm × 3',4.5,'stock'), p('Tyre, 700 × 38, reflective',26,'in')],
      notes:[n('Nell',1,'Two more spokes are loose on the same side. Check the whole wheel before the tyre goes on.'), n('Idris',4,'Carries a child seat, so the wheel has to be solid. She rides it to work.')]},
    {id:417, stage:'ready', type:'road', colour:'Grey', bike:'Grey road bike', name:'Graham Iddon', phone:'07700 900067', due:d(-3), who:'Idris', hook:6, told:d(-3),
      work:[w('Fit new chain',15,1), w('Fit new cassette',20,1), w('Adjust gears',18,1)],
      parts:[p('Chain, 11-speed',27,'in'), p('Cassette, 11–28',44,'in')],
      notes:[n('Idris',3,'Rang him. He is away and will come by when he is back.')]},
    {id:418, stage:'parts', type:'cargo', colour:'Teal', bike:'Teal cargo bike', name:'Kasia Wilk', phone:'07700 900233', due:d(1), who:'Nell', hook:14,
      work:[w('Replace front brake hose',24), w('Bleed front brake',20), w('Check box bolts',0,1)],
      parts:[p('Brake hose, 2 m',18,'ordered',d(0)), p('Brake fluid, mineral',5,'stock')],
      notes:[n('Nell',2,'Hose rubbed through at the steering joint. Route the new one outside the box.'), n('Nell',2,'Do not ride it out of the shop, there is no front brake.')]},
    {id:419, stage:'waiting', type:'flat', colour:'Black', bike:'Black flat-bar bike', name:'Dele Akintola', phone:'07700 900385', due:d(-1), who:'Idris', hook:4,
      work:[w('Replace bottom bracket',32), w('Fit new chain',15)],
      parts:[p('Bottom bracket, 68 mm threaded',21,'in'), p('Chain, 9-speed',16,'stock')],
      notes:[n('Idris',3,'Creaks on every left pedal stroke. Bottom bracket has play, cranks are fine.')]},
    {id:420, stage:'ready', type:'folding', colour:'Red', bike:'Red folding bike', name:'Bev Potts', phone:'07700 900519', due:d(0), who:'Nell', hook:9, told:'',
      work:[w('Mend rear puncture',14,1), w('Oil the folding hinge',6,1)],
      parts:[p('Inner tube, 16 inch',7,'stock')],
      notes:[n('Nell',1,'Glass in the tyre. Took it out and checked the rest of the tread.')]},
    {id:422, stage:'stand', type:'electric', colour:'Navy', bike:'Navy electric bike', name:'Yusuf Demir', phone:'07700 900274', due:d(0), who:'Idris', hook:2,
      work:[w('Fit brake pads, front and rear',32,1), w('Replace rear brake rotor',16), w('Adjust gears',18)],
      parts:[p('Brake pads × 2 pairs',29,'stock'), p('Rotor, 160 mm, 6-bolt',19,'in')],
      notes:[n('Idris',0,'Rear rotor is under the minimum. Yusuf said yes to a new one on the phone.'), n('Nell',2,'Battery is on the charger shelf, key is with the tag.')]},
    {id:423, stage:'waiting', type:'kids', colour:'Purple', bike:"Purple child's bike", name:'Ruth Hensby', phone:'07700 900601', due:d(0), who:'', hook:5,
      work:[w('Mend front puncture',14), w('Adjust brakes',18)],
      parts:[p('Inner tube, 20 inch',6,'stock')],
      notes:[n('Nell',1,'Her daughter cannot reach the brake levers. Wind them in as far as they go.')]},
    {id:424, stage:'parts', type:'road', colour:'Light blue', bike:'Light blue road bike', name:'Anneli Strand', phone:'07700 900156', due:d(3), who:'Idris', hook:7,
      work:[w('Replace headset bearings',30), w('New bar tape',12)],
      parts:[p('Headset bearings, pair',24,'order'), p('Bar tape, black',15,'stock')],
      notes:[n('Idris',0,'Lower bearing is rusted solid. Measure it before ordering, the size is not printed on it.')]},
    {id:425, stage:'ready', type:'mountain', colour:'Green', bike:'Green mountain bike', name:'Owen Tranter', phone:'07700 900348', due:d(1), who:'Nell', hook:11, told:d(0),
      work:[w('Bleed rear brake',20,1), w('Fit brake pads',16,1)],
      parts:[p('Brake pads, 1 pair',14.5,'stock')],
      notes:[n('Nell',0,'Texted him. Coming in before closing.')]},
    {id:426, stage:'waiting', type:'step', colour:'Cream', bike:'Cream step-through', name:'Farida Noor', phone:'07700 900790', due:d(1), who:'Nell', hook:8,
      work:[w('Adjust gears',18), w('Replace saddle',8), w('Fit new bell',4)],
      parts:[p('Saddle, sprung, brown',38,'in'), p('Bell, brass',12,'in')],
      notes:[n('Nell',1,'She wants the old saddle back.')]},
    {id:427, stage:'waiting', type:'road', colour:'Green', bike:'Green steel tourer', name:'Tess Lowick', phone:'07700 900822', due:d(4), who:'', hook:10,
      work:[w('Full service',75), w('Replace front tyre',12)],
      parts:[p('Tyre, 700 × 32',31,'stock')],
      notes:[n('Idris',0,'Leaving for a long tour at the end of next week. Ring before doing anything over £150.')]}
  ]};
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch {}
if (!S || !Array.isArray(S.jobs)) S = sample();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ---------- facts about a job ---------- */
const job = id => S.jobs.find(j => j.id === id);
const isLate = j => j.stage !== 'ready' && diff(j.due) < 0;
const isToday = j => j.stage !== 'ready' && diff(j.due) === 0;
const urgency = j => isLate(j) ? 'late' : isToday(j) ? 'today' : '';
const missing = j => j.parts.filter(p => p.status === 'order' || p.status === 'ordered');
const total = j => [...j.work, ...j.parts].reduce((s, x) => s + (x.price || 0), 0);
const dueText = j => isLate(j) ? `${plural(-diff(j.due), 'day')} overdue` : `Due ${dayName(j.due)}`;
const tag = (j, big) => `<span class="tag ${urgency(j)} ${big ? 'big' : ''}"><span class="vh">Tag </span>${j.id}</span>`;
const stageName = id => STAGES.find(s => s.id === id).name;

/* ---------- view state ---------- */
let filter = 'all', query = '', openId = null, fresh = null, lastWriter = PEOPLE[0], adding = {};
const FILTERS = {
  all:   {label:'All jobs',  test:() => true},
  late:  {label:'Overdue',   test:isLate, cls:'red', none:'Nothing overdue here.'},
  today: {label:'Due today', test:isToday, cls:'yel', none:'Nothing due today here.'},
  Nell:  {label:'Nell',      test:j => j.who === 'Nell',  none:'Nothing for Nell here.'},
  Idris: {label:'Idris',     test:j => j.who === 'Idris', none:'Nothing for Idris here.'}
};
const matches = j => {
  if (!FILTERS[filter].test(j)) return false;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = `${j.id} ${j.name} ${j.bike} ${j.colour} ${TYPES[j.type].name} ${j.phone} ${j.phone.replace(/\s/g,'')}`.toLowerCase();
  return words.every(w => hay.includes(w));
};

/* ---------- tickets ---------- */
function ticket(j){
  const head = due => `<div class="jh">${tag(j)}${due}<button type="button" class="move" data-move="${j.id}" data-k="move-${j.id}" aria-haspopup="menu" aria-label="Move job ${j.id}">Move</button></div>`;
  const due = `<span class="due ${urgency(j)}">${dueText(j)}</span>`;
  const name = `<h3><button type="button" data-open="${j.id}" data-k="open-${j.id}">${title(j.bike)}</button></h3>`;
  const cls = `job${j.id === openId ? ' sel' : ''}${j.id === fresh ? ' fresh' : ''}`;
  const wrap = (inner, extra = '') => `<li><article class="${cls}${extra}" draggable="true" data-id="${j.id}">${inner}</article></li>`;
  const main = `<div class="jm"><div>${name}<p class="who">${esc(j.name)}</p></div>${bike(j.type, j.colour)}</div>`;

  if (j.stage === 'stand') return wrap(`${head(due)}${bike(j.type, j.colour, {stand:true})}${name}<p class="who">${esc(j.name)}${j.who ? `, with ${j.who}` : ''}</p>
    <div class="jx" style="margin-top:8px">${j.work.map((w,i) => `<label class="tick${w.done?' done':''}"><input type="checkbox" data-tick="${j.id}:${i}" data-k="t-${j.id}-${i}" ${w.done?'checked':''}><span>${esc(w.t)}</span></label>`).join('') || '<p class="quiet">No work listed yet.</p>'}</div>`, ' onstand');

  let x;
  if (j.stage === 'waiting'){
    x = `<p>${j.work.length ? esc(j.work.map((w,i) => i ? w.t[0].toLowerCase()+w.t.slice(1) : w.t).join(', ')) : 'No work listed yet'}</p>`;
    if (missing(j).length) x += `<p class="bad">${plural(missing(j).length,'part')} not here yet</p>`;
  } else if (j.stage === 'parts'){
    const m = missing(j);
    x = m.map(p => {
      const lateP = p.status === 'ordered' && p.eta && diff(p.eta) < 0;
      const s = p.status === 'order' ? '<span class="bad">Not ordered</span>' : `<span class="r${lateP?' bad':''}">${p.eta ? (lateP ? 'Expected ' : 'Arrives ') + dayName(p.eta) : 'Ordered'}</span>`;
      return `<div class="row wrap"><span>${esc(p.t)}</span>${s}</div>`;
    }).join('');
    if (!m.length) x = j.parts.length
      ? `<div class="act" style="margin:0"><span class="warn">All parts are in</span><button type="button" class="btn" data-to="${j.id}:stand" data-k="to-${j.id}">Put on the stand</button></div>`
      : '<p class="quiet">No part listed. Open the job to add it.</p>';
  } else {
    const open = j.work.filter(w => !w.done).length;
    x = `<div class="row"><span>Hook ${j.hook || 'not set'}</span><span class="price">${money(total(j))}</span></div>`;
    if (open) x += `<p class="bad">${plural(open,'task')} not ticked off</p>`;
    x += j.told
      ? `<div class="act"><span class="r">Told ${dayName(j.told)}</span><button type="button" class="btn" data-collect="${j.id}" data-k="c-${j.id}">Collected</button></div>`
      : `<div class="act"><span class="warn">Not told yet</span><button type="button" class="btn" data-told="${j.id}" data-k="c-${j.id}">Mark as told</button></div>`;
  }
  return wrap(`${head(j.stage === 'ready' ? '' : due)}${main}<div class="jx">${x}</div>`);
}

function renderBoard(){
  const before = {};
  document.querySelectorAll('.job').forEach(e => before[e.dataset.id] = e.getBoundingClientRect());
  const key = document.activeElement?.closest('#app') && document.activeElement.dataset.k;
  const goneOpen = $('.gone')?.open;
  const filtered = filter !== 'all' || query.trim();

  $('#filters').innerHTML = Object.entries(FILTERS).map(([id,f]) => {
    const n = S.jobs.filter(f.test).length;
    return `${id === 'Nell' ? '<hr>' : ''}<button type="button" data-filter="${id}" data-k="f-${id}" class="${n ? f.cls||'' : ''}" aria-pressed="${filter === id}">${f.label}<b>${n}</b></button>`;
  }).join('');

  const cols = STAGES.map(s => {
    const all = S.jobs.filter(j => j.stage === s.id);
    const list = all.filter(matches).sort((a,b) => s.id === 'ready' ? (a.told||'').localeCompare(b.told||'') || a.id-b.id : a.due.localeCompare(b.due) || a.id-b.id);
    let html = list.map(ticket).join('');
    if (s.id === 'stand' && !filtered) html += PEOPLE.filter(p => !all.some(j => j.who === p)).slice(0, Math.max(0, 2-all.length)).map(p => `<li class="free">${emptyStand()}${p}’s stand is free</li>`).join('');
    if (!html) html = `<li class="none">${query.trim() ? 'No match here.' : filtered ? FILTERS[filter].none : 'No jobs here.'}</li>`;
    let gone = '';
    if (s.id === 'ready'){
      const g = S.collected.filter(c => c.on === iso(today()));
      if (g.length) gone = `<li><details class="gone"${goneOpen?' open':''}><summary>${g.length} collected today</summary><ul>${g.map(c => `<li><span>${c.job.id} ${esc(c.job.name)}</span><button type="button" class="link" data-back="${c.job.id}">Put back</button></li>`).join('')}</ul></details></li>`;
    }
    return {s, n: list.length, all: all.length, html: `<section class="col" id="s-${s.id}" data-stage="${s.id}" aria-labelledby="h-${s.id}"><header><h2 id="h-${s.id}">${s.name}</h2><span>${filtered ? `${list.length} of ${all.length}` : all.length}</span></header><ul class="list">${html}${gone}</ul></section>`};
  });
  $('#board').innerHTML = cols.map(c => c.html).join('');
  const cur = $('#jump [aria-current]')?.hash;
  $('#jump').innerHTML = cols.map((c,i) => `<a href="#s-${c.s.id}" ${(cur ? cur === '#s-'+c.s.id : !i) ? 'aria-current="true"' : ''}>${c.s.short} <span>${c.n}</span></a>`).join('');
  if (key) document.querySelector(`#app [data-k="${key}"]`)?.focus({preventScroll:true});
  $('#date').textContent = new Date().toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'});
  const late = S.jobs.filter(isLate).length;
  document.title = late ? `${late} overdue – Benchrest` : 'Benchrest';

  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) document.querySelectorAll('.job').forEach(e => {
    const a = before[e.dataset.id], b = e.getBoundingClientRect();
    if (!a || Math.abs(a.width-b.width) > 60) return;
    const x = a.left-b.left, y = a.top-b.top;
    if (x || y) e.animate([{transform:`translate(${x}px,${y}px)`, zIndex:3},{transform:'none', zIndex:3}], {duration:240, easing:'cubic-bezier(.2,.8,.2,1)'});
  });
  fresh = null;
}

/* ---------- job sheet ---------- */
function renderSheet(){
  const el = $('#sheet'), j = job(openId);
  document.body.classList.toggle('open-sheet', !!j);
  $("#app").inert = !!j && innerWidth <= 680;
  if (!j){ el.hidden = true; el.innerHTML = ''; el.dataset.id = ''; return; }
  const same = el.dataset.id === String(j.id), top = same ? el.scrollTop : 0;
  const key = el.contains(document.activeElement) && document.activeElement.dataset.k;
  const drafts = {};
  if (!same) adding = {};
  if (same) el.querySelectorAll('[data-draft]').forEach(i => drafts[i.dataset.k] = i.value);
  const hooksUsed = S.jobs.filter(o => o !== j).map(o => o.hook);

  el.innerHTML = `
  <div class="sh">${tag(j,1)}<div><h2>${title(j.bike)}</h2><p>${esc(j.name)}${j.phone ? ` &nbsp;<a href="tel:${esc(j.phone.replace(/\s/g,''))}">${esc(j.phone)}</a>` : ''}</p></div>
    <button type="button" class="x" data-close data-k="close" aria-label="Close job"><svg viewBox="0 0 16 16"><path d="m2 2 12 12M14 2 2 14"/></svg></button></div>
  <div class="sec">
    <div class="stages" role="radiogroup" aria-label="Stage">${STAGES.map(s => `<label><input type="radio" name="stage" value="${s.id}" data-k="st-${s.id}" ${s.id===j.stage?'checked':''}><span>${s.name}</span></label>`).join('')}</div>
    <div class="meta">
      <label><span class="lab">Promised${isLate(j) ? ` <em>${plural(-diff(j.due),'day')} overdue</em>` : ''}</span><input type="date" data-set="due" data-k="due" value="${j.due}" required></label>
      <label><span class="lab">Who</span><select data-set="who" data-k="who"><option value="">No one yet</option>${PEOPLE.map(p => `<option ${p===j.who?'selected':''}>${p}</option>`).join('')}</select></label>
      <label><span class="lab">Hook</span><select data-set="hook" data-k="hook"><option value="0">None</option>${Array.from({length:HOOKS},(_,i)=>i+1).filter(h => h===j.hook || !hooksUsed.includes(h)).map(h => `<option ${h===j.hook?'selected':''}>${h}</option>`).join('')}</select></label>
    </div>
  </div>
  <section class="sec"><h3>Notes</h3>
    ${j.notes.length ? `<ul class="notes">${j.notes.map(n => `<li><p>${esc(n.t)}</p><small><b>${n.by}</b>, ${dayName(n.at)}</small></li>`).join('')}</ul>` : '<p class="quiet">No notes yet.</p>'}
    <form class="addnote" data-add="note"><textarea data-draft data-k="an" name="t" rows="1" placeholder="Write a note" aria-label="Note"></textarea><span>From</span><select name="by" data-k="by" aria-label="Who is writing">${PEOPLE.map(p => `<option ${p===lastWriter?'selected':''}>${p}</option>`).join('')}</select><button class="btn">Add note</button></form>
  </section>
  <div class="plan">${bike(j.type, j.colour, {marks:j.work.map((w,i) => ({n:i+1, done:w.done, area:areaOf(w.t)}))})}</div>
  <section class="sec"><h3>Work<button type="button" class="link" data-adding="work" data-k="adding-work" aria-expanded="${!!adding.work}">Add work</button></h3>
    <ol class="lines">${j.work.map((w,i) => `<li data-n="${i+1}"><span class="n">${i+1}</span><label class="tick${w.done?' done':''}"><input type="checkbox" data-tick="${j.id}:${i}" data-k="w-${i}" ${w.done?'checked':''}><span>${esc(w.t)}</span></label><span class="p">${money(w.price||0)}</span></li>`).join('')}</ol>
    <form class="add" data-add="work" ${adding.work?"":"hidden"}><input data-draft data-k="aw" name="t" placeholder="Add work" aria-label="Work to add"><input data-draft data-k="awp" name="p" inputmode="decimal" placeholder="£" aria-label="Price of the work in pounds"><button class="btn">Add</button></form>
  </section>
  <section class="sec"><h3>Parts<button type="button" class="link" data-adding="parts" data-k="adding-parts" aria-expanded="${!!adding.parts}">Add a part</button></h3>
    ${j.parts.length ? `<ul class="lines parts">${j.parts.map((p,i) => `<li><span>${esc(p.t)}</span><select data-part="${i}" data-k="p-${i}" aria-label="Status of ${esc(p.t)}">${Object.entries(PART).map(([k,v]) => `<option value="${k}" ${k===p.status?'selected':''}>${v}</option>`).join('')}</select><span class="p">${money(p.price||0)}</span>${p.status==='ordered' ? `<label class="eta"><span class="${p.eta && diff(p.eta)<0 ? 'bad':''}">${p.eta && diff(p.eta)<0 ? 'Should be here by now' : 'Arrives'}</span><input type="date" data-eta="${i}" data-k="e-${i}" value="${p.eta}"></label>` : ''}</li>`).join('')}</ul>` : '<p class="quiet">No parts on this job.</p>'}
    <form class="add" data-add="parts" ${adding.parts?"":"hidden"}><input data-draft data-k="ap" name="t" placeholder="Add a part" aria-label="Part to add"><input data-draft data-k="app" name="p" inputmode="decimal" placeholder="£" aria-label="Price of the part in pounds"><button class="btn">Add</button></form>
    <p class="total"><span>Total</span><span class="price">${money(total(j))}</span></p>
  </section>
  <div class="end">${j.stage==='ready' ? `<button type="button" class="btn primary" data-collect="${j.id}">Collected</button>${j.told ? '' : `<button type="button" class="btn" data-told="${j.id}">Mark as told</button>`}` : ''}<button type="button" class="link" data-edit="${j.id}" data-k="edit">Edit bike and customer</button><button type="button" class="link" data-remove="${j.id}">Remove job</button></div>`;
  el.querySelectorAll('[data-draft]').forEach(i => { if (drafts[i.dataset.k]) i.value = drafts[i.dataset.k]; });
  const wasHidden = el.hidden;
  el.hidden = false; el.dataset.id = j.id; el.scrollTop = top;
  el.classList.toggle('in', wasHidden);
  if (key) el.querySelector(`[data-k="${key}"]`)?.focus({preventScroll:true});
}
const render = () => { renderBoard(); renderSheet(); };

function open(id, focus = true){
  openId = id; history.replaceState(null, '', `#job-${id}`); render();
  if (focus) $('#sheet').focus({preventScroll:true});
}
function close(){
  const id = openId; openId = null; history.replaceState(null, '', location.pathname + location.search); render();
  document.querySelector(`[data-k="open-${id}"]`)?.focus({preventScroll:true});
}

/* ---------- changes ---------- */
let toastTimer;
function toast(msg, undo){
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Undo</button>' : '<i></i>'}`;
  t.classList.add('on');
  if (undo) t.querySelector('button').onclick = () => { S = JSON.parse(undo); save(); render(); t.classList.remove('on'); };
  const go = () => { clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 7000); };
  t.onmouseenter = t.onfocusin = () => clearTimeout(toastTimer); t.onmouseleave = go; go();
}
function change(fn, msg){ const was = JSON.stringify(S); fn(); save(); render(); if (msg) toast(msg, was); }

function move(id, stage){
  const j = job(id); if (!j || j.stage === stage) return;
  change(() => {
    j.stage = stage;
    if (stage === 'ready') j.told = '';
    if (stage === 'stand' && !j.who) j.who = PEOPLE.find(p => !S.jobs.some(o => o !== j && o.stage === 'stand' && o.who === p)) || '';
  }, `${id} moved to ${stageName(stage)}`);
}
function collect(id){
  if (openId === id) openId = null;
  change(() => { const i = S.jobs.findIndex(j => j.id === id); S.collected.push({on:iso(today()), job:S.jobs.splice(i,1)[0]}); }, `${id} collected by ${job(id).name}`);
}
const price = v => { const n = parseFloat(String(v).replace(/[£\s]/g,'').replace(',','.')); return n > 0 ? Math.round(n*100)/100 : 0; };

/* ---------- move menu ---------- */
const menu = $('#menu'); let menuBtn = null;
function openMenu(btn){
  const id = +btn.dataset.move, j = job(id); menuBtn = btn;
  menu.innerHTML = STAGES.map(s => `<button type="button" role="menuitemradio" aria-checked="${s.id===j.stage}" data-to="${id}:${s.id}">${s.name}${s.id===j.stage?'<span>Here now</span>':''}</button>`).join('');
  menu.showPopover();
  const r = btn.getBoundingClientRect(), m = menu.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(r.right-m.width, innerWidth-m.width-8)) + 'px';
  menu.style.top = (r.bottom+m.height+8 > innerHeight ? r.top-m.height-4 : r.bottom+4) + 'px';
  btn.setAttribute('aria-expanded','true');
  menu.querySelector('[aria-checked=false]').focus();
}
menu.addEventListener('toggle', e => { if (e.newState === 'closed') menuBtn?.removeAttribute('aria-expanded'); });
menu.addEventListener('keydown', e => {
  const b = [...menu.children], i = b.indexOf(document.activeElement);
  const to = {ArrowDown:(i+1)%4, ArrowUp:(i+3)%4, Home:0, End:3}[e.key];
  if (to !== undefined){ e.preventDefault(); b[to].focus(); }
  if (e.key === 'Tab') menu.hidePopover();
});
addEventListener('scroll', () => menu.matches(':popover-open') && menu.hidePopover(), {passive:true});

/* ---------- new and edit form ---------- */
const form = $('#form');
function openForm(j){
  const f = j || {id:S.next, type:'flat', colour:'Navy', name:'', phone:'', bike:'', due:workday(1), who:''};
  const days = [0,1,2,3].map(workday).filter((d,i,a) => a.indexOf(d) === i);
  const auto = j && j.bike === defaultName(j.type, j.colour);
  form.innerHTML = `<form method="dialog" novalidate>
  <div class="look"><span class="tag big">${f.id}</span><div id="preview">${bike(f.type,f.colour)}</div>
    <fieldset><legend class="lab">Kind of bike</legend><div class="seg">${Object.entries(TYPES).map(([k,t]) => `<label><input type="radio" name="type" value="${k}" ${k===f.type?'checked':''}><span>${t.name}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend class="lab">Colour: <span id="cname">${f.colour}</span></legend><div class="sw">${Object.entries(COLOURS).map(([n,c]) => `<label title="${n}"><input type="radio" name="colour" value="${n}" aria-label="${n}" ${n===f.colour?'checked':''}><span style="background:${c}"></span></label>`).join('')}</div></fieldset>
  </div>
  <div class="fields">
    <header><h2 id="form-title">${j ? `Edit job ${j.id}` : 'New job'}</h2><button type="button" class="x" data-cancel aria-label="Close"><svg viewBox="0 0 16 16"><path d="m2 2 12 12M14 2 2 14"/></svg></button></header>
    <div class="two cust"><label><span class="lab">Customer</span><input name="name" value="${esc(f.name)}" autocomplete="off" aria-describedby="e-name"><span class="err" id="e-name" hidden>Who does the bike belong to?</span></label>
    <label><span class="lab">Phone</span><input name="phone" type="tel" value="${esc(f.phone)}" autocomplete="off"></label></div>
    <label class="tname"><span class="lab">Name on the ticket</span><input name="bike" value="${esc(auto ? '' : f.bike)}" placeholder="${esc(defaultName(f.type,f.colour))}" autocomplete="off"></label>
    ${j ? '' : `<fieldset><legend class="lab">Work</legend><div class="seg">${COMMON.map(([t,p],i) => `<label><input type="checkbox" name="work" value="${i}"><span>${t}<small>£${p}</small></span></label>`).join('')}</div>
      <input name="other" placeholder="Something else" aria-label="Other work" autocomplete="off" style="margin-top:8px"><p class="err" id="e-work" hidden>Pick or type at least one thing to do.</p></fieldset>
    <fieldset><legend class="lab">Promised for</legend><div class="days">${days.map(d => `<button type="button" class="btn" data-day="${d}">${dayName(d)[0].toUpperCase()+dayName(d).slice(1)}</button>`).join('')}<input type="date" name="due" value="${f.due}" min="${iso(today())}" aria-label="Another day"></div></fieldset>
    <div class="two" style="grid-template-columns:1fr 150px"><label><span class="lab">Note</span><textarea name="note" rows="2"></textarea></label>
    <label><span class="lab">Who</span><select name="who"><option value="">No one yet</option>${PEOPLE.map(p => `<option>${p}</option>`).join('')}</select></label></div>`}
    <footer><p class="quiet" id="est"></p><button type="button" class="btn" data-cancel>Cancel</button><button class="btn primary">${j ? 'Save' : 'Add job'}</button></footer>
  </div></form>`;
  const el = form.firstElementChild, F = n => el.elements[n];
  const sync = () => {
    $('#preview').innerHTML = bike(F('type').value, F('colour').value);
    $('#cname').textContent = F('colour').value;
    F('bike').placeholder = defaultName(F('type').value, F('colour').value);
    if (j) return;
    el.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-pressed', b.dataset.day === F('due').value));
    const sum = [...el.querySelectorAll('[name=work]:checked')].reduce((s,c) => s+COMMON[c.value][1], 0);
    $('#est').textContent = sum ? `${money(sum)} before parts` : '';
    if (sum || F('other').value.trim()) $('#e-work').hidden = true;
  };
  el.addEventListener('input', () => { if (F('name').value.trim()){ $('#e-name').hidden = true; F('name').removeAttribute('aria-invalid'); } sync(); });
  el.addEventListener('click', e => {
    if (e.target.closest('[data-cancel]')) form.close();
    const d = e.target.closest('[data-day]'); if (d){ F('due').value = d.dataset.day; sync(); }
  });
  el.addEventListener('submit', e => {
    e.preventDefault();
    const name = F('name').value.trim(), type = F('type').value, colour = F('colour').value;
    const base = {name, phone:F('phone').value.trim(), type, colour, bike:F('bike').value.trim() || defaultName(type, colour)};
    if (!name){ $('#e-name').hidden = false; F('name').setAttribute('aria-invalid','true'); F('name').focus(); }
    if (j){ if (!name) return; form.close(); return change(() => Object.assign(j, base), `${j.id} saved`); }
    const work = [...el.querySelectorAll('[name=work]:checked')].map(c => ({t:COMMON[c.value][0], price:COMMON[c.value][1], done:false}));
    if (F('other').value.trim()) work.push({t:F('other').value.trim(), price:0, done:false});
    if (!work.length){ $('#e-work').hidden = false; if (name) el.querySelector('[name=work]').focus(); }
    if (!name || !work.length) return;
    const used = S.jobs.map(o => o.hook), hook = Array.from({length:HOOKS},(_,i)=>i+1).find(h => !used.includes(h)) || 0;
    const note = F('note').value.trim(), who = F('who').value, id = S.next;
    form.close(); filter = 'all'; query = $('#q').value = ''; fresh = id;
    change(() => { S.next++; S.jobs.push({id, stage:'waiting', ...base, due:F('due').value || workday(1), who, hook, work, parts:[], notes:note ? [{by:who || lastWriter, at:iso(today()), t:note}] : []}); },
      hook ? `${id} added. Hang it on hook ${hook}` : `${id} added. All hooks are full`);
    document.querySelector(`.job[data-id="${id}"]`)?.scrollIntoView({block:'nearest'});
  });
  sync(); form.showModal(); F('name').focus();
}
const defaultName = (type, colour) => `${colour} ${TYPES[type].noun}`;

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target, at = a => { const el = t.closest(`[${a}]`); return el && el.getAttribute(a); };
  let v;
  if (t.closest('[data-move]')) return openMenu(t.closest('[data-move]'));
  if (v = at('data-to')){
    const [id, stage] = v.split(':'); if (menu.matches(':popover-open')) menu.hidePopover(); move(+id, stage);
    return document.querySelector(`[data-k="move-${id}"]`)?.focus({preventScroll:true});
  }
  if (v = at('data-filter')){ filter = filter === v ? 'all' : v; return renderBoard(); }
  if (v = at('data-collect')) return collect(+v);
  if (v = at('data-told')) return change(() => job(+v).told = iso(today()), `${job(+v).name} told that ${v} is ready`);
  if (v = at('data-back')) return change(() => { const i = S.collected.findIndex(c => c.job.id === +v); S.jobs.push(S.collected.splice(i,1)[0].job); }, `${v} put back`);
  if (v = at('data-edit')) return openForm(job(+v));
  if (v = at('data-remove')){ const j = job(+v); openId = null; return change(() => S.jobs.splice(S.jobs.indexOf(j),1), `${v} removed`); }
  if (v = at('data-adding')){ adding[v] = !adding[v]; renderSheet(); if (adding[v]) $(`#sheet [data-add=${v}] input`).focus(); return; }
  if (t.closest('[data-close]')) return close();
  if (t.closest('.tick')) return;
  const card = t.closest('.job'); if (card){ const id = +card.dataset.id; return openId === id ? close() : open(id); }
});
$('#new').onclick = () => openForm();
$('#reset').onclick = () => { openId = null; filter = 'all'; change(() => S = sample(), 'Sample jobs restored'); };
$('#q').addEventListener('input', e => { query = e.target.value; renderBoard(); });
$('#q').addEventListener('keydown', e => {
  if (e.key === 'Enter'){ const c = $('.job'); if (c && query.trim()) open(+c.dataset.id); }
  if (e.key === 'Escape' && query){ e.stopPropagation(); e.preventDefault(); query = e.target.value = ''; renderBoard(); }
});
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || form.open) return;
  const typing = e.target.closest?.('input:not([type=checkbox],[type=radio]),textarea,select');
  if (e.key === 'Escape' && openId && !menu.matches(':popover-open') && !e.defaultPrevented) return close();
  if (typing) return;
  if (e.key === '/'){ e.preventDefault(); $('#q').focus(); }
  if (e.key === 'n'){ e.preventDefault(); openForm(); }
});
document.addEventListener('change', e => {
  const t = e.target, d = t.dataset, j = job(openId);
  if (d.tick){ const [id,i] = d.tick.split(':'); return change(() => job(+id).work[i].done = t.checked); }
  if (!t.closest('#sheet') || !j) return;
  if (t.name === 'stage') return move(j.id, t.value);
  if (t.name === 'by') lastWriter = t.value;
  if (d.set === 'due' && !t.value) return renderSheet();
  if (d.set) return change(() => j[d.set] = d.set === 'hook' ? +t.value : t.value);
  if (d.part) return change(() => { const p = j.parts[d.part]; p.status = t.value; if (t.value === 'ordered' && !p.eta) p.eta = workday(2); });
  if (d.eta) return change(() => j.parts[d.eta].eta = t.value);
});
$('#sheet').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, kind = f.dataset.add, j = job(openId), t = f.elements.t.value.trim();
  if (!t) return f.elements.t.focus();
  const p = f.elements.p ? price(f.elements.p.value) : 0;
  if (kind === 'note') lastWriter = f.elements.by.value;
  const k = f.elements.t.dataset.k; f.reset();
  change(() => {
    if (kind === 'work') j.work.push({t, price:p, done:false});
    if (kind === 'parts') j.parts.push({t, price:p, status:'order', eta:''});
    if (kind === 'note') j.notes.unshift({by:lastWriter, at:iso(today()), t});
  });
  document.querySelector(`#sheet [data-k="${k}"]`)?.focus();
});
$('#sheet').addEventListener('mouseover', e => {
  const n = e.target.closest('li[data-n]')?.dataset.n;
  document.querySelectorAll('#sheet .mark').forEach(m => m.classList.toggle('hot', m.dataset.n === n));
});

/* dragging */
const board = $('#board'); let dragId = null;
const clearDrag = () => { document.body.classList.remove('dragging'); document.querySelectorAll('.over,.drag').forEach(x => x.classList.remove('over','drag')); };
board.addEventListener('dragstart', e => {
  const c = e.target.closest?.('.job'); if (!c) return;
  dragId = +c.dataset.id; e.dataTransfer.setData('text/plain', dragId); e.dataTransfer.effectAllowed = 'move';
  setTimeout(() => { c.classList.add('drag'); document.body.classList.add('dragging'); });
});
board.addEventListener('dragover', e => {
  const c = e.target.closest('.col'); if (!c || !dragId) return;
  e.preventDefault(); e.dataTransfer.dropEffect = 'move';
  document.querySelectorAll('.col').forEach(x => x.classList.toggle('over', x === c && x.dataset.stage !== job(dragId).stage));
});
board.addEventListener('drop', e => { const c = e.target.closest('.col'); if (!c || !dragId) return; e.preventDefault(); const id = dragId; dragId = null; clearDrag(); move(id, c.dataset.stage); });
board.addEventListener('dragend', () => { dragId = null; clearDrag(); });

/* phone: mark the stage in view */
addEventListener('scroll', () => {
  if (innerWidth > 680) return;
  const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let on = 0; document.querySelectorAll('.col').forEach((c,i) => { if (c.getBoundingClientRect().top < 120) on = i; });
  if (end) on = 3;
  document.querySelectorAll('#jump a').forEach((a,i) => i === on ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
}, {passive:true});

/* a new day changes what is overdue */
let day = iso(today());
setInterval(() => { if (iso(today()) !== day){ day = iso(today()); renderBoard(); } }, 60000);
addEventListener('storage', e => { if (e.key === KEY && e.newValue){ S = JSON.parse(e.newValue); render(); } });

const hash = location.hash.match(/^#job-(\d+)$/);
if (hash && job(+hash[1])) openId = +hash[1];
render();
if (location.hash === '#new') openForm();
