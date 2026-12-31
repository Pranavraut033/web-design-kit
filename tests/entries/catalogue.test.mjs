// The list that ui-interactions reads is made from the entries, so it must not fall behind them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');

test('the catalogue of the skill matches the entries', t => {
  const folder = mkdtempSync(join(tmpdir(), 'catalogue-')), out = join(folder, 'catalogue.md'); t.after(() => rmSync(folder, { recursive: true }));
  execFileSync(process.execPath, [join(root, 'scripts/build_skill.ts'), out]);
  assert.equal(readFileSync(out, 'utf8'), readFileSync(join(root, 'skills/ui-interactions/references/catalogue.md'), 'utf8'), 'run node scripts/build_skill.ts');
});
