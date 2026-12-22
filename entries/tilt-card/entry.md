---
id: tilt-card
name: 3D tilt card
also_called: tilt hover effects, pointer rotation
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/composition/pointer-input-animations, https://tympanus.net/codrops/2016/11/23/tilt-hover-effects/
component: card
behaviour: hover
motion: 3D rotate
driver: gesture-tracked
platform: web, desktop
status: draft
---

## What it does

A card turns in perspective according to where the pointer is over it. The side under the pointer sinks back. A soft glare follows, and the card settles flat when the pointer leaves.

## When to use

For a small number of showcase cards, such as a product, a cover or a membership card, where the depth is part of the appeal.

## When not to use

Not on dense lists or grids of work items, or on cards with small text or small controls that move under the pointer. Touch screens have no hover, so nothing should depend on it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MAX_TILT_DEG` | 14 | Turn at the edge of the card, degrees |
| `HOVER_SCALE` | 1.04 | Size while the pointer is over |
| `PERSPECTIVE_PX` | 700 | Viewing distance; smaller looks deeper |
| `DEPTH_PX` | 28 | How far the picture and text stand off the card |
| `GLARE_OPACITY` | 1 | Strength of the glare |
| `GLARE_RADIUS_PX` | 200 | Reach of the glare |
| `STIFFNESS` | 400 | Spring that chases the pointer |
| `DAMPING` | 30 | Spring damping |
| `STEP_S` | 0.004 | Largest spring sub-step, seconds |

## Reduced motion

The card stays flat and does not grow. Only the glare appears, with a 150 ms fade, at the pointer position.
