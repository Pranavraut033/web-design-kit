---
id: fade-through
name: Fade through
also_called: top-level switch
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md
component: screen
behaviour: tap
motion: fade, scale
driver: state-transition
platform: android
status: draft
---

## What it does

The old screen fades out fully. Then the new one fades in while growing slightly. Nothing slides.

## When to use

Switching between areas that are equal and unrelated, such as the tabs of a bottom navigation bar.

## When not to use

For steps with an order or a parent and child link, where direction helps. Use shared axis or a shared element there.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `OUT_MS` | 90 | Fade out of the old screen |
| `IN_MS` | 210 | Fade and scale in of the new screen |
| `IN_SCALE` | 0.92 | Starting size of the new screen |
| `FADE_MS` | 150 | Fade time with reduced motion |
| `IN_EASING` | cubic-bezier(0, 0, 0, 1) | Curve on the way in |
| `OUT_EASING` | cubic-bezier(0.4, 0, 1, 1) | Curve on the way out |

## Reduced motion

No scaling and no gap. The new screen fades in quickly.
