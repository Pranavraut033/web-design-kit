document.documentElement.classList.add('on');
const stage = document.querySelector('.stage');
const books = [...stage.querySelectorAll('.book')];
const steps = [...document.querySelectorAll('[data-stage]')];
const wide = matchMedia('(min-width: 901px)');
const stamp = document.querySelector('#stamp').parentElement;
let scrolled = 3;

function show(n) {
  if (stage.dataset.show === String(n)) return;
  stage.dataset.show = n;
  if (n === 3) land();
}
function land() {
  stamp.classList.remove('land');
  void stamp.offsetWidth; // restart the animation
  stamp.classList.add('land');
}

function count() {
  const totals = books.map(book => {
    const mine = book.querySelector('input').checked;
    const marks = book.querySelector('.marks');
    marks.querySelector('.you')?.remove();
    if (mine) marks.insertAdjacentHTML('beforeend', '<i class="you"></i>');
    const n = Number(book.dataset.base) + mine;
    book.querySelector('b').textContent = n;
    return n;
  });
  const top = Math.max(...totals);
  const leaders = books.filter((_, i) => totals[i] === top);
  books.forEach(b => b.classList.toggle('win', leaders.length === 1 && b === leaders[0]));
  const tie = leaders.length > 1;
  document.querySelector('#verdict').textContent = tie
    ? `${leaders.map(b => b.dataset.title).join(' and ')} are tied on ${top}. Your vote can settle it.`
    : `${leaders[0].dataset.title} leads with ${top} votes.`;
  document.querySelector('#stampbook').textContent = tie ? 'Book: tied' : leaders[0].dataset.title;
  document.querySelector('#stamp').textContent = stage.querySelector('[name=date]:checked').value;
}

stage.addEventListener('change', e => {
  count();
  if (e.target.name === 'date') { show(3); land(); }
  else if (stage.dataset.show === '1') show(2);
});

// The card follows the step being read. Narrow screens keep it finished.
function follow() {
  let n = 3;
  if (wide.matches) steps.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.55) n = Number(s.dataset.stage); });
  if (n !== scrolled) { scrolled = n; show(n); }
}
addEventListener('scroll', follow, { passive: true });
addEventListener('resize', follow);
count(); // browsers may restore an earlier choice on reload
follow();
