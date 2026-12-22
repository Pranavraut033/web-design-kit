---
id: jelly-toggle
name: Squash and stretch toggle
also_called: jelly toggle, elastic switch, liquid switch
tier: standard
sources: unverified
component: toggle
behaviour: tap, drag
motion: spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A switch whose thumb behaves like soft rubber. It widens and flattens when pressed, can be dragged, stretches as it travels and settles back into a circle.

## When to use

For a few prominent settings in a playful or consumer product, where the switch is something people enjoy touching.

## When not to use

In long settings lists or serious tools, where the wobble is noise. Not where the platform's own switch is expected.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `TRACK_W_PX` | 64 | Track width |
| `TRACK_H_PX` | 36 | Track height |
| `THUMB_PX` | 28 | Thumb diameter at rest |
| `PRESS_STRETCH` | 1.35 | Thumb width while pressed, as a multiple |
| `PRESS_SQUASH` | 0.88 | Thumb height while pressed, as a multiple |
| `PRESS_STIFFNESS` | 400 | Spring stiffness of the press stretch |
| `PRESS_DAMPING` | 30 | Spring damping of the press stretch |
| `MAX_PULL_PX` | 8 | Most extra width from pulling past an end |
| `STIFFNESS` | 320 | Spring stiffness of the thumb's travel |
| `DAMPING` | 18 | Spring damping of the travel; lower overshoots more |
| `VELOCITY_STRETCH` | 0.0012 | Extra width, as a multiple of the thumb, per px/s of speed |
| `MAX_VELOCITY_STRETCH` | 0.35 | Cap on the speed stretch, as a multiple of the thumb |
| `TAP_SLOP_PX` | 4 | A press that moves less than this is a tap |
| `FADE_MS` | 120 | Track colour fade under reduced motion |

## Reduced motion

The thumb jumps to the other side without stretching, and the track colour fades in 120 ms. While dragged it still follows the finger.
