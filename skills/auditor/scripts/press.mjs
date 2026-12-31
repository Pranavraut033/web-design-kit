#!/usr/bin/env node
// Point at, then hold down, one of each KIND of control, and report which ones show nothing.
//   node press.mjs <url or file.html> [--screens 12] [--open "css"] [--size 1280x800]
// --screens N follows links on the same site and presses only kinds not met before. --open clicks something first, such as the button that
// opens a dialog. Kinds share tag, type, role, classes and parent; of each kind, at most two different looks are pressed.
// Each press slides off before letting go, so ordinary buttons do not fire. Code that acts on pointerdown still does: use a test copy.
// Links that look like sign out or delete are not followed. Always a mouse, also at phone --size: an emulated finger does not show :active
// reliably. A tiny hidden radio button or checkbox is pressed through its label.
// Answers are candidates to check, not verdicts. Needs Chrome and playwright (the project's own, or the copy gdpr-audit keeps).
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (name, fallback) => { const i = args.indexOf(name); return i < 0 ? fallback : args.splice(i, 2)[1]; };
const screens = Number(flag('--screens', '1')), open = flag('--open');
const [width, height] = flag('--size', '1280x800').split('x').map(Number);
const [target] = args;
if (!target || !screens || !width || !height) { console.error('usage: press.mjs <url or file> [--screens N] [--open css] [--size WxH]'); process.exit(2); }

let chromium;
for (const base of [process.cwd(), join(homedir(), '.cache', 'gdpr-audit')])
  try { chromium ??= createRequire(join(base, 'package.json'))('playwright').chromium; } catch { /* try the next place */ }
if (!chromium) { console.error('playwright not found in this project or in ~/.cache/gdpr-audit. Ask before installing it.'); process.exit(3); }

const start = existsSync(target) ? pathToFileURL(resolve(target)).href : new URL(target).href;
const site = start.startsWith('file:') ? start.slice(0, start.lastIndexOf('/') + 1) : new URL(start).origin + '/';
// One screen per path: ?a=1 and ?a=2 are the same screen. #/route is a screen of its own, #section is not.
const screenOf = (href) => { const u = new URL(href); return u.href.split(/[?#]/)[0].replace(/\/$/, '') + (u.hash.startsWith('#/') && u.hash !== '#/' ? u.hash.split('?')[0] : ''); };
const risky = /log-?out|sign-?out|delete|remove|unsubscribe|cancel/i, file = /\.(pdf|zip|png|jpe?g|svg|webp|gif|mp4|mp3|txt|xml|json|dmg)$/i;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width, height } });
  const met = new Set([screenOf(start)]), queue = [start], kinds = new Set(), dead = [], snaps = [], unpressed = [], broken = [];
  let visited = 0, controls = 0, pressed = 0;
  while (queue.length && visited < screens) {
    const url = queue.shift(), where = decodeURI(url.slice(site.length - 1)) || '/';
    const answer = await page.goto(url, { waitUntil: 'load' }).catch(() => null);
    if (!answer || (answer.status() >= 400)) { broken.push(where); continue; }
    visited++;
    await page.waitForTimeout(700);
    if (open) {
      const text = () => page.evaluate(() => document.body.innerHTML.length + '/' + document.querySelectorAll('dialog[open],[aria-expanded=true],[popover]:popover-open').length + '/' + document.body.innerText.length);
      const before = await text();
      await page.locator(open).first().click({ timeout: 5000 }); await page.waitForTimeout(500);
      if (await text() === before) console.log(`${open} was clicked and nothing seemed to open`);
    }
    const found = await page.evaluate((known) => {
      const visible = [...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=switch],[role=menuitem],[role=option],[onclick]')]
        .map((e) => { const r = e.getBoundingClientRect(); return e.matches('input') && (r.width <= 4 || r.height <= 4 || getComputedStyle(e).opacity === '0') ? e.labels?.[0] ?? e : e; })
        .filter((e, i, all) => { const r = e.getBoundingClientRect(); return all.indexOf(e) === i && r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; });
      const plain = (e) => [...(e?.classList ?? [])].filter((c) => !/active|selected|current|checked|open/.test(c)).sort().join('.');
      const byKind = new Map();
      for (const e of visible) {
        const s = getComputedStyle(e), look = [s.backgroundColor, s.color, s.fontSize, e.parentElement && getComputedStyle(e.parentElement).backgroundColor].join();
        const kind = [e.tagName, e.type ?? '', e.getAttribute('role') ?? '', plain(e), e.parentElement?.tagName, plain(e.parentElement)].join('|');
        const entry = byKind.get(kind) ?? byKind.set(kind, { n: 0, looks: new Map() }).get(kind);
        entry.n++;
        if (!e.disabled && entry.looks.size < 2 && !entry.looks.has(look)) entry.looks.set(look, e);
      }
      window.__press = [];
      const list = [];
      for (const [kind, { n, looks }] of byKind) {
        if (known.includes(kind)) continue;
        if (!looks.size) list.push({ kind, n, i: -1, name: '', why: 'disabled' });
        for (const e of looks.values()) {
          const typing = e.matches('select,textarea') || (e.matches('input') && !/^(checkbox|radio|button|submit|reset)$/.test(e.type));
          const name = (e.innerText || e.getAttribute('aria-label') || e.labels?.[0]?.innerText || e.name || e.id || '').trim().replace(/\s+/g, ' ').slice(0, 40);
          list.push({ kind, n, i: window.__press.push(e) - 1, name: `${e.tagName.toLowerCase()} "${name}"`, why: typing ? 'a field or list box' : '' });
        }
      }
      return { total: visible.length, list, links: [...document.querySelectorAll('a[href]')].map((a) => a.href) };
    }, [...kinds]);
    controls += found.total;
    console.log(`${where}  ${found.total} controls, ${new Set(found.list.map((k) => k.kind)).size} new kinds`);
    for (const k of found.list) kinds.add(k.kind);
    for (const href of found.links) {
      if (!href.startsWith(site) || met.has(screenOf(href)) || risky.test(href) || file.test(href.split(/[?#]/)[0])) continue;
      met.add(screenOf(href)); queue.push(href);
    }
    for (const { i, n, name, why } of found.list) {
      const label = `${name}${n > 1 ? ` and ${n - 1} like it` : ''}  ${where}`;
      if (why) { unpressed.push(`${label}  (${why})`); continue; }
      await page.mouse.move(1, 1);
      const spot = await page.evaluate((i) => {
        const e = window.__press[i];
        e.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r = e.getBoundingClientRect(), x = r.x + Math.min(r.width / 2, 200), y = r.y + r.height / 2, hit = document.elementFromPoint(x, y);
        const parts = [e, ...[...e.querySelectorAll('*')].slice(0, 12), ...[e.closest('label'), e.closest('li, tr'), e.parentElement].filter((p) => p && p !== e)];
        const props = ['backgroundColor', 'backgroundImage', 'backgroundPosition', 'backgroundSize', 'color', 'transform', 'scale', 'translate', 'boxShadow', 'opacity', 'borderTopColor', 'filter', 'textDecorationLine', 'textDecorationColor', 'outlineColor', 'outlineStyle', 'clipPath'];
        const look = () => parts.flatMap((p) => [null, '::before', '::after'].map((pseudo) => { const s = getComputedStyle(p, pseudo); return pseudo && s.content === 'none' ? '' : props.map((k) => s[k]).join('~'); })).join('^');
        // how many different looks follow each other: 0 nothing, 1 at once, more is a transition
        window.__watch = (ms) => new Promise((done) => {
          let last = look(), changes = 0; const began = performance.now();
          requestAnimationFrame(function step() { const now = look(); if (now !== last) { changes++; last = now; } performance.now() - began < ms ? requestAnimationFrame(step) : done(changes); });
        });
        return hit && (e.contains(hit) || hit.contains(e)) ? { x, y } : null;
      }, i);
      if (!spot) { unpressed.push(`${label}  (covered or off screen)`); continue; }
      await page.waitForTimeout(150); // let the last control calm down
      // the first look is taken before the mouse acts, or a change in one step is missed on a busy computer
      const watch = async (act) => { await page.evaluate(() => { window.__seen = window.__watch(350); }); await act(); return page.evaluate(() => window.__seen); };
      const hover = await watch(() => page.mouse.move(spot.x, spot.y));
      const held = await watch(() => page.mouse.down());
      await page.mouse.move(1, 1); await page.mouse.up();
      pressed++;
      if (!held) dead.push(`${label}${hover ? '' : '  (nor when pointed at)'}`);
      if (hover === 1) snaps.push(label);
    }
  }
  const print = (title, list) => { if (list.length) console.log(`\n${title}\n${list.map((l) => `  - ${l}`).join('\n')}`); };
  print('Nothing changes while held down:', dead);
  print('Hover switches in one step:', snaps);
  print('Not pressed:', unpressed);
  print('Would not open:', broken);
  print('Screens found and not visited:', queue.map((u) => decodeURI(u.slice(site.length - 1))).slice(0, 40));
  if (queue.length > 40) console.log(`  and ${queue.length - 40} more`);
  console.log(`\n${visited} screens, ${controls} controls, ${kinds.size} kinds, ${pressed} pressed`);
  if (!visited) process.exitCode = 1;
} finally { await browser.close(); }
