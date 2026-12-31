---
id: rubber-band-overscroll
name: Rubber-band overscroll
also_called: rubber-banding, elastic scroll, bounce scroll
tier: official
sources: https://developer.apple.com/videos/play/wwdc2018/803/, https://developer.apple.com/documentation/uikit/uiscrollview/bounces
originated: Apple=https://patents.google.com/patent/US7469381B2/en
component: list
behaviour: scroll
motion: spring
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Pulling a list past its end moves it with growing resistance. Letting go springs it back to the edge. A fling into an end overshoots by its momentum and returns.

## When to use

On iOS scrolling views, to show that the end has been reached while still answering the finger.

## When not to use

Where the platform uses a different overscroll (Android stretches), or in a small nested scroller where the bounce would fight the page around it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RUBBER_C` | 0.55 | Resistance past the edge; higher follows the finger more |
| `STIFFNESS` | 200 | Return spring strength |
| `DAMPING` | 26 | Return spring damping |
| `FRICTION` | 0.0025 | Inertia slow-down per ms |
| `VELOCITY_WINDOW_MS` | 80 | Movement history used for release speed |
| `MIN_SPEED_PX_PER_MS` | 0.02 | Speed below which inertia stops |
| `MAX_OFFSET_RATIO` | 0.9 | Furthest a fling can overshoot, as a share of viewport height |
| `WHEEL_LINE_PX` | 16 | Distance of one wheel line |
| `VIEW_HEIGHT_PX` | 320 | Height of the scrolling viewport |
| `ROW_COUNT` | 20 | Number of rows |

## Reduced motion

No bounce. Dragging and flinging stop hard at both ends.
