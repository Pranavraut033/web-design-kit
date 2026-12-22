---
id: image-trail
name: Image trail
also_called: cursor image trail
tier: award
sources: https://tympanus.net/codrops/2019/08/07/image-trail-effects/
component: image
behaviour: hover
motion: follow, fade
driver: gesture-tracked
platform: web
status: draft
---

## What it does

As the pointer moves, pictures drop along its path. Each slides from the last drop point to the new one, waits, then shrinks and fades. The newest sits on top.

## When to use

On a portfolio or gallery landing page, to show a body of images in a playful way.

## When not to use

Not where people need to see or pick a particular image, since they vanish. Not over text or controls, and not as the only way to reach the pictures.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SPAWN_DISTANCE_PX` | 56 | Pointer travel between pictures |
| `POOL_COUNT` | 12 | Most pictures on screen; the oldest is reused |
| `SLIDE_MS` | 400 | Time to slide into place |
| `HOLD_MS` | 500 | Age at which the fade starts |
| `FADE_MS` | 450 | Time to fade out |
| `END_SCALE` | 0.4 | Size reached as it fades |
| `REDUCED_FADE_MS` | 150 | Fade time with reduced motion |

## Reduced motion

Pictures appear where they are dropped, with no sliding or shrinking, and fade out in 150 ms.
