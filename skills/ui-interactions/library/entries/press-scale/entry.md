---
id: press-scale
name: Press scale
also_called: press feedback, tap scale, bounce on tap, fire on release
tier: standard
sources: unverified
component: button
behaviour: tap
motion: spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

The button shrinks a little while pressed and springs back with a small overshoot on release. The action fires on release, and only if the pointer is still on the button or just beside it. Sliding away cancels; sliding back presses again.

## When to use

On buttons and tappable cards, especially on touch, where the finger hides most of the control and a physical response confirms the press.

## When not to use

On dense rows of small controls or wide list items, where scaling looks jumpy. A highlight works better there.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PRESS_SCALE` | 0.96 | Size while pressed |
| `PRESS_STIFFNESS` | 400 | Spring stiffness going down |
| `PRESS_DAMPING` | 30 | Spring damping going down |
| `STIFFNESS` | 300 | Spring stiffness coming back |
| `DAMPING` | 15 | Spring damping coming back; lower overshoots more |
| `HIT_SLOP_PX` | 12 | How far outside the button still counts, on every side |

The spring runs on the scale in percent (96 to 100), so the stop threshold of 0.01 stays small against the movement.

## Reduced motion

No scaling. The pressed colour changes instantly.
