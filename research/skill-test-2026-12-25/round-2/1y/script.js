// The card follows the story: scrolling shows an example vote and date until the visitor chooses their own.
// The page is complete without this file; the card's radios and stamps work from CSS alone.
(() => {
  const card = document.getElementById('card');
  const form = card.querySelector('form');
  const result = document.getElementById('result');
  const live = document.getElementById('live');
  const steps = [...document.querySelectorAll('.step')];
  const books = [...form.querySelectorAll('[name=book]')];
  const dates = [...form.querySelectorAll('[name=date]')];
  const picked = list => list.find(i => i.checked);
  let step = 0;

  function render() {
    card.dataset.step = step;
    const book = picked(books), date = picked(dates);
    // examples appear only where the visitor has not chosen, and are never checked for them
    books[0].parentNode.classList.toggle('ex', !book && step >= 2);
    dates[0].parentNode.classList.toggle('ex', !date && step >= 3);
    const b = book ? book.value : step >= 2 ? books[0].value : '';
    const d = date ? date.value : step >= 3 ? dates[0].value : '';
    // label whatever the visitor did not choose themselves
    const eg = (book || !b) && (date || !d) ? '' :
      !book && !date ? 'Example: ' : book ? 'Your book, example date: ' : 'Your date, example book: ';
    result.textContent =
      b && d ? `${eg}${b}, ${d}.` :
      b ? `${eg}${b} gets the vote. Now the date.` :
      d ? `${d}. Now vote for a book.` :
      'Tap a book to vote, then tap a date.';
  }

  form.addEventListener('change', () => { render(); live.textContent = result.textContent; });

  let queued = false;
  function onScroll() {
    queued = false;
    // on a phone the card is pinned at the top, so a step takes over lower down
    const line = innerHeight * (innerWidth <= 860 ? 0.85 : 0.6);
    const next = steps.reduce((n, s) => s.getBoundingClientRect().top < line ? +s.dataset.step : n, 0);
    if (next !== step) { step = next; render(); }
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  render();
})();
