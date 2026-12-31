---
id: stretch-overscroll
name: Stretch overscroll
also_called: overscroll stretch, elastic overscroll
tier: official
sources: https://developer.android.com/develop/ui/views/touch-and-input/gestures/scroll
component: list
behaviour: scroll
motion: stretch
driver: gesture-tracked
platform: android
status: draft
---

## What it does

Pulling a list past its end does not move it. The content stretches from that edge instead, and relaxes when let go. A fling that hits an end stretches it in proportion to its speed.

## When to use

On Android scrolling views, to show that the end has been reached while still answering the finger.

## When not to use

Where the platform uses a different overscroll (iOS bounces), or where stretched content would be misread, such as maps, drawings or anything measured by eye.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MAX_STRETCH` | 0.12 | Largest extra vertical scale |
| `STRETCH_DISTANCE_PX` | 300 | How quickly the stretch approaches its limit as the pull grows |
| `STIFFNESS` | 300 | Return spring strength |
| `DAMPING` | 35 | Return spring damping, high enough not to overshoot |
| `SPRING_STEP_S` | 0.004 | Longest spring sub-step, keeps the spring stable when frames drop |
| `FRICTION` | 0.0025 | Inertia slow-down per ms |
| `VELOCITY_WINDOW_MS` | 80 | Movement history used for release speed |
| `MIN_SPEED_PX_PER_MS` | 0.02 | Speed below which inertia stops |
| `WHEEL_LINE_PX` | 16 | Distance of one wheel line |
| `VIEW_HEIGHT_PX` | 320 | Height of the scrolling viewport |
| `ROW_COUNT` | 20 | Number of rows |

## Reduced motion

No stretch. Dragging and flinging stop hard at both ends.
