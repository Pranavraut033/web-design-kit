---
id: drag-tilt-speed
name: Velocity-based drag tilt
also_called: natural dragging animation, natural drag, tilt effect
tier: standard
sources: https://slack.engineering/building-custom-animations-in-the-workflow-builder/, https://github.com/rokborf/natural-drag-animation-rbdnd, https://gist.github.com/golimpio/9345328
component: card
behaviour: drag
motion: tilt, spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A dragged card leans in the direction it moves. The faster it moves, the more it leans. Slow down or stop and it straightens, even while you still hold it. On release it goes upright into its place.

## When to use

On a board or list where people drag cards sideways, such as a to-do board. Also for sorting photos or pieces in a game.

## When not to use

Not for sliders or resize handles, where the exact position matters. Not for wide rows or whole windows, because a small angle moves their far corners a long way.

## Numbers

The fade of 0.9 comes from the add-on in the sources. Its multiplier is 1.3; the lower value here suits this small board. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `TILT_PER_PX` | 0.2 | Degrees added for each pixel moved |
| `TILT_FADE` | 0.9 | Share of the lean kept after each 1/60 s (from the source) |
| `MAX_TILT_DEG` | 18 | The lean never passes this angle |
| `LIFT_SCALE` | 1.04 | Size of the card while held |
| `STIFFNESS` | 400 | Spring that moves the released card into place |
| `DAMPING` | 30 | How quickly that spring settles |
| `SHIFT_MS` | 160 | Time for the other cards to make room |

## Reduced motion

The card follows the pointer with no lean and no change in size. On release it is in its place at once, and the other cards move at once.
