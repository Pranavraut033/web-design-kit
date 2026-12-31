#!/usr/bin/env node
// WCAG contrast ratio. Usage: node contrast.mjs <foreground> <background>
// Colours: #rgb, #rrggbb, #rrggbbaa, rgb() or rgba(). Alpha on the foreground only.
const usage = () => {
  console.error('Usage: node contrast.mjs <fg> <bg>  (hex or rgb())');
  process.exit(1);
};
const parse = (s) => {
  const m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
  if (m) {
    const alpha = m[4] === undefined ? 1 : parseFloat(m[4]) / (m[4].endsWith('%') ? 100 : 1);
    return [m[1] / 255, m[2] / 255, m[3] / 255, alpha];
  }
  let h = s.replace(/^#/, '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (!/^([0-9a-f]{6}|[0-9a-f]{8})$/i.test(h)) usage();
  return h.match(/../g).map((x) => parseInt(x, 16) / 255);
};
if (process.argv.length !== 4) usage();
const [fg, bg] = process.argv.slice(2).map(parse);
if (bg.length === 4 && bg[3] < 1) {
  console.error('Background must be opaque: flatten it onto what is behind it first.');
  process.exit(1);
}
const a = fg[3] ?? 1;
const lum = (rgb) =>
  rgb
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const l1 = lum([0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)));
const l2 = lum(bg.slice(0, 3));
const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
// Truncate, never round up: 4.499 must not read as 4.5.
console.log(`${(Math.floor(ratio * 100) / 100).toFixed(2)}:1  4.5 ${ratio >= 4.5 ? 'met' : 'not met'}  3.0 ${ratio >= 3 ? 'met' : 'not met'}`);
