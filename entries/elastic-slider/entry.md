---
id: elastic-slider
name: Elastic slider
also_called: stretchy slider
tier: standard
sources: unverified
component: slider
behaviour: drag
motion: stretch
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A slider whose track stretches and thins when the thumb is dragged past either end. The further you pull, the less it gives. On release it springs back.

## When to use

For volume, brightness and other playful controls where the end of the range should be felt rather than just stopping.

## When not to use

Not in dense forms or data tools, where the effect distracts. Not where the value must be typed or set exactly.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MAX_STRETCH_PX` | 44 | The limit the stretch approaches |
| `RUBBER_RATIO` | 0.55 | How much the track gives at first |
| `THIN_RATIO` | 0.45 | Share of track height lost at full stretch |
| `STIFFNESS` | 400 | Spring back stiffness |
| `DAMPING` | 18 | Spring back damping |
| `KEY_STEP` | 5 | Change per arrow key press |
| `KEY_BUMP_PX_PER_S` | 220 | Speed of the bump when a key pushes past an end |
| `GRAB_RADIUS_PX` | 22 | Distance from the thumb that counts as grabbing it |
| `SUBSTEP_S` | 0.004 | Largest spring step (s) |

## Reduced motion

The track does not stretch or bounce. The thumb stops at the end.
