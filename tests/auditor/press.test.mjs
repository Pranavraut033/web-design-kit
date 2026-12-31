// Needs Chrome and playwright, like the script itself; skipped where they are missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = new URL('../../skills/auditor/scripts/press.mjs', import.meta.url).pathname;

test('names the dead button, leaves the good one out, fires nothing, and joins screens that differ after ?', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'press-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const css = '<style>button{margin:20px}.good{transition:transform .1s}.good:active{transform:scale(.95)}.snap:hover{background:red}.beaten:active{transform:scale(.9)}.beaten{transform:none!important}</style>';
  writeFileSync(join(dir, 'a.html'), `${css}<button class=good onclick="document.body.innerHTML=''">Good</button><button class=snap>Dead</button><button class=beaten>Beaten</button><input name=q>
    <a href="b.html?x=1">one</a> <a href="b.html?x=2">two</a> <a href="logout.html">bye</a>`);
  writeFileSync(join(dir, 'b.html'), `${css}<button class=snap>Same kind</button><button class=new>Only here</button>`);
  const run = spawnSync('node', [script, join(dir, 'a.html'), '--screens', '5'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.equal(run.status, 0, run.stderr);
  // Good empties the page if it fires, so finding the later buttons proves that it did not
  const [, dead = ''] = run.stdout.split('Nothing changes while held down:'), list = dead.split('\n\n')[0];
  assert.match(list, /"Dead"/); assert.match(list, /"Beaten"/); assert.match(list, /"Only here"/);
  assert.doesNotMatch(list, /Good|Same kind/);
  assert.match(run.stdout, /Hover switches in one step:\n {2}- button "Dead"/);
  assert.match(run.stdout, /a field or list box/);
  assert.doesNotMatch(run.stdout, /logout/);
  assert.match(run.stdout, /2 screens/);
});

test('--open reaches a dialog', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'press-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'a.html'), '<button id=o onclick="d.showModal()">Open</button><dialog id=d><button class=in>Inside</button></dialog>');
  const run = spawnSync('node', [script, join(dir, 'a.html'), '--open', '#o'], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  assert.match(run.stdout, /held down:[\s\S]*"Inside"/, run.stderr);
  assert.match(run.stdout, /"Open".*covered/);
});

test('presses a hidden radio button through its label, and sees a look that sits on the row', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'press-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'a.html'), `<style>.sr{position:absolute;width:1px;height:1px}label{display:block;padding:20px}li:hover{background:#eee}li:active{background:#ccc}</style>
    <input class=sr type=radio id=r name=k><label for=r>Cake</label><ul><li><button class=row>Row</button></li></ul>`);
  const run = spawnSync('node', [script, join(dir, 'a.html')], { encoding: 'utf8' });
  if (run.status === 3) return t.skip('playwright is not installed');
  const list = run.stdout.split('held down:')[1]?.split('\n\n')[0] ?? '';
  assert.match(list, /label "Cake"/, run.stderr);
  assert.doesNotMatch(list, /Row/);
});
