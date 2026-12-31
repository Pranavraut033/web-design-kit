// Runs skills/auditor/references/sync-list.js in Chrome.  node --test tests/auditor/sync-list.test.mjs
// Uses the Playwright copy that the GDPR scanner installs (node skills/gdpr-audit/scripts/scan.mjs --install).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { after, before, beforeEach, test } from 'node:test'

const { chromium } = createRequire(homedir() + '/.cache/gdpr-audit/package.json')('playwright')
const code = readFileSync(new URL('../../skills/auditor/references/sync-list.js', import.meta.url), 'utf8')
const html = `<style>li{height:40px;list-style:none}ul{margin:0;padding:0}</style><ul id="l"></ul><script type="module">${code}
window.hits = []
window.draw = ids => syncList(l, ids, { key: id => id,
  create: id => { const li = document.createElement('li'); li.innerHTML = '<button>'; li.firstChild.onclick = () => hits.push(id); return li },
  update: (row, id) => { row.firstChild.textContent = 'row ' + id } })
draw([1, 2, 3, 4, 5])</script>`
let browser, page
before(async () => { browser = await chromium.launch({ channel: 'chrome' }) })
after(() => browser.close())
beforeEach(async () => { page = await browser.newPage(); await page.setContent(html); await page.waitForTimeout(250) })
const order = () => page.evaluate(() => [...l.children].map(r => r.dataset.key).join())
const focused = () => page.evaluate(() => document.activeElement.textContent)

test('a press held across a redraw still clicks', async () => {
  const box = await page.locator('[data-key="3"] button').boundingBox()
  await page.mouse.move(box.x + 5, box.y + 5)
  await page.mouse.down()
  await page.evaluate(() => draw([1, 2, 3, 4, 5]))
  await page.mouse.up()
  assert.deepEqual(await page.evaluate(() => hits), [3])
})

test('rows below a removed row slide, in more than one step', async () => {
  const steps = await page.evaluate(async () => {
    const seen = new Set(), row = document.querySelector('[data-key="4"]'), start = performance.now()
    draw([1, 2, 4, 5])
    while (performance.now() - start < 500) { seen.add(Math.round(row.getBoundingClientRect().y)); await new Promise(requestAnimationFrame) }
    return seen.size
  })
  assert.ok(steps > 4, `${steps} steps`)
  assert.equal(await order(), '1,2,4,5')
})

test('a second change during a slide goes on from where the row is', async () => {
  const jump = await page.evaluate(async () => {
    const row = document.querySelector('[data-key="5"]'), y = () => row.getBoundingClientRect().y
    draw([5, 1, 2, 3, 4])
    await new Promise(r => setTimeout(r, 60))
    const seen = y()
    draw([1, 5, 2, 3, 4])
    return Math.abs(y() - seen)
  })
  assert.ok(jump < 12, `jumped ${jump}px`)
})

test('focus follows a moved row and goes to the neighbour of a removed one', async () => {
  await page.focus('[data-key="5"] button')
  await page.evaluate(() => draw([5, 1, 2, 3, 4]))
  assert.equal(await focused(), 'row 5')
  await page.evaluate(() => draw([1, 2, 3, 4]))
  assert.equal(await focused(), 'row 1')
})

test('a row removed and brought back while it is still leaving ends up once, in order', async () => {
  await page.evaluate(() => { draw([3, 4]); draw([9, 1, 3, 4]); draw([4, 1, 9]) })
  await page.waitForTimeout(400)
  assert.equal(await order(), '4,1,9')
})

test('reduced motion: no movement, right order at once', async () => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await page.evaluate(() => { draw([5, 2]); return document.getAnimations().length }), 0)
  assert.equal(await order(), '5,2')
})
