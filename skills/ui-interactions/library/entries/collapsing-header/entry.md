---
id: collapsing-header
name: Collapsing header
also_called: collapsing top app bar, collapsing toolbar, large title
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/TopAppBar.md, https://developer.apple.com/design/human-interface-guidelines/toolbars
component: header
behaviour: scroll
motion: resize
driver: scrubbed
platform: android, ios
status: draft
---

## What it does

A tall title bar shrinks to a normal bar as the list scrolls up. It opens again when the list returns to the top.

## When to use

On top-level screens where a large title helps people know where they are.

## When not to use

On deep or dense screens and short windows, where the tall bar wastes space.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LARGE_PX` | 120 | Height of the open bar |
| `SMALL_PX` | 48 | Height of the closed bar |
| `TITLE_SCALE` | 0.62 | Title size when closed, against open |
| `TITLE_LIFT_PX` | 4 | Upward shift of the closed title |
| `FRICTION_PER_S` | 2 | How fast a fling slows |
| `MIN_FLING_PX_PER_S` | 80 | Slower releases do not coast |
| `STOP_PX_PER_S` | 8 | Speed at which coasting ends |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |
| `KEY_STEP_PX` | 56 | Distance for one arrow key press |
| `PAGE_RATIO` | 0.9 | Page Up, Page Down and Space distance, as a share of the view |

## Reduced motion

The title does not resize. The large and small titles swap with a 150 ms fade. The bar height still follows the scroll. No coasting.
