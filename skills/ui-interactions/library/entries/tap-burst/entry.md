---
id: tap-burst
name: Tap burst
also_called: particle burst on tap
tier: standard
sources: unverified
component: button
behaviour: tap
motion: particles
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping the button throws small particles outward, with a ring that grows and fades. The particles slow, drop a little and disappear.

## When to use

For a rare, happy moment that the user chose: favourite, star, reward. It plays when the state turns on. For a button that counts every press, use the applause button.

## When not to use

Not on frequent or serious actions such as save, delete or pay. Not when turning something off.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PARTICLE_COUNT` | 14 | Particles per burst |
| `SPREAD_PX` | 90 | How far they travel |
| `SPREAD_JITTER_RATIO` | 0.35 | Random variation in distance |
| `LIFE_MS` | 700 | How long a particle lives |
| `DRAG_PER_S` | 7 | How fast they slow down |
| `GRAVITY_PX_PER_S2` | 160 | Downward pull |
| `RING_MS` | 350 | Ring animation time |
| `RING_SCALE` | 1.9 | Final ring size |
| `PRESS_SCALE` | 0.92 | Button shrink while pressed |
| `FADE_MS` | 150 | Ring fade with reduced motion |
| `REDUCED_RING_SCALE` | 1.2 | Fixed ring size with reduced motion |

## Reduced motion

No particles and no press shrink. A ring fades once around the button, and the star still changes colour.
