// Progressive only: every word and picture is already in the HTML.
const still = matchMedia('(prefers-reduced-motion: reduce)');

// Replay the month: a native range input laid over the chart.
const replay = document.getElementById('replay');
const day = document.getElementById('day');
const out = document.getElementById('out');
const cost = [40,41,41,40,42,41,40,41,42,41,40,41,41,42,40,41,41,68,68,69,68,67,68,68,69,68,68,67,68,68];
let raf = 0;
function show(d) {
  const n = Math.round(d);
  replay.style.setProperty('--p', (d - 1) / 29 * 100 + '%');
  replay.classList.toggle('pre', n < 18);
  out.innerHTML = '<b>' + n + ' Nov</b> $' + cost[n - 1];
  day.setAttribute('aria-valuetext', n + ' November, ' + cost[n - 1] + ' dollars a day' + (n < 18 ? '' : ', after the jump'));
}
day.hidden = document.getElementById('hint').hidden = false;
show(+day.value);
const stop = () => cancelAnimationFrame(raf);
day.addEventListener('input', () => { stop(); show(+day.value); });
day.addEventListener('pointerdown', stop);
day.addEventListener('keydown', stop);
// The pen draws the month once on arrival (under 2 s).
if (!still.matches && scrollY < 100) {
  const t0 = performance.now();
  const draw = now => {
    const k = Math.min(1, Math.max(0, now - t0) / 1800);
    day.value = 1 + 29 * k;
    show(1 + 29 * k);
    if (k < 1) raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
}

// Scroll story: on wide screens the pictures move into one pinned stage.
const story = document.querySelector('.story');
const steps = [...story.querySelectorAll('.step')];
const shots = steps.map(s => s.querySelector('.shot'));
const wide = matchMedia('(min-width: 861px) and (min-height: 600px)');
const pin = document.createElement('div');
pin.className = 'pin';
let on = 0;
function mark(i) {
  on = i;
  steps.forEach((s, j) => s.classList.toggle('on', j === i));
  shots.forEach((s, j) => s.classList.toggle('on', j === i));
}
function layout() {
  story.classList.toggle('pinned', wide.matches);
  if (wide.matches) { pin.append(...shots); story.querySelector('.steps').append(pin); }
  else { steps.forEach((s, i) => s.append(shots[i])); pin.remove(); }
  mark(on);
}
function follow() {
  let i = 0;
  steps.forEach((s, j) => { if (s.getBoundingClientRect().top < innerHeight * .55) i = j; });
  if (i !== on) mark(i);
}
wide.addEventListener('change', layout);
addEventListener('scroll', follow, { passive: true });
layout();
follow();
