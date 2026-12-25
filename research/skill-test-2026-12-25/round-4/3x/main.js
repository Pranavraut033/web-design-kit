// Drives the hero illustration. The page is complete without it.
(() => {
  // Example numbers only: days in summer, medium plastic pot.
  const BASE = { monstera: 8, snake: 16, fern: 4, lily: 6 };
  const NAME = { monstera: 'monstera', snake: 'snake plant', fern: 'fern', lily: 'peace lily' };
  const FACTOR = { clay: .75, plastic: 1, small: .8, large: 1.3, spring: 1.2, summer: 1, autumn: 1.4, winter: 1.8 };
  const $ = id => document.getElementById(id);
  const stage = $('stage'), svg = $('heroPot'), day = $('day'), notice = $('notice');
  const group = svg.querySelector('.potg'), soil = svg.querySelector('.soil'), plant = svg.querySelector('.plant-use');
  const pick = n => document.querySelector(`input[name=${n}]:checked`).value;
  const mix = (a, b, t) => '#' + [0, 2, 4].map(i =>
    Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');

  function render(announce) {
    const p = pick('plant'), mat = pick('mat'), size = pick('size'), season = pick('season');
    const total = Math.round(BASE[p] * FACTOR[mat] * FACTOR[size] * FACTOR[season]);
    day.max = total;
    const d = Math.min(+day.value, total), left = total - d, dry = d / total;
    const wasDue = notice.classList.contains('due');

    stage.className = 'stage ' + season;
    group.setAttribute('class', `potg ${mat} ${size}`);
    group.setAttribute('transform', `translate(200 440) scale(${size === 'small' ? .82 : 1})`);
    plant.setAttribute('href', '#p-' + p);
    plant.style.transform = `scale(${1 + dry * .05}, ${1 - dry * (p === 'snake' ? .04 : .14)})`;
    soil.style.fill = mix('3a241b', 'b4906a', dry);

    const count = left === 1 ? '1 day' : `${left} days`;
    svg.querySelector('.tag-n').textContent = left || '!';
    svg.querySelector('.tag-u').textContent = left === 0 ? 'water' : left === 1 ? 'day' : 'days';
    $('when').textContent = left ? `Fernwell, in ${count}` : 'Fernwell, now';
    $('msg').textContent = `Your ${NAME[p]} needs water${left ? '.' : ' today.'}`;
    notice.classList.toggle('due', !left);
    $('dayOut').textContent = d ? `Day ${d} of ${total}` : 'Today';
    day.setAttribute('aria-valuetext', `Day ${d} of ${total}`);
    svg.setAttribute('aria-label', `Drawing of a ${NAME[p]} in a ${size} ${mat} pot. ${left ? count + ' until water.' : 'Water today.'}`);
    if (announce || (!left && !wasDue)) $('live').textContent = left ? `${NAME[p]}: water in ${count}.` : `Your ${NAME[p]} needs water today.`;
  }

  stage.addEventListener('change', e => {
    if (e.target.type === 'radio') { day.value = 0; render(true); }
  });
  day.addEventListener('input', () => render(false));
  $('pour').addEventListener('click', () => {
    svg.classList.remove('pouring'); void svg.getBoundingClientRect(); svg.classList.add('pouring');
    day.value = 0; render(true);
  });
  render(false);
})();
