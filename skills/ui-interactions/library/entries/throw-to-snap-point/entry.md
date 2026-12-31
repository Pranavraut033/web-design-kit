---
id: throw-to-snap-point
name: Throw to projected snap point
also_called: momentum projection, inertia glide with snapping
tier: official
sources: https://developer.apple.com/videos/play/wwdc2018/803/, https://gsap.com/docs/v3/Plugins/InertiaPlugin/
component: floating panel
behaviour: flick
motion: spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

The release speed predicts where the panel would land, and it springs to the snap point nearest that spot. A short flick can send it to the far corner.

## When to use

For floating things with a few allowed resting places: picture-in-picture video, chat heads, tool palettes, sheets with several heights.

## When not to use

When the object should stay exactly where it is dropped.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PANEL_W_PX` | 84 | Panel width |
| `PANEL_H_PX` | 120 | Panel height |
| `MARGIN_PX` | 12 | Gap from the screen edges at rest |
| `DECELERATION_RATE` | 0.998 | Share of speed kept each millisecond, used to project the landing. As remembered from the WWDC 2018 talk in sources; not re-checked |
| `VELOCITY_WINDOW_MS` | 80 | Recent movement used to measure speed |
| `RUBBER_FACTOR` | 0.55 | Resistance when dragged past the edges |
| `MAX_SPEED_PX_PER_S` | 2000 | Most release speed given to the spring, so a hard flick stays in view. The aim uses the full speed |
| `STIFFNESS` | 220 | Spring pull toward rest |
| `DAMPING` | 23 | Spring braking |
| `SUBSTEP_MS` | 4 | Largest spring time step |
| `MAX_FRAME_MS` | 64 | Most time one frame may advance the spring |

## Reduced motion

The panel jumps to the chosen corner and the landing dot is not shown. A drag is still followed.
