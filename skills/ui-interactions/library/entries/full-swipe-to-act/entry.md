---
id: full-swipe-to-act
name: Full swipe to act
also_called: swipe commanding execute mode
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/swipe, https://developer.apple.com/documentation/swiftui/view/swipeactions(edge:allowsfullswipe:content:)
component: list row
behaviour: swipe
motion: slide, threshold
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Swiping a row reveals its actions. Past a threshold one action takes over the whole area, and releasing there runs it. Pulling back before release cancels. A short swipe leaves the buttons open.

## When to use

For the one action people repeat often on list items, such as delete or archive, when it can be undone.

## When not to use

Not when the action cannot be undone and has no confirmation. Not as the only route, because the gesture is hidden.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ACTION_W_PX` | 72 | Width of one revealed action |
| `FULL_RATIO` | 0.75 | Share of row width that arms the full swipe; keep it well past two action widths |
| `TAP_SLOP_PX` | 8 | Movement before the drag starts |
| `FLICK_PX_PER_MS` | 0.5 | Flick speed that opens or closes |
| `EXIT_MS` | 220 | Row slides out |
| `COLLAPSE_MS` | 220 | Gap closes |
| `STALE_MS` | 80 | A finger still for this long before release has no flick |
| `STIFFNESS` | 500 | Settle spring stiffness |
| `DAMPING` | 45 | Settle spring damping |
| `EPS` | 0.1 | Rest threshold of the spring |

## Reduced motion

The row jumps open or closed and is removed at once. Dragging still follows the finger.
