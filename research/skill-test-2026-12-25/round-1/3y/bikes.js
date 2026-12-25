/* Side-on bike drawings. Every type is a set of points; one function draws them all. */
const COLOURS = {
  Black:'#2f3432', Grey:'#97a19d', White:'#f7f7f2', Cream:'#efe0b6', Yellow:'#e3ab1c', Orange:'#e0651b',
  Red:'#c5282b', Purple:'#7b52a1', Navy:'#27478a', 'Light blue':'#80b5da', Teal:'#1f8f8a', Green:'#3d8b4b'
};
const TYPES = {
  road:    {name:'Road',         noun:'road bike',         R:[46,82],F:[153,82],r:30,tw:2.6,BB:[89,84],ST:[78,41],HT:[132,38],HB:[136,51],S:[75,28],bar:'drop'},
  flat:    {name:'Flat bar',     noun:'flat-bar bike',     R:[46,82],F:[152,82],r:30,tw:3.6,BB:[88,84],ST:[77,45],HT:[129,36],HB:[134,51],S:[73,28],bar:'flat'},
  mountain:{name:'Mountain',     noun:'mountain bike',     R:[46,82],F:[158,82],r:30,tw:6,  BB:[88,80],ST:[79,52],HT:[126,35],HB:[131,47],S:[72,31],bar:'flat',sus:1},
  step:    {name:'Step-through', noun:'step-through bike', R:[46,82],F:[152,82],r:30,tw:3.6,BB:[87,84],ST:[75,46],HT:[126,33],HB:[133,54],S:[71,31],bar:'swept',low:1,guards:1,rack:1},
  electric:{name:'Electric',     noun:'electric bike',     R:[46,82],F:[153,82],r:30,tw:4.6,BB:[89,83],ST:[77,45],HT:[128,34],HB:[134,52],S:[73,28],bar:'flat',guards:1,battery:1},
  folding: {name:'Folding',      noun:'folding bike',      R:[50,94],F:[148,94],r:18,tw:4,  BB:[88,90],ST:[83,68],HT:[132,60],HB:[136,74],S:[74,28],bar:'flat',stem:[126,25],beam:1},
  cargo:   {name:'Cargo',        noun:'cargo bike',        R:[34,84],F:[178,94],r:28,rf:18,tw:4.6,BB:[72,87],ST:[61,48],HT:[96,36],HB:[101,56],S:[57,31],bar:'swept',cargo:1,guards:1},
  kids:    {name:"Child's",      noun:"child's bike",      R:[62,90],F:[138,90],r:22,tw:4.6,BB:[95,91],ST:[88,69],HT:[121,55],HB:[125,67],S:[85,54],bar:'flat'}
};
const INK = '#16201b';

/* Which part of the bike a line of work is about, read from its words. */
function areaOf(text){
  const t = text.toLowerCase(), front = /front/.test(t);
  if (/brake|pad|rotor|hose|bleed/.test(t)) return front ? 'brakeF' : 'brakeR';
  if (/headset|steer|fork/.test(t)) return 'headset';
  if (/bar tape|handlebar|grip|lever|stem|bell/.test(t)) return 'cockpit';
  if (/saddle|seat/.test(t)) return 'saddle';
  if (/gear|derailleur|cassette|hanger|shift/.test(t)) return 'gears';
  if (/chain|crank|bottom bracket|pedal|motor/.test(t)) return 'drive';
  if (/tyre|puncture|tube|spoke|wheel|true|hub/.test(t)) return front ? 'wheelF' : 'wheelR';
  return null;
}

/* opts: marks [{n,done,area}], stand (true draws a repair stand), cls */
function bike(type, colour, opts = {}){
  const g = TYPES[type] || TYPES.flat, c = COLOURS[colour] || COLOURS.Grey;
  const rf = g.rf || g.r, {R,F,BB,ST,HT,HB,S} = g;
  const L = (a,b) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  const bar = g.stem || [HT[0]-2, HT[1]-8];
  let back = '', o = '';

  const wheel = (p, r) => {
    let sp = '';
    for (let i = 0; i < 9; i++){ const a = i*Math.PI/9+.2; sp += L([p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r].map(n=>+n.toFixed(1)),[p[0]-Math.cos(a)*r,p[1]-Math.sin(a)*r].map(n=>+n.toFixed(1))); }
    return `<path d="${sp}" stroke="${INK}" stroke-width=".5" opacity=".38"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" stroke="${INK}" stroke-width="${g.tw}"/><circle cx="${p[0]}" cy="${p[1]}" r="${r-g.tw/2-1.6}" stroke="${INK}" stroke-width=".7" opacity=".6"/><circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="${INK}"/>`;
  };
  o += wheel(R, g.r) + wheel(F, rf);

  if (g.guards){
    const arc = (p,r,a,b) => { const q = t => [(p[0]+Math.cos(t)*r).toFixed(1),(p[1]+Math.sin(t)*r).toFixed(1)]; return `M${q(a).join(' ')}A${r} ${r} 0 0 1 ${q(b).join(' ')}`; };
    o += `<path d="${arc(R,g.r+4.6,-3.3,-.55)}${arc(F,rf+4.6,-2.7,-.45)}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  if (g.rack) o += `<path d="M36 45H72M44 45L${R[0]} ${R[1]}" stroke="${INK}" stroke-width="1.6"/>`;

  // chain, then frame drawn twice so pale frames keep an edge
  o += `<path d="${L([R[0],R[1]-3.4],[BB[0],BB[1]-6.4])}${L([R[0],R[1]+3.4],[BB[0],BB[1]+6.4])}" stroke="${INK}" stroke-width=".9"/>`;
  let f = L(R,BB) + L(R,[ST[0]+.6,ST[1]+3]) + L(BB,ST) + L(HT,HB);
  if (g.cargo) f += L(ST,HT) + L(HB,BB) + `M${BB[0]} ${BB[1]}L112 93H158L166 72`;
  else if (g.beam) f += `M${ST[0]+1} ${ST[1]+10}L${HB[0]-1} ${HB[1]-5}`;
  else if (g.low) f += `M${ST[0]+4} ${ST[1]+15}C98 72 116 62 ${HT[0]+2} ${HT[1]+7}M${BB[0]} ${BB[1]}C104 79 122 68 ${HB[0]-1} ${HB[1]-2}`;
  else f += L(ST,HT) + L(BB,HB);
  const forkTop = g.cargo ? [166,72] : HB;
  const fork = `M${forkTop.join(' ')}Q${forkTop[0]+(F[0]-forkTop[0])*.35} ${forkTop[1]+(F[1]-forkTop[1])*.62} ${F.join(' ')}`;
  const w = g.beam ? 5 : g.battery ? 4.6 : 3.6;
  o += `<path d="${L(ST,S)}${L(HT,bar)}" stroke="${INK}" stroke-width="2.2"/>`;
  o += `<path d="${f}${g.sus?'':fork}" stroke="${INK}" stroke-width="${w+1.6}"/><path d="${f}${g.sus?'':fork}" stroke="${c}" stroke-width="${w}"/>`;
  if (g.sus) o += `<path d="${L(HB,F)}" stroke="${INK}" stroke-width="5"/><path d="${L(HB,[HB[0]+(F[0]-HB[0])*.42,HB[1]+(F[1]-HB[1])*.42])}" stroke="#cfd6d1" stroke-width="2.4"/>`;
  if (g.battery) o += `<path d="${L([BB[0]+10,BB[1]-10.5],[HB[0]-9,HB[1]+4])}" stroke="${INK}" stroke-width="8" stroke-linecap="butt"/>`;
  if (g.cargo) o += `<path d="M108 58L164 52L156 88H113Z" fill="#d8b98a" stroke="${INK}" stroke-width="1.6"/><path d="M110 68L161 63M111.500 78L158.500 75" stroke="${INK}" stroke-width=".7" opacity=".55"/>`;

  // cranks, saddle, bars
  o += `<circle cx="${BB[0]}" cy="${BB[1]}" r="6.4" fill="#fff" stroke="${INK}" stroke-width="1.7"/><path d="M${BB[0]-9} ${BB[1]+7}L${BB[0]+9} ${BB[1]-7}M${BB[0]-12.500} ${BB[1]+7}h7M${BB[0]+5.500} ${BB[1]-7}h7" stroke="${INK}" stroke-width="1.9"/>`;
  o += `<path d="M${S[0]-9} ${S[1]-1.500}Q${S[0]-3} ${S[1]-3} ${S[0]+11} ${S[1]-.5}" stroke="${INK}" stroke-width="4"/>`;
  const [x,y] = bar;
  o += {drop:`<path d="M${x} ${y+1}L${x+9} ${y}C${x+19} ${y-1} ${x+19} ${y+14} ${x+7} ${y+13}" stroke="${INK}" stroke-width="2.8"/>`,
        flat:`<path d="M${x-7} ${y-.5}L${x+4} ${y}" stroke="${INK}" stroke-width="3.6"/>`,
        swept:`<path d="M${x+3} ${y+1}Q${x+1} ${y-5} ${x-15} ${y-1}" stroke="${INK}" stroke-width="3"/>`}[g.bar];

  if (opts.stand){
    const cy = (ST[1]+S[1])/2 + (g.beam?-6:0), cx = S[0]+(ST[0]-S[0])*.5, px = Math.max(16, cx-44);
    back = `<path d="M${px} ${cy-8}V140M${px} 118L${px-15} 141M${px} 118L${px+38} 141" stroke="#7d8d83" stroke-width="4.500"/><path d="M${px} ${cy}H${cx-5}" stroke="#7d8d83" stroke-width="5"/><circle cx="${px}" cy="${cy}" r="5" fill="#5c6b62"/>`;
    o += `<rect x="${cx-8}" y="${cy-5.500}" width="14" height="11" rx="2" fill="#5c6b62" stroke="${INK}" stroke-width="1.200"/>`;
  }

  let marks = '';
  if (opts.marks){
    const spot = {
      wheelR:[[R[0]-g.r*.72,R[1]+g.r*.7],[R[0]-g.r-8,R[1]+g.r+6]],
      wheelF:[[F[0]+rf*.72,F[1]+rf*.7],[F[0]+rf+8,F[1]+rf+6]],
      gears:[[R[0]+3,R[1]+5],[R[0]+16,124]], drive:[[BB[0],BB[1]+6],[BB[0]+8,124]],
      brakeR:[[R[0]-6,R[1]-g.r],[R[0]-24,R[1]-g.r-15]], brakeF:[[F[0]+5,F[1]-rf],[F[0]+24,F[1]-rf-15]],
      headset:[[HT[0]+2,HT[1]+5],[HT[0]-22,HT[1]-16]], cockpit:[[bar[0]+4,bar[1]-1],[bar[0]+14,bar[1]-14]],
      saddle:[[S[0],S[1]-3],[S[0]-16,S[1]-16]]
    }, used = {};
    for (const m of opts.marks){
      const s = spot[m.area]; if (!s) continue;
      const k = used[m.area] = (used[m.area]||0)+1, dx = (k-1)*16;
      if (k === 1) marks += `<path d="${L(s[0],s[1])}" stroke="${INK}" stroke-width=".9"/><circle cx="${s[0][0]}" cy="${s[0][1]}" r="1.8" fill="${INK}"/>`;
      marks += `<g class="mark${m.done?' done':''}" data-n="${m.n}"><circle cx="${s[1][0]+dx}" cy="${s[1][1]}" r="7.500"/><text x="${s[1][0]+dx}" y="${s[1][1]+3.300}">${m.n}</text></g>`;
    }
  }
  const up = opts.marks?.some(m => ['headset','cockpit','saddle'].includes(m.area)), down = opts.marks?.some(m => m.area && !['headset','cockpit','saddle'].includes(m.area));
  const box = opts.marks ? `-14 ${up?2:16} 236 ${(down?136:120)-(up?2:16)}` : opts.stand ? '-4 8 208 136' : '4 14 198 102';
  return `<svg class="bike ${opts.cls||''}" viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${colour} ${g.noun}">${back}${o}${marks}</svg>`;
}

function emptyStand(){
  return `<svg class="bike" viewBox="-4 8 208 136" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M78 28V140M78 118L63 141M78 118L116 141" stroke="#7d8d83" stroke-width="4.500"/><path d="M78 36H116" stroke="#7d8d83" stroke-width="5"/><circle cx="78" cy="36" r="5" fill="#5c6b62"/><path d="M116 29h9M116 43h9M116 29v14" stroke="#5c6b62" stroke-width="4"/></svg>`;
}
