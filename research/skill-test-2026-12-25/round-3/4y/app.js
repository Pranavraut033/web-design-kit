// Set this to the real store or download page before publishing.
const DOWNLOAD_URL = '';

// Illustrative numbers only: days between waterings for a medium plastic pot in spring.
const PLANTS = { fern: 4, monstera: 8, pothos: 7, snake: 16, cactus: 18 };
const SIZE = { small: 0.75, medium: 1, large: 1.35 };
const MATERIAL = { terracotta: 0.8, plastic: 1, glazed: 1.1 };
const SEASON = { spring: 1, summer: 0.75, autumn: 1.2, winter: 1.6 };

const interval = (plant, size, mat, season) =>
  Math.max(1, Math.round(PLANTS[plant] * SIZE[size] * MATERIAL[mat] * SEASON[season]));

const pot = (w, h, fill) => {
  const l = 80 - w / 2, r = 80 + w / 2, t = 180 - h;
  return `<path fill="${fill}" d="M${l} ${t}H${r}L${r - 8} 180H${l + 8}Z"/><path fill="${fill}" d="M${l - 4} ${t - 9}H${r + 4}V${t + 3}H${l - 4}Z"/>`;
};
const leaf = (x, y, a, len, wid, c = '#2f6b45') =>
  `<path fill="${c}" transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${wid} ${-len * .25} ${wid} ${-len * .75} 0 ${-len}C${-wid} ${-len * .75} ${-wid} ${-len * .25} 0 0Z"/>`;

const fern = () => [-80, -58, -36, -14, 10, 32, 56, 78].map((a, i) => {
  const len = 70 + (i % 3) * 14;
  let s = `<g transform="translate(80 122) rotate(${a})"><path stroke="#2f6b45" stroke-width="2" fill="none" d="M0 0V${-len}"/>`;
  for (let y = 12; y < len; y += 9) s += leaf(0, -y, -62, 18 - y / 9, 4) + leaf(0, -y, 62, 18 - y / 9, 4);
  return s + '</g>';
}).join('');

const monstera = () => [[-48, 62], [-12, 100], [34, 74]].map(([a, len]) => {
  const x = 80 + Math.sin(a * Math.PI / 180) * len * .7, y = 112 - Math.cos(a * Math.PI / 180) * len * .7;
  return `<path stroke="#2f6b45" stroke-width="3" fill="none" d="M80 116L${x} ${y}"/>` + leaf(x, y + 8, a, 54, 40) +
    `<g transform="translate(${x} ${y + 8}) rotate(${a})" stroke="#fbfcf8" stroke-width="3" stroke-linecap="round"><path d="M30-20L10-27M-30-28L-10-33M26-38L11-41"/></g>`;
}).join('');

const pothos = () => {
  let s = '<path stroke="#2f6b45" stroke-width="2.5" fill="none" d="M62 124Q22 112 30 176M98 124Q132 116 126 160"/>';
  [[40, 120, -60], [28, 140, -120], [33, 162, -140], [120, 122, 70], [129, 146, 130], [66, 122, -35], [80, 118, 4], [96, 122, 40], [74, 108, -18], [92, 106, 22]]
    .forEach(([x, y, a]) => s += leaf(x, y, a, 28, 16, '#3d8257'));
  return s;
};

const snake = () => [[62, -16, 82], [74, -6, 112], [86, 3, 128], [96, 14, 94], [80, -1, 70]]
  .map(([x, a, len], i) => leaf(x, 124, a, len, 11, i % 2 ? '#2f6b45' : '#1f4a31')).join('');

const cactus = () => '<g stroke="#2f6b45" stroke-linecap="round" fill="none"><path stroke-width="30" d="M80 135V55"/><path stroke-width="17" d="M80 108H52V84M80 92H108V68"/></g><path stroke="#fbfcf8" stroke-width="2" stroke-dasharray="2 9" fill="none" d="M73 130V52M87 130V52"/>';

const SHELF = [
  { plant: 'fern', name: 'Boston fern', size: 'medium', mat: 'plastic', draw: fern, pot: [64, 54, '#10291c'] },
  { plant: 'monstera', name: 'Monstera', size: 'large', mat: 'glazed', draw: monstera, pot: [78, 62, '#1f4fd8'] },
  { plant: 'pothos', name: 'Pothos', size: 'small', mat: 'terracotta', draw: pothos, pot: [56, 50, '#b8603d'] },
  { plant: 'snake', name: 'Snake plant', size: 'medium', mat: 'terracotta', draw: snake, pot: [60, 56, '#b8603d'] },
  { plant: 'cactus', name: 'Cactus', size: 'small', mat: 'terracotta', draw: cactus, pot: [52, 42, '#b8603d'] },
];

const shelf = document.getElementById('shelf');
shelf.innerHTML = SHELF.map(p => `<li>
  <div class="art"><svg viewBox="0 0 160 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${p.plant === 'pothos' ? pot(...p.pot) + p.draw() : p.draw() + pot(...p.pot)}</svg></div>
  <div class="tag"><span class="name">${p.name}</span><b></b><span class="pot">${p.size} ${p.mat} pot</span></div>
</li>`).join('');

function updateShelf() {
  const season = document.querySelector('[name=ss]:checked').value;
  shelf.querySelectorAll('b').forEach((b, i) => {
    const p = SHELF[i];
    b.innerHTML = `${interval(p.plant, p.size, p.mat, season)} <small>days</small>`;
  });
}
document.getElementById('shelf-season').addEventListener('change', updateShelf);

const calc = document.getElementById('calc');
function updateCalc() {
  const f = new FormData(calc);
  const n = interval(f.get('plant'), f.get('size'), f.get('mat'), f.get('season'));
  document.getElementById('days').textContent = n;
  document.getElementById('unit').textContent = n === 1 ? 'day' : 'days';
  const today = new Date();
  document.getElementById('cal').innerHTML = Array.from({ length: 28 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    return `<li${i % n === 0 ? ' class="wet"' : ''}>${d.getDate()}</li>`;
  }).join('');
}
calc.addEventListener('change', updateCalc);
calc.addEventListener('submit', e => e.preventDefault());

document.querySelectorAll('[data-download]').forEach(a => {
  if (DOWNLOAD_URL) a.href = DOWNLOAD_URL;
});
// Until a real link exists, say so instead of failing silently.
if (!DOWNLOAD_URL) {
  document.querySelector('.end [data-download]').addEventListener('click', () => {
    document.getElementById('note').textContent = 'The download link is not connected yet.';
  });
}

// Start on the current season (northern hemisphere).
const now = ['winter', 'spring', 'summer', 'autumn'][Math.floor(((new Date().getMonth() + 1) % 12) / 3)];
document.querySelectorAll(`[name=ss][value=${now}], [name=season][value=${now}]`).forEach(r => r.checked = true);

updateShelf();
updateCalc();
