---
id: scroll-snap
name: Scroll snap
also_called: fast-snap video scroll, snap points
tier: official
sources: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
component: list
behaviour: scroll
motion: snap
driver: gesture-tracked
platform: web
status: draft
---

## What it does

Scrolling settles on set positions. With one stop per gesture on, a single flick moves one item however hard it is. Arrow keys, Page Up, Page Down and Space also move one item.

## When to use

For full-screen video feeds, onboarding pages, carousels and pickers where each item should land in place.

## When not to use

For text or lists people scan freely. Snapping fights them, and a tall item can become hard to read.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STOP_GAP_PX` | 310 | Distance between stops: card height plus gap |
| `PROJECT_FRICTION_PER_S` | 4 | Used to guess where a flick would coast to |
| `FLICK_PX_PER_S` | 250 | Release speed that counts as a flick |
| `STIFFNESS` | 200 | Spring pull to the stop |
| `DAMPING` | 28 | Spring braking |
| `WHEEL_END_MS` | 120 | Quiet time that ends a wheel gesture |
| `WHEEL_PASS_CLIPS` | 3 | Clips' worth of wheel travel in one gesture before the page scrolls instead |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |

## Reduced motion

The list jumps straight to the stop, with no spring.
