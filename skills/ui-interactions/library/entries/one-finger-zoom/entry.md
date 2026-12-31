---
id: one-finger-zoom
name: One-finger zoom
also_called: double-tap and hold, then drag
tier: official
sources: https://support.apple.com/guide/iphone/learn-basic-gestures-iph75e97af9b/ios
originated: Google Maps=https://thenextweb.com/news/google-updates-maps-android-search-history-single-handed-zoom
component: map
behaviour: double tap, drag
motion: scale
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Tap, then press again and keep holding. Dragging up or down now changes the zoom around that point. A quick double tap with no drag zooms in one step. Which drag direction zooms in differs between apps; `ZOOM_IN_DIRECTION` flips it.

## When to use

On maps and photos that are often used with one hand.

## When not to use

Where a single tap or a double tap already does something else. Do not make it the only way to zoom, because people rarely discover it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MIN_SCALE` | 1 | Smallest zoom |
| `MAX_SCALE` | 5 | Largest zoom |
| `ZOOM_IN_DIRECTION` | 1 | 1 means dragging down zooms in, -1 means dragging up does |
| `ZOOM_PER_PX` | 0.012 | Zoom speed for each pixel dragged (exponential) |
| `DOUBLE_TAP_MS` | 300 | Longest gap between the tap and the second press |
| `TAP_MAX_MS` | 250 | Longest press that counts as a tap |
| `TAP_SLOP_PX` | 10 | Movement allowed within a tap |
| `DOUBLE_TAP_SLOP_PX` | 30 | Distance allowed between the two presses |
| `STEP_SCALE_RATIO` | 2 | Zoom step for a double tap and for keys |
| `STEP_MS` | 250 | Length of a step zoom and of the return from past a limit |
| `RUBBER_EXPONENT` | 0.4 | Resistance past the zoom limits |
| `KEY_PAN_PX` | 40 | Pan step for arrow keys |

## Reduced motion

Step zooms and the return from past a limit happen at once. Zoom still follows the finger.
