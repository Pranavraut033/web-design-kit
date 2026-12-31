---
id: snap-carousel
name: Snap carousel with page dots
also_called: CSS carousel with scroll buttons and markers
tier: official
sources: https://developer.chrome.com/blog/carousels-with-css
component: carousel
behaviour: scroll, tap
motion: snap
driver: gesture-tracked
platform: web
status: draft
---

## What it does

Slides sit in a row and always come to rest with one in full view. Arrows step one slide. Dots show which slide is showing and jump to any of them.

## When to use

A small set of equal items seen one at a time: photos, product shots, onboarding cards.

## When not to use

Content people must see or compare side by side. Important actions, because later slides are often never reached.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `GAP_PX` | 12 | Space between slides. Matches the CSS gap |
| `FLICK_PX_PER_MS` | 0.3 | Mouse flick speed that moves one slide |
| `VELOCITY_WINDOW_MS` | 80 | Mouse samples used for the flick speed |
| `SETTLE_MAX_MS` | 700 | Longest wait before snapping is switched back on |

## Reduced motion

Arrows, dots and keys change slide at once instead of scrolling. The dot and arrow transitions are removed. Swiping still follows the finger.
