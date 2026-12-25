---
id: context-menu-preview
name: Context menu with preview
also_called: peek and pop, haptic touch preview, touch and hold, quick actions
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/context-menus, https://developer.apple.com/design/human-interface-guidelines/gestures, https://support.apple.com/guide/iphone/perform-quick-actions-iphcc8f419db/ios
originated: Apple=https://www.apple.com/uk/newsroom/2015/09/09Apple-Introduces-iPhone-6s-iPhone-6s-Plus/
component: menu
behaviour: hold
motion: lift, dim
driver: state-transition
platform: ios
status: draft
---

## What it does

Touching and holding an item lifts a larger preview of it, dims and blurs the rest, and shows a short menu. You can slide to an action and let go, or lift and then tap one. Tapping the preview opens the item. Tapping outside closes it.

## When to use

For a few extra actions on a list row, photo, link or icon, where a preview helps the user check they picked the right one.

## When not to use

Not as the only way to reach an action, because holding is hidden. Not for the main action of an item, which should be a tap.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 500 | Hold time before the menu opens |
| `OPEN_MS` | 280 | Lift and menu animation, and the close |
| `SLOP_PX` | 10 | Finger travel that cancels the hold; once open, travel needed before letting go picks an action |
| `PRESS_SCALE` | 0.95 | Shrink while waiting |
| `PREVIEW_LEFT_PX` | 30 | Preview left edge inside the phone |
| `PREVIEW_TOP_PX` | 24 | Preview top edge inside the phone |
| `PREVIEW_WIDTH_PX` | 180 | Preview width |
| `PREVIEW_HEIGHT_PX` | 196 | Preview height |
| `MENU_GAP_PX` | 12 | Space between preview and menu |
| `REDUCED_FADE_MS` | 150 | Fade with reduced motion |

## Reduced motion

The item does not shrink, lift or fly. The preview, dimming and menu fade in over 150 ms where they end up.
