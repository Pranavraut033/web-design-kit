const stage = document.querySelector('.stage');
const rows = [...stage.querySelectorAll('.stack li')];
const steps = [...document.querySelectorAll('.step')];
const status = document.getElementById('status');
const next = document.getElementById('next');
const names = rows.map(r => r.querySelector('.title').textContent);
const others = [['An', 'Be'], ['Ch', 'De'], [], []];
let vote = null, step = 0;

function render(justVoted) {
  stage.dataset.step = step;
  // Outside the voting step the story shows the finished club, so an unmade vote counts as Frankenstein.
  const mine = step === 1 ? null : vote ?? (step === 2 ? null : 0);
  const counts = others.map((o, i) => o.length + (mine === i ? 1 : 0));
  const top = Math.max(...counts);
  const leaders = counts.flatMap((c, i) => c === top ? [i] : []);
  const winner = step !== 1 && leaders.length === 1 ? leaders[0] : null;
  rows.forEach((row, i) => {
    row.classList.toggle('won', winner === i);
    const b = row.querySelector('button');
    b.setAttribute('aria-pressed', mine === i);
    b.setAttribute('aria-disabled', step === 1);
    row.querySelector('.votes').innerHTML = others[i].map(n => `<i>${n}</i>`).join('') +
      (mine === i ? `<i class="you${justVoted ? ' new' : ''}">You</i>` : '');
  });
  const text = step === 1 ? 'Four books suggested.'
    : winner !== null ? `${names[winner]} wins with ${top} of 5 votes.`
    : mine === null ? 'Two votes each. Tap a book to break the tie.'
    : 'Still level. Move your vote to break the tie.';
  if (status.textContent !== text) status.textContent = text;
  next.textContent = winner !== null ? names[winner] : step === 1 ? 'not chosen yet' : 'it’s a tie';
}

rows.forEach((row, i) => row.querySelector('button').addEventListener('click', () => {
  if (step === 1) return;
  vote = i;
  render(true);
}));

function onScroll() {
  const line = innerHeight * 0.7;
  const now = steps.reduce((a, s) => s.getBoundingClientRect().top < line ? +s.dataset.step : a, 0);
  if (now !== step) { step = now; render(); }
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
render();
onScroll();

const form = document.querySelector('form');
const club = document.getElementById('club');
const err = document.getElementById('err');
const done = document.getElementById('done');
club.addEventListener('input', () => { err.textContent = ''; done.textContent = ''; club.removeAttribute('aria-invalid'); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = club.value.trim();
  if (!name) {
    club.setAttribute('aria-invalid', 'true');
    err.textContent = 'Type a name for your club.';
    club.focus();
    return;
  }
  done.textContent = `“${name}” is a good name. No club was created and nothing was sent, because this preview isn’t connected yet.`;
});
