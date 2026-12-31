---
id: expanded-hit-area
name: Expanded hit area
also_called: touch target, hit target, tap margin, touch slop margin, larger hit areas
tier: official
sources: https://developer.apple.com/videos/play/wwdc2018/803/, https://linear.app/changelog/2026-05-14-code-intelligence, https://tldraw.dev/blog/a-review-of-design-tool-hover-areas
component: button
behaviour: tap
motion: none
driver: state-transition
platform: any
status: draft
---

## What it does

A small icon has invisible space around it that belongs to the icon. A press just outside the icon still presses it, and not the row behind it. A press further away opens the row as normal. The icon looks no bigger, and its hover highlight starts at the edge of the hidden area. The demo has a switch that draws that area.

## When to use

For a small icon inside a larger clickable row, such as a status circle in a task list. Also for small close and menu buttons on touch screens, where a finger covers more than the icon.

## When not to use

Not where two icons sit so close that their areas would overlap; split the space between them or move them apart. Not around a delete button next to a common action, where a near miss should do nothing.

## Numbers

All values are tuned by eye, except the hit area, which is the minimum size this collection uses. None comes from a source listed above.

| Constant | Value | Controls |
|---|---|---|
| `--icon-px` | 18px | Size of the circle you see |
| `--hit-px` | 44px | Size of the square you can press |
| `--row-px` | 56px | Row height; larger than the hit area, so areas in two rows never overlap |
| `--hover-ms` | 120ms | Hover highlight on the icon and the row |

## Reduced motion

Nothing moves. The hover highlight changes at once instead of over 120 ms.
