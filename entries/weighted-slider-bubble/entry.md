---
id: weighted-slider-bubble
name: Weighted slider bubble
also_called: swinging value bubble, pendulum tooltip, tilting slider label
tier: award
sources: unverified
component: slider
behaviour: drag
motion: spring, tilt
driver: gesture-tracked
platform: any
status: draft
---

## What it does

The value bubble sits on a stem above the thumb and has weight. It leans back against the direction of travel, more at higher speed, and swings to rest when the thumb stops or turns round. It hides after release once it has settled.

## When to use

Playful or brand-led sliders where the value is chosen by feel, such as volume, mood or a tip amount.

## When not to use

Dense settings screens, precise data entry, or anywhere motion distracts from the number. Not for several sliders close together.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS_PER_S2` | 150 | Pull of the tilt spring towards its target |
| `DAMPING_PER_S` | 6.5 | How fast the swinging dies out |
| `MAX_TILT_DEG` | 30 | Largest lean the drag speed asks for |
| `LIMIT_TILT_DEG` | 45 | Hard stop for the overshoot |
| `TILT_GAIN_DEG_PER_PX_S` | 0.05 | Lean per unit of thumb speed |
| `VELOCITY_SMOOTH_S` | 0.04 | Smoothing time of the thumb speed |
| `KEY_KICK_DEG_PER_S` | 180 | Swing given by one key press |
| `SUBSTEP_S` | 0.004 | Largest spring step |
| `SETTLE_DEG` | 0.5 | Tilt below which the bubble may hide |
| `SETTLE_DEG_PER_S` | 6 | Swing speed below which it may hide |
| `LINGER_MS` | 350 | Shortest time shown after release |
| `SHOW_MS` | 180 | Time for the bubble to appear |
| `HIDE_MS` | 150 | Time for the bubble to leave |

## Reduced motion

The bubble stays upright with no swing, and fades in and out without growing.
