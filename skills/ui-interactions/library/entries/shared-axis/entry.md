---
id: shared-axis
name: Shared axis
also_called: horizontal slide page transition, slide and fade
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md, https://learn.microsoft.com/en-us/windows/apps/develop/motion/page-transitions, https://developer.chrome.com/docs/web-platform/view-transitions/same-document
component: screen
behaviour: tap
motion: slide, fade
driver: state-transition
platform: any
status: draft
---

## What it does

The old and new screens move together along one axis while one fades out and the other fades in. X and Y slide. Z scales. Going back reverses the direction.

## When to use

Between screens with an order or a parent and child link: steps in a setup, pages in a flow, a date picker moving by month.

## When not to use

Between unrelated top-level areas, where a direction would suggest an order that is not there. Use fade through there.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MOVE_MS` | 300 | Length of the whole transition |
| `OUT_FADE_PART` | 0.35 | Share of the time used to fade the old screen out |
| `SLIDE_PX` | 30 | Travel on the X and Y axes |
| `Z_SMALL_SCALE` | 0.8 | Smaller size on the Z axis |
| `Z_LARGE_SCALE` | 1.1 | Larger size on the Z axis |
| `FADE_MS` | 150 | Fade time with reduced motion |
| `EASING` | cubic-bezier(0.4, 0, 0.2, 1) | Curve of the movement, slow enough at the start that the new screen is still sliding when it fades in |

## Reduced motion

No sliding or scaling. The new screen fades in quickly.
