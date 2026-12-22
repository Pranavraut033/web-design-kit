---
id: overlay-from-trigger
name: Overlay grows from its trigger
also_called: popover scaling from origin, origin-anchored dropdown with scrim, origin-aware menu animation, Liquid Glass morph
tier: official
sources: https://developer.apple.com/videos/play/wwdc2025/323/
component: menu, popover
behaviour: tap
motion: scale, morph
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping a button turns it into a menu. The surface starts at the button's size and place, then grows toward the free side of the screen. Closing folds it back into the button.

## When to use

For menus and popovers, so people can see which control they came from and where it goes on close.

## When not to use

For large tasks or forms, use a sheet or a dialog. Not for a menu opened from a keyboard shortcut with no visible button.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 380 | Spring pull |
| `DAMPING` | 30 | Spring friction, low enough for a small overshoot |
| `MENU_WIDTH_PX` | 190 | Open menu width |
| `MENU_RADIUS_PX` | 20 | Open menu corner radius |
| `ROW_PX` | 44 | Menu row height |
| `PAD_PX` | 6 | Menu inner padding |
| `CONTENT_FROM_RATIO` | 0.35 | Point in the growth where the button label is gone and rows start to show |
| `FADE_MS` | 150 | Fade used with reduced motion |

## Reduced motion

The menu appears at full size with a short fade. Nothing grows or moves.
