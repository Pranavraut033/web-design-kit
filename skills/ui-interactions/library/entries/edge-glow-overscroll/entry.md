---
id: edge-glow-overscroll
name: Edge glow overscroll
also_called: glow effect
tier: official
sources: https://developer.android.com/develop/ui/views/touch-and-input/gestures/scroll
originated: Android=https://gizmodo.com/android-2-3-gingerbread-review-better-than-fruitcake-5713374
component: list
behaviour: scroll
motion: glow
driver: gesture-tracked
platform: android
status: draft
---

## What it does

The list stops dead at its end and a coloured glow swells from that edge. Dragging further makes the glow bigger. A fling that hits the end flashes it.

## When to use

To say "this is the end" without moving the content. This is the look of Android 11 and earlier.

## When not to use

On Android 12 and later, where the platform stretches the content instead. Not on iOS, which bounces.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `FRICTION_PER_S` | 2 | How fast a fling slows |
| `MIN_FLING_PX_PER_S` | 80 | Slower releases do not coast |
| `STOP_PX_PER_S` | 8 | Speed at which coasting ends |
| `GLOW_HEIGHT_PX` | 64 | Depth of a full glow |
| `GLOW_OPACITY` | 0.5 | Strength of a full glow |
| `FULL_PULL_PX` | 220 | Drag past the end that gives a full glow |
| `FULL_ABSORB_PX_PER_S` | 2500 | Impact speed that gives a full glow |
| `RISE_MS` | 90 | Time for an impact glow to reach full |
| `FADE_MS` | 450 | Time for a full glow to fade |
| `CALM_FADE_MS` | 150 | Fade time with reduced motion |
| `SIDE_SHIFT_PX` | 40 | How far the glow leans towards the finger |
| `KEY_GLOW` | 0.6 | Glow strength for a key or wheel step past an end |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |
| `KEY_STEP_PX` | 56 | Distance for one arrow key press |
| `PAGE_RATIO` | 0.9 | Page Up, Page Down and Space distance, as a share of the view |

## Reduced motion

No coasting. The glow keeps one size and only fades in and out, in 150 ms.
