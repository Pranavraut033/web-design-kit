/* Side-on bike drawings. Each type is a set of joints; everything else hangs off them. */
const Bikes = (() => {
  const TYPES = {
    road: { label: 'Road', r: 34, rear: [58, 104], front: [182, 104], bb: [105, 109], seat: [89, 54], saddle: [85, 40], top: [157, 50], low: [161, 65], bars: 'drop' },
    hybrid: { label: 'Hybrid', r: 34, rear: [58, 104], front: [182, 104], bb: [105, 109], seat: [91, 58], saddle: [86, 38], top: [154, 46], low: [159, 64], bars: 'flat' },
    mountain: { label: 'Mountain', r: 35, tyre: 7, rear: [57, 103], front: [186, 103], bb: [105, 105], seat: [95, 66], saddle: [87, 40], top: [152, 46], low: [157, 62], bars: 'flat', shock: true },
    step: { label: 'Step-through', r: 35, rear: [58, 103], front: [184, 103], bb: [106, 109], seat: [91, 58], saddle: [86, 38], top: [152, 40], low: [158, 64], bars: 'swept', loop: true, basket: true, guards: true },
    folding: { label: 'Folding', r: 21, rear: [70, 117], front: [180, 117], bb: [108, 112], seat: [103, 84], saddle: [94, 36], top: [161, 76], low: [165, 92], stem: [155, 34], bars: 'flat', beam: true, guards: true },
    electric: { label: 'Electric', r: 34, rear: [58, 104], front: [182, 104], bb: [105, 109], seat: [91, 58], saddle: [86, 38], top: [154, 44], low: [159, 64], bars: 'swept', battery: true, guards: true },
    cargo: { label: 'Cargo', r: 31, rear: [44, 107], front: [212, 117], rf: 21, bb: [88, 111], seat: [76, 62], saddle: [71, 42], top: [122, 48], low: [126, 72], bars: 'swept', box: true },
    kids: { label: 'Kids', r: 26, rear: [74, 112], front: [170, 112], bb: [112, 114], seat: [101, 78], saddle: [96, 62], top: [148, 62], low: [153, 78], bars: 'flat' },
  };

  const PAINT = {
    black: ['Black', '#26302D'], white: ['White', '#F4F6F2'], silver: ['Silver', '#AEB9B8'], red: ['Red', '#C8282C'],
    orange: ['Orange', '#EC7A1C'], yellow: ['Yellow', '#F2C21B'], green: ['Green', '#2F9460'], sky: ['Light blue', '#78B9D6'],
    navy: ['Dark blue', '#2B4C9B'], plum: ['Purple', '#7D4687'],
  };

  const line = (...pts) => 'M' + pts.map(p => p.join(' ')).join('L');
  const mid = (a, b, t = .5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const n = v => Math.round(v * 10) / 10;

  function wheel([x, y], r, tyre = 5) {
    let spokes = '';
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI / 9 + .15, c = Math.cos(a) * (r - 4), s = Math.sin(a) * (r - 4);
      spokes += `M${n(x - c)} ${n(y - s)}L${n(x + c)} ${n(y + s)}`;
    }
    return `<circle class="b-tyre" cx="${x}" cy="${y}" r="${r}" stroke-width="${tyre}"/>` +
      `<path class="b-spokes" d="${spokes}"/><circle class="b-solid" cx="${x}" cy="${y}" r="3.5"/>`;
  }

  function bars(kind, [x, y]) {
    if (kind === 'drop') return `M${x} ${y}l2-9h12c7 0 9 6 6 10s-7 5-11 4`;
    if (kind === 'swept') return `M${x} ${y}l-3-12c-1-4-6-4-10-2l-9 4`;
    return `M${x} ${y}l-3-11h-8M${x - 3} ${y - 11}h7`;
  }

  /* Where a piece of work sits on this bike. */
  function spot(g, zone) {
    const rf = g.rf || g.r;
    return {
      'front wheel': [g.front[0], g.front[1], rf * .62], 'rear wheel': [g.rear[0], g.rear[1], g.r * .62],
      'front brake': [g.front[0] - rf * .35, g.front[1] - rf * .93, 13], 'rear brake': [g.rear[0] + g.r * .35, g.rear[1] - g.r * .93, 13],
      drivetrain: [g.bb[0], g.bb[1], 17], saddle: [g.saddle[0] - 1, g.saddle[1] + 2, 16],
      bars: [(g.stem || g.top)[0], (g.stem || g.top)[1] - 7, 19], frame: [...mid(g.bb, g.low, .5), 17],
      motor: [...mid(g.bb, g.low, .5), 18],
    }[zone];
  }

  /* One loop of wax crayon: starts and ends without quite meeting. */
  const crayon = ([x, y, r], zone) => `<path class="b-mark" pathLength="1" data-zone="${zone}" d="M${n(x - r * .5)} ${n(y - r * .98)}` +
    `C${n(x + r * .5)} ${n(y - r * 1.45)} ${n(x + r * 1.35)} ${n(y - r * .5)} ${n(x + r * 1.1)} ${n(y + r * .3)}` +
    `S${n(x + r * .1)} ${n(y + r * 1.3)} ${n(x - r * .55)} ${n(y + r * 1.02)}` +
    `S${n(x - r * 1.35)} ${n(y - r * .1)} ${n(x - r * .85)} ${n(y - r * .72)}S${n(x - r * .1)} ${n(y - r * 1.12)} ${n(x + r * .28)} ${n(y - r * 1.02)}"/>`;

  /* opts: marks (zones to ring), stand (held in a repair stand), label */
  function draw(type, paint, { marks = [], stand = false, label = '' } = {}) {
    const g = TYPES[type] || TYPES.hybrid, colour = (PAINT[paint] || PAINT.black)[1];
    const { rear, front, bb, seat, saddle, top, low } = g;

    let tubes = line(rear, bb, seat, rear) + line(top, low);
    if (g.beam) tubes += line(seat, bb) + line(mid(seat, bb, .35), low);
    else if (g.loop) tubes += `${line(low, bb)}M${top[0] + 2} ${top[1] + 11}C${top[0] - 12} ${top[1] + 40} ${bb[0] + 22} ${bb[1] - 26} ${mid(seat, bb, .55).join(' ')}`;
    else tubes += line(seat, top) + line(low, bb);
    if (g.box) tubes += line(bb, [140, 122], [190, 122], [198, 96]);
    const fork = g.box ? line([198, 94], front) : g.shock ? line(low, front) : `M${low.join(' ')}Q${low[0] + 8} ${mid(low, front, .7)[1]} ${front.join(' ')}`;

    const guard = ([x, y], r) => `M${n(x - r * .95)} ${n(y - r * .3)}A${r} ${r} 0 0 1 ${n(x + r * .75)} ${n(y - r * .66)}`;
    const body = [
      wheel(rear, g.r, g.tyre), wheel(front, g.rf || g.r, g.tyre),
      g.guards ? `<path class="b-line" d="${guard(rear, g.r + 6)}${guard(front, g.r + 6)}"/>` : '',
      `<path class="b-thin" d="M${rear[0]} ${rear[1] - 4}L${bb[0]} ${bb[1] - 8}M${rear[0]} ${rear[1] + 4}L${bb[0]} ${bb[1] + 8}"/>`,
      `<path class="b-line" d="${line(seat, saddle)}${g.stem ? line(top, g.stem) : ''}${bars(g.bars, g.stem || top)}"/>`,
      `<path class="b-edge" d="${tubes}${fork}"/><path class="b-paint" stroke="${colour}" d="${tubes}${fork}"/>`,
      g.shock ? `<path class="b-shock" d="${line(mid(low, front, .08), mid(low, front, .5))}"/>` : '',
      g.battery ? `<path class="b-battery" d="${line(mid(bb, low, .25), mid(bb, low, .78))}"/>` : '',
      g.box ? `<path class="b-box" fill="${colour}" d="M128 76h62l-8 40h-46z"/>` : '',
      g.basket ? `<path class="b-basket" d="M160 34h28l-4 20h-20zM162 41h25M163 48h22M170 34l1 20M179 34l-1 20"/>` : '',
      `<path class="b-saddle" d="M${saddle[0] - 12} ${saddle[1] - 2}q8-3 13 0t11 1"/>`,
      `<circle class="b-ring" cx="${bb[0]}" cy="${bb[1]}" r="8"/><path class="b-line" d="M${bb[0] - 6} ${bb[1] - 12}l12 24m-5 0h10M${bb[0] - 11} ${bb[1] - 12}h10"/>`,
    ].join('');

    const y = mid(seat, saddle, .5)[1];
    const held = stand ? `<path class="b-stand" d="M8 164V${n(y - 10)}M-6 164H30M8 ${n(y)}H${n(seat[0] - 10)}"/><rect class="b-clamp" x="${n(mid(seat, saddle, .5)[0] - 9)}" y="${n(y - 7)}" width="17" height="14" rx="3"/>` : '';
    const rings = [...new Set(marks)].map(z => spot(g, z) ? crayon(spot(g, z), z) : '').join('');
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
    return `<svg class="bike" viewBox="${stand ? '-10 14 260 154' : '8 16 236 130'}" ${a11y}>${stand ? held.replace(/<rect.*/, '') : ''}${body}${stand ? held.slice(held.indexOf('<rect')) : ''}${rings}</svg>`;
  }

  /* Reads a line of work the way it is written on a ticket. */
  function zoneOf(text) {
    const t = text.toLowerCase(), end = /\bfront\b/.test(t) ? 'front' : 'rear';
    if (/batter|motor|controller|display|charg/.test(t)) return 'motor';
    if (/brake|pads?\b|rotor|bleed|caliper/.test(t)) return `${end} brake`;
    if (/chain|cassette|gear|derailleur|crank|bottom bracket|pedal|mech\b|sprocket/.test(t)) return 'drivetrain';
    if (/wheel|tyre|puncture|tube\b|spoke|\btrue\b|valve|rim\b|hub\b/.test(t)) return `${end} wheel`;
    if (/headset|bars?\b|handlebar|stem|steer|grip|lever|shifter|bell/.test(t)) return 'bars';
    if (/saddle|seat/.test(t)) return 'saddle';
    if (/hinge|frame|respray/.test(t)) return 'frame';
    return '';
  }

  return { TYPES, PAINT, draw, zoneOf };
})();
