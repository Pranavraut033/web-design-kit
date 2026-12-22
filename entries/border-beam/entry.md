---
id: border-beam
name: Border beam
also_called: shimmer stroke, travelling border light
tier: award
sources: https://magicui.design/docs/components/border-beam
component: card, button
behaviour: none
motion: travel along path
driver: self-playing
platform: web
status: draft
---

## What it does

A short light with a fading tail travels around the border of a card at a steady speed.

## When to use

To draw the eye to one thing on a page, such as the recommended plan or a box that is working.

## When not to use

Not on more than one or two elements at once, and not beside text people need to read for a long time. It never stops, so it competes for attention.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LOOP_MS` | 6000 | Time for one lap |
| `BEAM_RATIO` | 0.22 | Beam length as a share of the border |
| `TAIL_STEPS` | 12 | Number of strokes that make the tail |
| `STEP_OPACITY` | 0.22 | Opacity of each stroke |
| `WIDTH_PX` | 2 | Beam thickness |
| `STILL_OPACITY` | 0.6 | Border strength with reduced motion |

## Reduced motion

Nothing travels. The whole border is lit at a steady strength.
