---
id: edge-swipe-drawer
name: Edge-swipe drawer
also_called: swipe to open drawer
tier: standard
sources: unverified
component: drawer
behaviour: swipe
motion: slide
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Swiping in from the screen edge drags the drawer open under the finger. A flick or passing halfway leaves it open. Swiping back or tapping the dimmed area closes it.

## When to use

For secondary navigation on a small screen, together with a visible menu button.

## When not to use

For main destinations, which belong in view. Where the system uses the same edge for going back, the two gestures can clash.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `EDGE_PX` | 28 | Width of the zone that starts a swipe |
| `SLOP_PX` | 6 | Movement before the direction is chosen |
| `FLICK_PX_PER_MS` | 0.4 | Speed that decides by direction |
| `VELOCITY_WINDOW_MS` | 80 | Recent movement used to measure speed |
| `OPEN_FRACTION` | 0.5 | Share showing that opens on a slow release |
| `RUBBER_FACTOR` | 0.55 | Resistance past full width |
| `OVERPULL_FRACTION` | 0.2 | Farthest it stretches past full width, as a share of the width |
| `SCRIM_MAX_RATIO` | 0.4 | Darkness of the scrim when open |
| `STIFFNESS` | 400 | Spring pull toward rest |
| `DAMPING` | 40 | Spring braking |
| `SUBSTEP_MS` | 4 | Largest spring time step |
| `MAX_FRAME_MS` | 64 | Most time one frame may advance the spring |

## Reduced motion

The drawer appears and disappears at once. A drag is still followed.
