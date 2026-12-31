---
id: icon-to-app-zoom
name: Icon-to-app zoom
also_called: app launch zoom
tier: standard
sources: unverified
component: app icon
behaviour: tap, swipe
motion: zoom
driver: state-transition
platform: ios, android
status: draft
---

## What it does

Tapping an app icon grows a window out of that icon until it fills the screen. Going home shrinks it back into the same icon.

## When to use

When something opens from a small item and returns to it, so people can see where it came from. Home screens, and grids where each tile opens a full view.

## When not to use

Not when there is no visible source item. Not for moving between steps of one task; use a push.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 320 | Spring stiffness of the zoom |
| `DAMPING` | 32 | Spring damping of the zoom |
| `ICON_RADIUS_PX` | 12 | Corner radius at icon size |
| `SCREEN_RADIUS_PX` | 31 | Corner radius at full screen |
| `FACE_FADE_END` | 0.5 | Zoom progress where the icon face has faded out |
| `HOME_SCALE` | 0.94 | Size the home screen shrinks to behind the open app |
| `SWIPE_PX` | 24 | Upward swipe on the bar that goes home |
| `TAP_SLOP_PX` | 10 | Most movement that still counts as a tap on the bar |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

The window does not grow or shrink. It fades in and out at full size.
