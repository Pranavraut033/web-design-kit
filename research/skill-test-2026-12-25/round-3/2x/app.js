// Scrub the sample month; scrolling the story moves the same cursor.
(() => {
  const v = [212,209,214,211,213,210,212,213,251,249,252,250,253,248,251,250,252,249,251,250,362,361,364,362,360,363,362,361,364,362];
  const $ = id => document.getElementById(id);
  const input = $('day'), plot = $('plot'), pin = document.querySelector('.pin');
  document.documentElement.classList.add('js');
  function show(day) {
    const amount = v[day - 1];
    input.value = day;
    input.setAttribute('aria-valuetext', `March ${day}, $${amount} a day`);
    $('when').textContent = `Spend on Mar ${day}`;
    $('amount').textContent = `$${amount}/day`;
    $('cursor').style.left = `${(day - .5) / 30 * 100}%`;
    $('dot').style.top = `${(400 - amount) / 250 * 100}%`;
    const which = day >= 21 ? 'b' : day >= 9 ? 'a' : 'none';
    for (const m of document.querySelectorAll('[data-msg]')) m.hidden = m.dataset.msg !== which;
  }
  input.addEventListener('input', () => show(+input.value));
  const at = e => {
    const r = plot.getBoundingClientRect();
    show(Math.min(30, Math.max(1, Math.ceil((e.clientX - r.left) / r.width * 30))));
  };
  plot.addEventListener('pointerdown', e => { plot.setPointerCapture(e.pointerId); at(e); });
  plot.addEventListener('pointermove', e => { if (plot.hasPointerCapture(e.pointerId)) at(e); });
  // Only where the chart stays pinned beside the story.
  const wide = matchMedia('(min-width: 901px)');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting && wide.matches) {
      show(+e.target.dataset.day);
      pin.classList.toggle('hl', 'hl' in e.target.dataset);
    }
  }, { rootMargin: '-50% 0px -49% 0px' });
  document.querySelectorAll('[data-day]').forEach(s => io.observe(s));
})();
