/* Dates are day keys (YYYY-MM-DD, local time). */
const Day = {
  key: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
  date: k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); },
  today: () => Day.key(new Date()),
  add: (k, n) => { const d = Day.date(k); d.setDate(d.getDate() + n); return Day.key(d); },
  /* n working days from today; the workshop is shut on Sundays */
  work: n => {
    let k = Day.today();
    for (let left = Math.abs(n); left > 0;) { k = Day.add(k, Math.sign(n)); if (Day.date(k).getDay()) left--; }
    return k;
  },
  gap: (a, b) => Math.round((Day.date(a) - Day.date(b)) / 864e5),
  short: k => Day.date(k).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
  near: k => ({ '-1': 'yesterday', 0: 'today', 1: 'tomorrow' })[Day.gap(k, Day.today())] || Day.short(k),
};

const STAGES = [
  { id: 'waiting', name: 'Waiting', short: 'Waiting' },
  { id: 'stand', name: 'On the stand', short: 'Stand' },
  { id: 'parts', name: 'Waiting for parts', short: 'Parts' },
  { id: 'ready', name: 'Ready to collect', short: 'Ready' },
];

function sampleJobs() {
  const job = (id, customer, phone, bike, type, paint, stage, due, since, work, parts = [], notes = []) => ({
    id, customer, phone: `07700 900${phone}`, bike, type, paint, stage, due: Day.work(due), since: Day.work(since),
    work: work.map(w => ({ text: w.replace(/^\+/, ''), done: w[0] === '+' })),
    parts: parts.map(([name, state, eta]) => ({ name, state, eta: eta == null ? '' : Day.work(eta) })),
    notes: notes.map(([when, text]) => ({ on: Day.work(when), text })),
  });
  return [
    job(411, 'Priya Nair', 142, 'Brompton C Line', 'folding', 'red', 'waiting', -1, -3, ['Replace rear tyre', 'Adjust hub gear'],
      [['Marathon tyre, 16 inch', 'here']], [[-3, 'Slips out of second gear going uphill. She commutes on it, so she would like it back quickly.']]),
    job(413, 'Colin Baptiste', 187, 'Dawes Galaxy', 'road', 'green', 'waiting', 0, -2, ['Service bottom bracket', 'New bar tape'],
      [['Bar tape, black', 'here']], [[-2, 'Creaks on the left pedal stroke. Keep the old brass bell.']]),
    job(414, 'Hannah Reid', 233, 'Islabikes Beinn 20', 'kids', 'yellow', 'waiting', 1, -1, ['Fix front puncture', 'Raise saddle'],
      [['Inner tube, 20 inch', 'here']], [[-1, 'For her son. Saddle up by about two fingers.']]),
    job(415, 'Owen Price', 318, 'Specialized Rockhopper', 'mountain', 'silver', 'waiting', 2, -1, ['Bleed front brake', 'New chain'],
      [['Chain, 10-speed', 'here'], ['Mineral oil', 'here']], [[-1, 'Lever pulls to the bar.']]),
    job(416, 'Ayşe Demir', 406, 'Pashley Princess', 'step', 'sky', 'waiting', 3, 0, ['Straighten front wheel', 'Full service'],
      [], [[0, 'Hit a kerb. Fork looks fine, check it again with the wheel out.']]),
    job(407, 'Marta Zielińska', 151, 'Urban Arrow Family', 'cargo', 'black', 'stand', -1, -5, ['+Replace chain', 'New rear brake pads', 'Check steering cable at the bars'],
      [['Chain, e-bike', 'here'], ['Brake pads, 1 pair', 'here']], [[-5, 'Comes with the rain cover. It is folded on the shelf by the door.'], [-1, 'Chain done. Rear rotor is close to the limit but good for another set of pads.']]),
    job(409, 'Tom Ashdown', 275, 'Genesis Croix de Fer', 'road', 'navy', 'stand', 0, -3, ['+New gear cables', '+Bleed rear brake', 'True front wheel'],
      [['Gear cable set', 'here']], [[-3, 'Needs it for a long ride. Text him when it is done.']]),
    job(398, 'Daniel Osei', 362, 'Gazelle Ultimate', 'electric', 'silver', 'parts', -3, -8, ['Replace display', '+Update motor'],
      [['Display unit', 'ordered', 1]], [[-8, 'Display goes blank in the rain. Tested with ours, so it is not the wiring.'], [-3, 'Supplier sent the wrong one. Rang him, he is fine to wait.']]),
    job(403, 'Ruth Fielding', 219, 'Trek FX 2', 'hybrid', 'plum', 'parts', 1, -4, ['Replace right shifter', 'New gear cable'],
      [['Shifter, right, 8-speed', 'ordered', 0], ['Gear cable', 'here']], [[-4, 'Shifter snapped in a fall. Bars checked, no damage.']]),
    job(405, 'Leo Marchetti', 384, 'Cannondale Synapse', 'road', 'white', 'parts', 2, -4, ['Replace rear wheel', 'Move cassette across'],
      [['Rear wheel, 28 spoke', 'ordered', 4]], [[-4, 'Rim cracked at two spoke holes. He wants the same wheel again.']]),
    job(401, 'Sofia Lindqvist', 128, 'Ridgeback Speed', 'hybrid', 'orange', 'ready', -1, -1, ['+New rear tyre', '+Adjust gears'],
      [['Tyre, 700 x 35', 'here']], [[-1, 'Told her the front tyre has one more winter in it.']]),
    job(408, 'Ben Achterberg', 293, 'Cube Attention', 'mountain', 'black', 'ready', 0, 0, ['+Replace crank', '+New pedals'],
      [['Crankset, 32 tooth', 'here'], ['Flat pedals', 'here']], [[0, 'His old pedals are in the bag on the bars.']]),
  ];
}
