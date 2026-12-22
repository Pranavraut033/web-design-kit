---
id: momentum-scrolling
name: Momentum scrolling
also_called: inertial scrolling, fling, deceleration rate, use inertia when scrolling
tier: official
sources: https://developer.android.com/develop/ui/views/animations/fling-animation, https://developer.apple.com/documentation/uikit/uiscrollview/decelerationrate-swift.struct, https://support.apple.com/guide/mac-help/change-pointer-control-settings-accessibility-unac899/mac
component: list
behaviour: flick
motion: decelerate
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A flick keeps the list moving after the finger lifts. It starts at the release speed and slows under friction. Touching it stops it at once.

## When to use

For any long list, page or picker moved by touch or trackpad. It lets people cross a lot of content with little effort.

## When not to use

Where the user needs to stop on an exact position, such as a slider, a map crop or a drawing canvas.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `FRICTION_PER_S` | 2 | How fast the speed dies away |
| `MIN_FLING_PX_PER_S` | 80 | Slower releases do not coast |
| `STOP_PX_PER_S` | 8 | Speed at which coasting ends |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |
| `KEY_STEP_PX` | 56 | Distance for one arrow key press |
| `PAGE_RATIO` | 0.9 | Page Up, Page Down and Space distance, as a share of the view |

## Reduced motion

The list still follows the finger. It stops where the finger lifts, with no coasting.
