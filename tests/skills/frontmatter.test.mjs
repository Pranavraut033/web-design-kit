// Copilot rejects a skill whose unquoted description holds ": ", and reports it only in its skill list.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const root = new URL('../../', import.meta.url)
const files = [
  ...readdirSync(new URL('skills/', root)).filter(d => !d.startsWith('.')).map(d => `skills/${d}/SKILL.md`),
  ...readdirSync(new URL('commands/', root)).filter(f => f.endsWith('.md')).map(f => `commands/${f}`),
]
for (const file of files) test(file, () => {
  const head = readFileSync(new URL(file, root), 'utf8').split('\n---')[0]
  const [, first, rest] = head.match(/^description: (.+)((?:\n  .*)*)/m) ?? []
  assert.ok(first, 'has a description')
  const folded = /^[>|]/.test(first)
  const text = folded ? rest.replace(/\s+/g, ' ').trim() : first
  assert.ok(text.length <= 1024, `description is ${text.length} characters, 1,024 is the limit`)
  if (!folded && !/^["']/.test(text)) assert.doesNotMatch(text, /: | #|^[[{&*!%@`]/, 'would break strict YAML')
  if (file.startsWith('skills/')) assert.equal(head.match(/^name: "?([^"\n]+)/m)?.[1], file.split('/')[1])
})
