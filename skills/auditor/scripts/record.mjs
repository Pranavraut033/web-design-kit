#!/usr/bin/env node
// Use a page, record every frame, and lay the frames out as strips to read. A single screenshot misses motion.
//   node record.mjs <url or file.html> <out folder> ['<steps as JSON>' | steps.json] [--size 1280x800] [--fps 10] [--touch] [--reduced] [--track "css"]
// Steps run in order:
//   ["wait",ms] ["show","css"] ["move",x,y,ms] ["move","css",ms] ["by",dx,dy,ms] ["down"] ["up"] ["click",x,y] ["click","css"] ["dblclick","css"]
//   ["press","Tab"] ["type","text"] ["scroll",dy,ms] ["note","label"]
//   ["read","css"]  prints the value, place and size of that element, what has the focus, and how far the page is scrolled
// x and y are pixels, or fractions of the window when between 0 and 1. "css" means the middle of that element; "show"
// scrolls it to the middle first. With --touch, down, move and up are a finger; the page is still a narrow desktop page, not a real phone. "show" scrolls by itself and can hide a page that jumps: use "scroll" to check that. Writes strip-01.jpg ... with the time on
// each frame, and prints when each step began. Movements of a pixel or two do not show in a strip: use a smaller --size. Needs Chrome and playwright (the project's own, or the copy gdpr-audit keeps).
// A selector is looked for in the page first, then in its frames.
// --track "css" also measures that element on every animation frame: how long frames took, and the three largest changes of
// speed. A jump, or a change of speed in the middle of a glide, is a jerk; a start, a hit or letting go may be meant. While
// the recorder drags or scrolls, its own uneven hand counts too: judge what happens after. Recording costs a little time, so compare with the page
// before your change. For something drawn on a canvas, track the canvas: only the frame times mean anything then.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (name, fallback) => { const i = args.indexOf(name); return i < 0 ? fallback : args.splice(i, 2)[1]; };
const on = (name) => { const i = args.indexOf(name); return i >= 0 && !!args.splice(i, 1); };
const [width, height] = flag('--size', '1280x800').split('x').map(Number);
const fps = Number(flag('--fps', '10'));
const track = flag('--track');
const hasTouch = on('--touch'), reduced = on('--reduced');
const [target, out, stepArg = '[["wait",3000]]'] = args;
if (!target || !out || !width || !height || !fps) { console.error('usage: record.mjs <url or file> <out folder> [steps] [--size WxH] [--fps N] [--touch] [--reduced] [--track css]'); process.exit(2); }
const steps = JSON.parse(existsSync(stepArg) ? readFileSync(stepArg, 'utf8') : stepArg);

let chromium;
for (const base of [process.cwd(), join(homedir(), '.cache', 'gdpr-audit')])
  try { chromium ??= createRequire(join(base, 'package.json'))('playwright').chromium; } catch { /* try the next place */ }
if (!chromium) { console.error('playwright not found in this project or in ~/.cache/gdpr-audit. Ask before installing it.'); process.exit(3); }

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  // The recording has no pointer of its own, so draw one: hollow when up, solid when held.
  await context.addInitScript(() => addEventListener('DOMContentLoaded', () => {
    const dot = document.createElement('div');
    dot.style.cssText = 'position:fixed;left:-20px;top:-20px;width:14px;height:14px;margin:-7px;border-radius:50%;border:3px solid #f03;box-sizing:border-box;z-index:2147483647;pointer-events:none';
    (document.querySelector('dialog[open]') || document.documentElement).append(dot);
    const at = (e) => { dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; dot.style.background = e.buttons ? '#f03' : 'transparent'; };
    for (const type of ['pointermove', 'pointerdown', 'pointerup']) addEventListener(type, at, true);
  }));
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('page error:', e.message));
  page.on('console', (m) => m.type() === 'error' && console.log('console error:', m.text()));
  await page.goto(existsSync(target) ? pathToFileURL(resolve(target)).href : target, { waitUntil: 'load' });

  const frames = [], notes = [];
  const cdp = await context.newCDPSession(page);
  cdp.on('Page.screencastFrame', (f) => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    frames.push({ at: f.metadata.timestamp * 1000, data: f.data });
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 70, maxWidth: 960, maxHeight: 960 });

  const find = async (css) => {
    for (const frame of page.frames()) if (await frame.locator(css).count()) return frame.locator(css).first();
    return page.locator(css).first(); // not there yet: this one waits for it
  };
  const px = (v, size) => (v > 0 && v <= 1 ? v * size : v);
  let x = width / 2, y = height / 2, held = false;
  const touch = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const place = async (a, b) => {
    if (typeof a !== 'string') return [px(a, width), px(b, height)];
    const box = await (await find(a)).boundingBox();
    if (!box) throw new Error(`not on the page: ${a}`);
    const at = [box.x + box.width / 2, box.y + box.height / 2];
    if (at[0] < 0 || at[1] < 0 || at[0] > width || at[1] > height) throw new Error(`outside the window, add ["show", ...] first: ${a}`);
    return at;
  };
  const glide = async (tx, ty, ms) => {
    const [fx, fy, start] = [x, y, Date.now()];
    for (let t = 0; t < 1;) {
      t = ms ? Math.min(1, (Date.now() - start) / ms) : 1;
      x = fx + (tx - fx) * t; y = fy + (ty - fy) * t;
      if (!hasTouch) await page.mouse.move(x, y);
      else if (held) await touch('touchMove');
      if (t < 1) await page.waitForTimeout(8);
    }
  };
  const tracked = track && await (await find(track)).elementHandle();
  const samples = await tracked?.evaluateHandle((el, css) => {
    const list = [];
    requestAnimationFrame(function sample(time) {
      if (!el.isConnected) el = document.querySelector(css) ?? el; // redrawn by the page
      const { left, top, right, bottom } = el.getBoundingClientRect();
      list.push({ at: Date.now(), time, box: right > left || bottom > top ? [left, top, right, bottom] : null });
      requestAnimationFrame(sample);
    });
    return list;
  }, track);
  const begin = Date.now();
  let failed;
  for (const [name, a, b, c] of steps) try {
    notes.push([Date.now(), name === 'note' ? a : [name, a, b].filter((v) => v !== undefined).join(' ')]);
    if (name === 'wait') await page.waitForTimeout(a);
    else if (name === 'show') await (await find(a)).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    else if (name === 'move') await glide(...(await place(a, b)), (typeof a === 'string' ? b : c) ?? 300);
    else if (name === 'by') await glide(x + a, y + b, c ?? 300);
    else if (name === 'down') { held = true; await (hasTouch ? touch('touchStart') : page.mouse.down()); }
    else if (name === 'up') { held = false; await (hasTouch ? touch('touchEnd') : page.mouse.up()); }
    else if (name === 'click') {
      [x, y] = await place(a, b);
      await (hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    } else if (name === 'dblclick') {
      [x, y] = await place(a, b);
      if (hasTouch) { await page.touchscreen.tap(x, y); await page.waitForTimeout(120); await page.touchscreen.tap(x, y); } else await page.mouse.dblclick(x, y);
    } else if (name === 'read') {
      console.log(`read ${a}:`, await (await find(a)).evaluate((e) => {
        const r = e.getBoundingClientRect(), on = document.activeElement, words = (n) => (n.innerText || n.getAttribute('aria-label') || n.name || n.id || '').trim().replace(/\s+/g, ' ').slice(0, 60);
        return `${'value' in e && e.value !== '' ? `value "${e.value}"` : `text "${words(e)}"`}${'checked' in e && e.checked ? ' checked' : ''}, at ${Math.round(r.x)},${Math.round(r.y)} size ${Math.round(r.width)}x${Math.round(r.height)}, focus on ${on && on !== document.body ? `${on.tagName.toLowerCase()} "${words(on)}"` : 'nothing'}, page scrolled ${Math.round(scrollY)}`;
      }));
    } else if (name === 'press') await page.keyboard.press(a);
    else if (name === 'type') await page.keyboard.type(a, { delay: 40 });
    else if (name === 'scroll') {
      const parts = Math.max(1, Math.round((b ?? 400) / 16));
      for (let i = 0; i < parts; i++) { await page.mouse.wheel(0, a / parts); await page.waitForTimeout(16); }
    } else if (name !== 'note') throw new Error(`unknown step: ${name}`);
  } catch (error) { failed = error; break; } // keep the strips of the steps that worked
  const end = Date.now();
  const measured = (await samples?.jsonValue())?.filter(({ at }) => at >= begin && at <= end);
  await cdp.send('Page.stopScreencast');
  if (!frames.length) throw failed ?? new Error('no frames were recorded');

  // Chrome sends a frame only when something changes, so each moment shows the last frame before it.
  const shots = [];
  for (let t = begin; t <= end; t += 1000 / fps) {
    const frame = frames.findLast((f) => f.at <= t) ?? frames[0];
    const note = notes.findLast(([at]) => at <= t)?.[1] ?? '';
    shots.push({ data: frame.data, label: `${((t - begin) / 1000).toFixed(2)}s ${note}` });
  }
  mkdirSync(out, { recursive: true });
  const cols = width > height ? 4 : 8, perSheet = cols * (width > height ? 4 : 2);
  const sheet = await browser.newPage({ viewport: { width: 1920, height: 100 } });
  for (let i = 0; i * perSheet < shots.length; i++) {
    await sheet.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${cols},1fr);gap:3px;background:#f0f}figure{margin:0;position:relative}img{width:100%;display:block}figcaption{font:15px monospace;background:#000;color:#ff0;padding:1px 5px}</style>`);
    await sheet.evaluate((list) => {
      for (const { data, label } of list) {
        const figure = document.createElement('figure'), img = new Image(), caption = document.createElement('figcaption');
        img.src = 'data:image/jpeg;base64,' + data; caption.textContent = label;
        figure.append(caption, img); document.body.append(figure);
      }
      return Promise.all([...document.images].map((img) => img.decode()));
    }, shots.slice(i * perSheet, (i + 1) * perSheet));
    writeFileSync(join(out, `strip-${String(i + 1).padStart(2, '0')}.jpg`), await sheet.screenshot({ type: 'jpeg', quality: 80, fullPage: true }));
  }
  for (const [at, note] of notes) console.log(`${((at - begin) / 1000).toFixed(2)}s  ${note}`);
  if (measured) {
    const took = measured.slice(1).map((s, i) => s.time - measured[i].time).sort((a, b) => a - b);
    if (!took.length) throw new Error('nothing was measured: make the steps longer');
    const part = (p) => took[Math.min(took.length - 1, Math.floor(took.length * p))].toFixed(1);
    console.log(`frame times: median ${part(0.5)} ms, 95 in 100 within ${part(0.95)} ms, longest ${part(1)} ms (${took.length} frames)`);
    // Speed of each edge, so that growing counts as well as moving. The edge that changes most speaks for the element.
    const speed = measured.map((s, i) => s.box && measured[i - 1]?.box && s.time > measured[i - 1].time
      ? s.box.map((v, k) => (v - measured[i - 1].box[k]) / (s.time - measured[i - 1].time) * 1000) : null);
    const changes = measured.map(({ at }, i) => ({ at, by: speed[i] && speed[i - 1] ? Math.max(...speed[i].map((v, k) => Math.abs(v - speed[i - 1][k]))) : 0 }));
    const worst = [];
    for (const c of changes.filter(({ by }) => by >= 1).sort((a, b) => b.by - a.by)) {
      if (worst.length < 3 && worst.every((w) => Math.abs(w.at - c.at) > 50)) worst.push(c); // one jump changes the speed twice
    }
    if (!measured.some(({ box }) => box)) console.log(`${track} was never visible, so its speed was not measured`);
    else if (!worst.length) console.log(`${track} kept its speed, or did not move`);
    for (const { at, by } of worst) {
      console.log(`speed of ${track} changed by ${Math.round(by)} px/s at ${((at - begin) / 1000).toFixed(2)}s  ${notes.findLast(([t]) => t <= at)?.[1] ?? ''}`);
    }
  }
  console.log(`${frames.length} frames recorded, ${Math.ceil(shots.length / perSheet)} strips in ${out}`);
  if (failed) throw failed;
} finally { await browser.close(); }
