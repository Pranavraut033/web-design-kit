// Runs the "finger that only wanted to scroll" code from skills/auditor/SKILL.md in Chrome. node --test tests/auditor/*.test.mjs
// Needs Chrome and the Playwright copy that gdpr-audit installs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';

const { chromium } = createRequire(homedir() + '/.cache/gdpr-audit/node_modules/')('playwright');
const skill = readFileSync(new URL('../../skills/auditor/SKILL.md', import.meta.url), 'utf8');
const code = skill.split('### The finger that only wanted to scroll')[1].match(/```js\n([\s\S]*?)```/)[1];
const html = script => `<!doctype html><meta name="viewport" content="width=device-width"><body style="margin:0;height:3000px">
<div id="pad" style="margin:300px 100px;width:80px;height:80px;background:#ccc"></div>
<script>const pad = document.getElementById('pad'); window.strokes = 0; const finishStroke = () => strokes++, dropStroke = () => {};${script}</script>`;

test('up and down scroll, sideways and slanted strokes draw', async t => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  const swipe = async (script, dx, dy) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 700 }, hasTouch: true, isMobile: true });
    await page.setContent(html(script));
    await page.evaluate(() => scrollTo(0, 100));
    const cdp = await page.context().newCDPSession(page);
    const send = (type, i) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 140 + dx * i / 10, y: 240 + dy * i / 10 }] });
    await send('touchStart', 0);
    for (let i = 1; i <= 10; i++) { await send('touchMove', i); await page.waitForTimeout(16); }
    await send('touchEnd');
    await page.waitForTimeout(400);
    const result = await page.evaluate(() => ({ scrolled: Math.abs(scrollY - 100) > 40, strokes }));
    await page.close();
    return result;
  };
  const scrolls = { scrolled: true, strokes: 0 }, draws = { scrolled: false, strokes: 1 };
  const [up, down, side, slant, tap, old] = await Promise.all([[0, -150], [10, 90], [60, 5], [50, -50], [0, 0]].map(([x, y]) => swipe(code, x, y))
    .concat(swipe("pad.style.touchAction = 'none'; pad.addEventListener('pointerup', finishStroke);", 0, -150)));
  assert.deepEqual([up, down], [scrolls, scrolls]);
  assert.deepEqual([side, slant], [draws, draws]);
  assert.deepEqual(tap, { scrolled: false, strokes: 0 });
  assert.deepEqual(old, draws, 'the "before" version shows the fault, so this test can see it');
});
