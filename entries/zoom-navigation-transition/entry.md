---
id: zoom-navigation-transition
name: Zoom navigation transition
also_called: iOS 18 zoom transition
tier: official
sources: https://developer.apple.com/videos/play/wwdc2024/10145/
component: cell, screen
behaviour: tap, drag
motion: zoom
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

A tapped tile grows into the next screen. The screen can be dragged down to shrink it, and released to send it back into its tile. It can be caught while it is still moving.

## When to use

For grids of pictures or cards where each one opens a full screen: photo libraries, galleries, playlists.

## When not to use

For plain text rows with no visible shape to grow from. Not where a downward drag must scroll or do something else at the top of the screen.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 320 | Spring pull toward open or closed |
| `DAMPING` | 32 | Spring friction |
| `STEP_S` | 0.004 | Longest spring sub-step, seconds |
| `MAX_FRAME_S` | 0.25 | Most time one frame may advance, seconds |
| `SHRINK_DISTANCE_PX` | 500 | Downward drag that would shrink the screen to nothing |
| `MIN_DRAG_SCALE` | 0.55 | Smallest size while dragged |
| `DISMISS_PX` | 90 | Downward drag that closes on release |
| `FLICK_PX_PER_S` | 500 | Release speed that decides on its own |
| `VELOCITY_WINDOW_MS` | 80 | Samples used to measure release speed |
| `CELL_RADIUS_PX` | 16 | Corner radius when closed |
| `SCREEN_RADIUS_PX` | 28 | Corner radius when open |
| `GRID_SCALE` | 0.94 | Size of the grid behind the open screen |
| `GRID_DIM_OPACITY` | 0.5 | Opacity of the grid behind |
| `FADE_MS` | 150 | Fade time with reduced motion |

## Reduced motion

No zoom and no spring. The screen appears or goes with a short fade. A drag still follows the finger and then snaps.
