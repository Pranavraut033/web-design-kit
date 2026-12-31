// The update check tells a change that may break something from a small one, and it covers exactly what the guide recommends.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compare } from '../../scripts/check_libraries.ts'

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const was = { version: '5.1.0', license: 'MIT', repo: 'a/b', state: 'active' }
const look = change => compare('x', { ...was, version: change.from ?? was.version }, { ...was, ...change }).look.length

test('what needs a look', () => {
  assert.equal(look({}), 0)
  assert.equal(look({ version: '5.2.0' }), 0)
  assert.equal(look({ version: '6.0.0' }), 1)
  assert.equal(look({ from: '0.188.0', version: '0.189.0' }), 1)
  assert.equal(look({ from: '0.188.0', version: '0.188.1' }), 0)
  assert.equal(look({ from: '0.0.84', version: '0.0.85' }), 1)
  assert.equal(look({ license: 'BUSL-1.1' }), 1)
  assert.equal(look({ state: 'archived' }), 1)
})

test('the guide and the update check name the same libraries', () => {
  const table = read('skills/ui-interactions/references/creative-libraries.md').split('\n').filter(line => line.startsWith('| '))
  const named = table.flatMap(line => [...line.split('|')[2].matchAll(/`([^`]+)`/g)].map(m => m[1]))
  assert.deepEqual(named.sort(), Object.keys(JSON.parse(read('scripts/libraries.json')).packages).sort())
})
