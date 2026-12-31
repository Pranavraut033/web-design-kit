---
id: pinch-to-zoom
name: Pinch to zoom
also_called: spread to zoom
tier: official
sources: https://support.apple.com/guide/iphone/learn-basic-gestures-iph75e97af9b/ios
popularised: Apple=https://www.macrumors.com/2013/05/22/fiftythree-gives-behind-the-scenes-look-at-developing-papers-zoom-feature/
component: image, map
behaviour: pinch
motion: scale
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Two fingers scale the content about the point between them. Spreading zooms in, pinching zooms out. Past the limits it gives a little, then springs back. When zoomed, one finger pans.

## When to use

For content with detail worth a closer look: photos, maps, diagrams, scanned pages.

## When not to use

For ordinary text and controls that should just be readable at normal size. Do not make it the only way to zoom, because it needs two fingers.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MIN_SCALE` | 1 | Smallest resting zoom |
| `MAX_SCALE` | 5 | Largest resting zoom |
| `RUBBER_EXPONENT` | 0.4 | How much scale gives past a limit |
| `RUBBER_FACTOR` | 0.55 | How much panning gives past an edge |
| `WHEEL_SCALE_PER_PX` | 0.0025 | Zoom rate for the mouse wheel |
| `PINCH_WHEEL_SCALE_PER_PX` | 0.01 | Zoom rate for a trackpad pinch |
| `KEY_SCALE_STEP_RATIO` | 1.4 | Zoom step for + and - |
| `KEY_PAN_PX` | 40 | Pan step for arrow keys |
| `STIFFNESS` | 300 | Spring pull toward rest |
| `DAMPING` | 32 | Spring braking |
| `SUBSTEP_MS` | 4 | Largest spring time step |
| `MAX_FRAME_MS` | 64 | Most time one frame may advance the spring |

## Reduced motion

The fingers are still followed. The spring back and key zooms become instant.
