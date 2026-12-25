---
id: glass-touch-glow
name: Glass flex and glow on touch
also_called: interactive glass, Liquid Glass interactive
tier: official
sources: https://developer.apple.com/videos/play/wwdc2025/219/
originated: Apple=https://developer.apple.com/videos/play/wwdc2025/219/
component: button
behaviour: tap, drag
motion: flex, glow
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

A pressed glass button swells, stretches toward the finger and lights up from under the fingertip. The light spills onto glass next to it. On release it springs back.

## When to use

On platforms that use this material, for a few floating controls where touch feedback should feel physical.

## When not to use

Not on every button in a dense screen, and not for text-heavy surfaces. Do not fake it next to system controls that behave differently.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `FLEX_SCALE` | 0.1 | Extra size while pressed |
| `PULL_MAX_PX` | 16 | Farthest the button follows the finger |
| `STRETCH_PER_PX` | 0.006 | Stretch per pixel of pull |
| `GLOW_PX` | 110 | Radius of the light |
| `GLOW_PEAK_RATIO` | 0.9 | Strongest opacity of the light |
| `GLOW_PEAK_DARK_RATIO` | 0.35 | The same in dark mode, lower so the light label stays readable |
| `STIFFNESS` | 300 | Spring for the flex |
| `DAMPING` | 15 | Damping of that spring |
| `GLOW_IN_MS` | 80 | Time for the light to come on |
| `GLOW_OUT_MS` | 350 | Time for the light to fade |

## Reduced motion

The button does not swell, move or stretch. The light under the finger stays, because it shows what is pressed.
