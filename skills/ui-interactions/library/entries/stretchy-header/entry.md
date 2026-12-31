---
id: stretchy-header
name: Stretchy header
also_called: stretchy header image
tier: standard
sources: unverified
component: header
behaviour: scroll
motion: scale
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Pulling down past the top makes the header picture grow to fill the gap. It springs back on release.

## When to use

On profile, album, place and article screens that open with a large picture.

## When not to use

When the picture must not be cropped, such as a chart or text in an image. Not where pull down already means refresh.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HEADER_PX` | 180 | Resting height of the picture |
| `RUBBER_RATIO` | 0.55 | Resistance of the pull |
| `FRICTION_PER_S` | 2 | How fast a fling slows |
| `MIN_FLING_PX_PER_S` | 80 | Slower releases do not coast |
| `STOP_PX_PER_S` | 8 | Speed at which coasting ends |
| `STIFFNESS` | 200 | Spring pull back to the top |
| `DAMPING` | 28 | Spring braking |
| `MAX_BOUNCE_PX_PER_S` | 1800 | Cap on the speed of a bounce at the top |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |
| `KEY_STEP_PX` | 56 | Distance for one arrow key press |
| `PAGE_RATIO` | 0.9 | Page Up, Page Down and Space distance, as a share of the view |

## Reduced motion

The picture still follows the finger while held. On release it returns at once, and there is no coasting or bounce.
