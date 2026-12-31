---
id: press-tilt
name: Tilt on press
also_called: press tilt
tier: standard
sources: unverified
component: card
behaviour: tap
motion: tilt
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A card tips toward the point being pressed, as if pushed into the screen there. Sliding the finger moves the tilt with it. Letting go or sliding off the card springs it flat; sliding back on while still pressed tilts it again.

## When to use

For a large card or tile that is itself the button, where a little depth makes the press feel physical.

## When not to use

Not on small controls or dense lists, where the tilt is too small to see or too busy. Not on text the user is reading.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MAX_TILT_DEG` | 14 | Tilt at the edge |
| `PRESS_SCALE` | 0.97 | Shrink while held |
| `PRESS_STIFFNESS` | 400 | Spring into the press |
| `PRESS_DAMPING` | 30 | Spring into the press |
| `RELEASE_STIFFNESS` | 300 | Spring back |
| `RELEASE_DAMPING` | 15 | Spring back |
| `--perspective-px` | 700px | Viewing distance; smaller looks deeper |
| `REDUCED_FADE_MS` | 150 | Fade of the light under the finger |

## Reduced motion

No tilt or shrink. A soft light appears under the finger to show the press.
