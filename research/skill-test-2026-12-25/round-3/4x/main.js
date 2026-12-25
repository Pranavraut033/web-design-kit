// Illustration only: the factors on each radio are made-up example values.
const scene = document.getElementById('scene');
const tagN = document.getElementById('tagN');
const readout = document.getElementById('readout');
const cells = [...document.querySelectorAll('#cells i')];
const replay = (el, cls) => { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); };
const picked = name => document.querySelector(`input[name=${name}]:checked`);

function update(changed) {
  const [plant, pot, season] = ['plant', 'pot', 'season'].map(picked);
  const days = Math.round(plant.dataset.f * pot.dataset.f * season.dataset.f);
  scene.dataset.plant = plant.value;
  scene.dataset.pot = pot.value;
  scene.dataset.season = season.value;
  if (tagN.textContent !== String(days)) { tagN.textContent = days; replay(tagN, 'roll'); }
  if (changed === 'plant') replay(scene.querySelector('.plants'), 'pop');
  if (changed === 'pot') replay(scene.querySelector('.pots'), 'pop');
  cells.forEach((c, i) => c.classList.toggle('w', (i + 1) % days === 0));
  readout.textContent = `${plant.dataset.name}, ${pot.dataset.name.toLowerCase()} pot, ${season.dataset.name.toLowerCase()}: water in ${days} days.`;
}
document.addEventListener('change', e => { if (e.target.matches('.seg input')) update(e.target.name); });
update(); // browsers may restore earlier choices on reload
