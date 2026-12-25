// The page is complete without this file. It adds the scrubber and the pinned scroll story.
(() => {
  const root = document.documentElement;
  const story = document.querySelector('.story');
  const paper = document.querySelector('.paper');
  const input = document.getElementById('day');
  const out = document.getElementById('day-out');
  const alertCard = document.querySelector('.alert');
  const beats = [...document.querySelectorAll('.beat')];
  const marks = [...document.querySelectorAll('.mark')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const roomy = matchMedia('(min-height: 620px)');
  let manual = false;

  function show(value) {
    const day = Math.round(value);
    const p = (value - 1) / 29 * 100;
    paper.style.setProperty('--p', p + '%');
    input.value = value;
    out.textContent = 'Day ' + day;
    input.setAttribute('aria-valuetext',
      'Day ' + day + ' of 30, ' + (day >= 19 ? 'bill has gone up after "add nightly export job"' : 'bill is level'));
    marks.forEach(m => m.classList.toggle('off', day < +m.dataset.day));
    alertCard.classList.toggle('off', day < 22);
    const beat = day < 19 ? 0 : day < 22 ? 1 : 2;
    beats.forEach((b, i) => b.classList.toggle('on', i === beat));
  }

  function fromScroll() {
    if (!root.classList.contains('pinned')) return;
    const r = story.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    // start part-way so the first screen already shows a trace; finish early so the answer can be read
    show(Math.min(30, 8 + t * 30));
  }

  function setMode() {
    const pin = !reduced.matches && roomy.matches;
    root.classList.toggle('pinned', pin);
    manual = false;
    if (pin) fromScroll(); else show(30);
  }

  input.disabled = false;
  input.parentElement.hidden = false;
  input.addEventListener('input', () => { manual = true; show(+input.value); });

  // drag the pen on the paper itself
  const toDay = e => {
    const r = paper.getBoundingClientRect();
    manual = true;
    show(1 + 29 * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  paper.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    paper.setPointerCapture(e.pointerId);
    toDay(e);
  });
  paper.addEventListener('pointermove', e => { if (paper.hasPointerCapture(e.pointerId)) toDay(e); });

  let lastY = scrollY;
  addEventListener('scroll', () => {
    if (manual && Math.abs(scrollY - lastY) < 40) return;
    manual = false;
    lastY = scrollY;
    fromScroll();
  }, { passive: true });
  input.addEventListener('pointerdown', () => { lastY = scrollY; });
  paper.addEventListener('pointerdown', () => { lastY = scrollY; });
  addEventListener('resize', () => { if (!manual) fromScroll(); });
  reduced.addEventListener('change', setMode);
  roomy.addEventListener('change', setMode);
  setMode();
})();
