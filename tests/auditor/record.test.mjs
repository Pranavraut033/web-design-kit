// Needs Chrome and playwright, like the script itself; skipped where they are missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = new URL('../../skills/auditor/scripts/record.mjs', import.meta.url).pathname;

test('plays the steps and writes one strip per 16 frames', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'p.html'), '<body><script>onpointerdown=e=>{console.error("held at "+e.clientX);document.body.style.background="red"}</script>');
  const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["move",0.25,0.5,200],["down"],["wait",1600],["up"]]'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /held at 320/);
  assert.equal(readdirSync(join(dir, 'out')).length, 2);
});

test('a finger can drag an element found by its selector', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'p.html'), '<body style="height:3000px"><p id=a style="margin:1500px 0 0 100px;width:100px;height:50px;touch-action:none"><script>a.onpointerdown=e=>a.x=e.clientX;a.onpointerup=e=>console.error(e.pointerType,Math.round(a.x),Math.round(e.clientX))</script>');
  const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["show","#a"],["move","#a",0],["down"],["by",80,0,200],["up"],["wait",100]]', '--touch'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /touch 158 238/);
});

test('a target outside the window stops with an error', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'p.html'), '<body><p id=a style="margin-top:2000px">x');
  const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["click","#a"]]'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.match(run.stderr, /outside the window/);
});

test('an unknown step stops with an error', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'p.html'), '<body>');
  const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["jump"]]'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /unknown step: jump/);
});

test('--track tells a smooth element from a jumping one, also inside a frame', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  // Both sway on the same sine; the second is also knocked 12 px aside for one moment in every second.
  writeFileSync(join(dir, 'in.html'), `<style>p{position:absolute;width:50px;height:50px;background:red}#b{top:200px}</style><p id=a><p id=b><script>
    requestAnimationFrame(function f(t){const x=200+100*Math.sin(t/600);a.style.left=x+'px';b.style.left=x+(t%1000<100?12:0)+'px';requestAnimationFrame(f)})</script>`);
  writeFileSync(join(dir, 'p.html'), '<body><iframe src="in.html" width=600 height=400></iframe>');
  const change = {};
  for (const id of ['#a', '#b']) {
    const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["move","#a",0],["wait",2500]]', '--track', id], { encoding: 'utf8' });
    if (run.status === 3) return t.skip('playwright is not installed');
    assert.equal(run.status, 0, run.stderr);
    assert.match(run.stdout, /frame times: median [\d.]+ ms, 95 in 100 within [\d.]+ ms, longest [\d.]+ ms/);
    change[id] = Number(run.stdout.match(/changed by (\d+) px\/s at [\d.]+s {2}\w+/)?.[1] ?? 0);
  }
  assert.ok(change['#b'] > 200, `the jump was missed: ${change['#b']}`);
  assert.ok(change['#a'] < change['#b'] / 3, `the smooth one looks jerky: ${change['#a']} against ${change['#b']}`);
});

test('read prints value, focus and scroll; dblclick is a real double click; a failing step keeps the strips', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'record-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'p.html'), '<body style="height:3000px"><input id=q value=0><button id=b onclick="if(event.detail===2)q.value=\'twice\'">Go</button>');
  const run = spawnSync('node', [script, join(dir, 'p.html'), join(dir, 'out'), '[["dblclick","#b"],["read","#q"],["wait",200],["dance"]]'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.match(run.stdout, /read #q: value "twice", at \d+,\d+ size \d+x\d+, focus on button "Go", page scrolled 0/);
  assert.match(run.stderr, /unknown step: dance/);
  assert.notEqual(run.status, 0);
  assert.equal(readdirSync(join(dir, 'out')).length, 1);
});
