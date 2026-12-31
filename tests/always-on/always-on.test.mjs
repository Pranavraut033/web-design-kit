import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('../../', import.meta.url).pathname;
const page = readFileSync(join(root, 'hooks/always-on.md'), 'utf8');

function run(t, files, event = 'SessionStart') {
  const dir = mkdtempSync(join(tmpdir(), 'always on '));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('git', ['init', '-q', dir]);
  for (const f of files) writeFileSync(join(dir, f), 'x');
  return execFileSync('sh', [join(root, 'hooks/always-on.sh'), event], { encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: dir } });
}

test('the whole page arrives unchanged, for sessions and helper agents', (t) => {
  for (const event of ['SessionStart', 'SubagentStart']) {
    const out = JSON.parse(run(t, ['index.html', 'build.py'], event)).hookSpecificOutput;
    assert.equal(out.hookEventName, event);
    assert.equal(out.additionalContext, `${page}\nKit folder: ${root.replace(/\/$/, '')}\n`);
  }
});

test('loads in an empty or not yet started project', (t) => {
  assert.ok(run(t, []));
  assert.ok(run(t, ['README.md']));
});

test('loads for a file name git has to quote', (t) => assert.ok(run(t, ['a.py', 'über.html'])));

test('loads in phone and desktop app projects', (t) => {
  for (const files of [['App.swift'], ['main.dart'], ['Main.kt', 'AndroidManifest.xml'], ['App.js', 'app.json'], ['Main.cs', 'Main.xaml'], ['main.c', 'window.blp']]) assert.ok(run(t, files), files[0]);
});

test('stays quiet where there is code but no screen', (t) => {
  for (const f of ['main.go', 'Server.kt', 'index.js']) assert.equal(run(t, [f, 'README.md']), '', f);
});

test('fits what Claude Code passes on, and names only skills that exist', () => {
  assert.ok(page.length < 9700); // the kit folder line needs room; the limit is 10,000
  const guides = [...page.matchAll(/`([a-z-]+\.md)`/g)].map((m) => m[1]);
  assert.ok(guides.length >= 6 && page.includes('`skills/auditor/references/`'));
  for (const name of guides) assert.ok(existsSync(join(root, 'skills/auditor/references', name)), name);
  const list = page.slice(page.indexOf('## For a bigger job'));
  for (const [, name] of list.matchAll(/`([a-z0-9-]+)`/g)) assert.ok(existsSync(join(root, 'skills', name, 'SKILL.md')), name);
});
