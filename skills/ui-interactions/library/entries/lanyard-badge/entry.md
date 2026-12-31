---
id: lanyard-badge
name: Swinging lanyard badge
also_called: dropping lanyard, interactive 3D event badge
tier: product
sources: https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber
originated: Vercel=https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber
component: badge
behaviour: drag
motion: swing
driver: gesture-tracked
platform: web
status: draft
---

## What it does

A badge drops in and hangs from a strap that bends. Press it anywhere and it is held at that point. Drag it and the strap trails behind. Let go and it falls, swings and slowly comes to rest. While it swings it turns on the strap; a fast throw can show its back for a moment. Then it turns its front back to you. You can grab it again at any time.

## When to use

On an event page or a ticket page, where a visitor sees a badge with their own name. Also as a small reward after signing up.

## When not to use

Not on a page where people need to finish a task, such as a checkout. Not as the only place where a name or a ticket number can be read, because it moves.

## Numbers

The source uses 3D scene units, not pixels. It gives the three joints, the badge shape, the hanging point and the damping of 2 used here. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `JOINTS` | 3 | Links in the strap (from the source) |
| `LINK_PX` | 38 | Length of one link |
| `CARD_W_PX` | 96 | Badge width (source shape, 0.8 by 1.125, at 60 px per unit) |
| `CARD_H_PX` | 135 | Badge height (same scale) |
| `HANG_PX` | 87 | Distance from badge centre up to the strap (1.45 units in the source) |
| `GRAVITY_PX_S2` | 2400 | Pull downward |
| `DAMPING` | 2 | How fast the swing dies out (from the source) |
| `CARD_WEIGHT` | 5 | Badge weight compared with a strap joint |
| `SUBSTEPS` | 4 | Physics steps per frame |
| `ITERATIONS` | 14 | Passes per step that keep the strap and badge together |
| `MAX_SPEED_PX_S` | 1800 | Speed limit after a throw |
| `RECOIL` | 9 | How fast a stretched strap returns to its length |
| `HAND_SMOOTHING` | 0.4 | Share of the newest pointer speed used for a throw |
| `SPIN_GAIN` | 0.09 | How much sideways speed turns the badge |
| `SPIN_STIFFNESS` | 20 | Pull that turns the front back to the viewer |
| `SPIN_DAMPING` | 2.5 | How fast the turning stops |
| `HOLD_SPIN_DAMPING` | 14 | The same, while the badge is held |
| `PUSH_PX_S` | 420 | Speed added by one arrow key press |
| `REST_SPEED_PX_S` | 3 | Speed below which it counts as still |
| `REST_FRAMES` | 40 | Still frames before the loop stops |
| `EDGE_PX` | 8 | Closest the held point gets to the edge of the scene |
| `NAME_PX` | 15 | Letter size of the name on the badge |
| `MIN_NAME_PX` | 12 | Smallest letter size when a long word needs more room |

## Reduced motion

The badge hangs still from the start and does not drop, swing or turn. It can still be dragged. On release it is back at rest at once. Arrow keys and the drop button do not move it.
