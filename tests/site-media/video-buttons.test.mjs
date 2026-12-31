// Runs the video buttons from skills/site-media/references/commands.md in Chrome. node --test tests/site-media/*.test.mjs
// Needs ffmpeg, Chrome and the Playwright copy that gdpr-audit installs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

const { chromium } = createRequire(homedir() + '/.cache/gdpr-audit/node_modules/')('playwright');
const doc = readFileSync(new URL('../../skills/site-media/references/commands.md', import.meta.url), 'utf8');
const snippet = doc.match(/```html\n(<div class="film-slot">[\s\S]*?)```/)[1];

test('the video buttons from the guide work', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'film-'));
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(async () => { await browser.close(); rmSync(dir, { recursive: true }); });
  execFileSync('ffmpeg', ['-nostdin', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc=s=640x360:d=4', '-f', 'lavfi', '-i', 'sine=d=4', '-pix_fmt', 'yuv420p', '-shortest', join(dir, 'hero.mp4')]);
  writeFileSync(join(dir, 'index.html'), '<!doctype html><meta name="viewport" content="width=device-width"><title>t</title><body style="margin:0"><div style="height:300px"></div>' + snippet + '<div style="height:2000px"></div>');
  const open = async options => {
    const page = await browser.newPage(options);
    await page.goto('file://' + join(dir, 'index.html'));
    await page.waitForTimeout(500);
    return page;
  };
  const state = page => page.evaluate(() => { const v = document.querySelector('video'), f = document.querySelector('.film'); return { paused: v.paused, muted: v.muted, at: v.currentTime, native: v.controls, big: f.matches(':modal'), top: f.getBoundingClientRect().top, focus: document.activeElement.textContent }; });
  const press = async (page, name) => { await page.getByRole('button', { name, exact: true }).click(); await page.waitForTimeout(150); };

  const page = await open({ viewport: { width: 1000, height: 700 } });
  let s = await state(page);
  assert.deepEqual([s.paused, s.muted, s.native], [false, true, false], 'starts by itself, silent, without native controls');
  await press(page, 'Pause'); assert.equal((await state(page)).paused, true);
  await press(page, 'Play'); assert.equal((await state(page)).paused, false);
  await press(page, 'Sound on'); assert.equal((await state(page)).muted, false);
  await press(page, 'Sound off'); assert.equal((await state(page)).muted, true);
  const before = await state(page);
  await press(page, 'Bigger'); s = await state(page);
  assert.ok(s.big && s.top === 0 && !s.paused && s.at >= before.at, 'opens big on the same page and keeps playing');
  await press(page, 'Close'); s = await state(page);
  assert.ok(!s.big && s.top === before.top && !s.paused && s.focus === 'Bigger', 'comes back to its place');
  await page.keyboard.press('Enter'); await page.waitForTimeout(150);
  await page.keyboard.press('Escape'); await page.waitForTimeout(150); s = await state(page);
  assert.ok(!s.big && s.focus === 'Bigger', 'the keyboard opens it and Escape closes it');

  const calm = await open({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  assert.equal((await state(calm)).paused, true, 'does not start with reduced motion');
  const small = await calm.evaluate(() => [...document.querySelectorAll('.film button')].filter(b => { const r = b.getBoundingClientRect(); return r.height < 44 || r.left < 0 || r.right > innerWidth; }).length);
  assert.equal(small, 0, 'every button is 44px high and on the screen at phone width');
});
