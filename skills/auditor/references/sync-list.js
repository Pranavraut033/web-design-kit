// Redraws a list without throwing its rows away: a press, text selection, focus and scroll all survive.
// Moved rows slide, new rows fade in, removed rows fade out and the rest close the gap.
//
//   syncList(ul, items, {
//     key: item => item.id,
//     create: item => element,             // build the row once, attach its listeners here
//     update: (row, item) => { ... },      // set texts and states; called on every redraw
//   })
//
// Pass instant: true when most rows change at once, such as a new search.
// Direct children of the list must all be rows made by this function. One list only: to slide an item between
// two lists, measure it before and after yourself.
// Chrome refuses module imports on a file:// page. There, paste the function without `export`.
const slides = new WeakMap()
export function syncList(list, items, { key, create, update, instant = false }) {
  const calm = instant || matchMedia('(prefers-reduced-motion: reduce)').matches
  const ease = 'cubic-bezier(0.2, 0, 0, 1)'
  const controls = row => [...row.querySelectorAll('button, a[href], input, select, textarea, [tabindex]')]
  // `from` is measured first, mid-slide if need be. Then the old slide stops, so `to` is the true place.
  const glide = (row, from, ms) => {
    slides.get(row)?.cancel()
    const to = row.getBoundingClientRect()
    if (!calm && (from.x !== to.x || from.y !== to.y))
      slides.set(row, row.animate({ transform: [`translate(${from.x - to.x}px, ${from.y - to.y}px)`, 'none'] }, { duration: ms, easing: ease }))
  }

  const live = [...list.children].filter(row => !row.inert)
  const rows = new Map(live.map(row => [row.dataset.key, row]))
  const before = new Map(live.map(row => [row, row.getBoundingClientRect()]))
  const wanted = new Set(items.map(item => String(key(item))))
  const gone = live.filter(row => !wanted.has(row.dataset.key))
  const focused = list.contains(document.activeElement) ? document.activeElement : null

  let spot = list.firstElementChild
  for (const item of items) {
    const k = String(key(item))
    while (spot && (spot.inert || !wanted.has(spot.dataset.key))) spot = spot.nextElementSibling
    let row = rows.get(k)
    if (!row) {
      row = create(item)
      row.dataset.key = k
    }
    update(row, item)
    if (row === spot) spot = spot.nextElementSibling
    else list.insertBefore(row, spot)
  }

  for (const row of list.children) {
    if (before.has(row)) glide(row, before.get(row), 220)
    else if (!row.inert && !instant) row.animate({ opacity: [0, 1] }, 200)
  }

  // Focus: back to the same control, or to its twin in the nearest row that stays.
  if (focused && list.contains(focused)) {
    const lost = gone.find(row => row.contains(focused))
    if (lost) {
      const at = live.indexOf(lost)
      const near = [...live.slice(at + 1), ...live.slice(0, at).reverse()].find(row => !gone.includes(row))
      const twin = near && (controls(near)[controls(lost).indexOf(focused)] ?? controls(near)[0])
      twin?.focus({ preventScroll: true }) // empty list: the caller moves focus, for example to the heading
    } else if (document.activeElement !== focused) focused.focus({ preventScroll: true })
  }

  for (const row of gone) row.inert = true
  if (calm) return gone.forEach(row => row.remove())
  if (!gone.length) return
  for (const row of gone) row.animate({ opacity: [1, 0] }, { duration: 150, fill: 'forwards' })
  // A timer, not the animation's end event, which does not fire in a hidden tab.
  setTimeout(() => {
    const rest = [...list.children].filter(row => !gone.includes(row)).map(row => [row, row.getBoundingClientRect()])
    gone.forEach(row => row.remove())
    for (const [row, from] of rest) glide(row, from, 200)
  }, 150)
}
