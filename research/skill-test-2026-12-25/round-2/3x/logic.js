// Pure date and streak logic. A habit is {id, name, days: [0-6], since: key, done: {key: true}}.
const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
const due = (h, d) => key(d) >= h.since && h.days.includes(d.getDay());

// Off days neither break nor extend a streak; an unticked today is still open.
function currentStreak(h, today) {
  let n = 0;
  for (let d = today; key(d) >= h.since; d = addDays(d, -1)) {
    if (!due(h, d)) continue;
    if (h.done[key(d)]) n++;
    else if (key(d) !== key(today)) break;
  }
  return n;
}

function bestStreak(h, today, span = 90) {
  let best = 0, run = 0;
  for (let i = span - 1; i >= 0; i--) {
    const d = addDays(today, -i);
    if (!due(h, d)) continue;
    if (h.done[key(d)]) best = Math.max(best, ++run);
    else run = 0;
  }
  return best;
}

function dayTally(habits, d) {
  const list = habits.filter(h => due(h, d));
  return { total: list.length, done: list.filter(h => h.done[key(d)]).length, list };
}

function sample(today) {
  let seed = 7;
  const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const all = [0, 1, 2, 3, 4, 5, 6];
  return [
    ['Drink water on waking', all, .92],
    ['Read 20 pages', all, .78],
    ['Walk for 30 minutes', all, .7],
    ['Strength training', [1, 3, 5], .75],
    ['Stretch before bed', all, .55],
    ['No phone after 10pm', [0, 1, 2, 3, 4], .62],
  ].map(([name, days, rate], i) => {
    const h = { id: 'h' + i, name, days, since: key(addDays(today, -89)), done: {} };
    for (let n = 89; n >= 0; n--) {
      const hit = rand() < rate;
      // Today starts partly ticked so there is something left to do.
      if (n ? hit : i < 2) h.done[key(addDays(today, -n))] = true;
    }
    return h;
  });
}
