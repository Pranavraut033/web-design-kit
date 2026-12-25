---
id: cover-flow-carousel
name: 3D rotating carousel
also_called: Cover Flow
tier: award
sources: https://scroll-driven-animations.style/
originated: Andrew Coulter Enright=https://512pixels.net/2023/10/the-history-of-cover-flow/
component: carousel
behaviour: scroll
motion: 3D rotate
driver: scrubbed
platform: web
status: draft
---

## What it does

Items stand in a row. The one in the centre faces you. The others turn away in 3D, and each turns to face you as it passes the centre.

## When to use

Browsing a small set of visual items, such as album art or posters, where the browsing itself is part of the fun.

## When not to use

Finding one item in a large set. Text-heavy items, which are hard to read at an angle. A grid shows more at once.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STEP_PX` | 90 | Finger travel for one cover |
| `CENTER_GAP_PX` | 92 | Distance from the centre cover to its neighbours |
| `SIDE_SPACING_PX` | 34 | Distance between the turned covers |
| `ROTATE_DEG` | 62 | Turn of the side covers |
| `SIDE_SCALE` | 0.82 | Size of the side covers |
| `PERSPECTIVE_PX` | 600 | Strength of the 3D effect |
| `PROJECT_S` | 0.18 | How far a flick carries |
| `STIFFNESS` | 220 | Spring that settles on a cover |
| `DAMPING` | 28 | How fast that spring stops |
| `TAP_SLOP_PX` | 6 | Movement still counted as a click |
| `VELOCITY_WINDOW_MS` | 80 | Finger samples used for the flick speed |
| `STEP_S` | 0.004 | Largest physics step |
| `WHEEL_IDLE_MS` | 120 | Pause after wheel input before it snaps |
| `EDGE_DIVISOR` | 3 | Resistance when pulled past the first or last cover |

## Reduced motion

Covers do not turn. The row steps from one cover to the next with no sliding or spring.
