---
id: swipe-to-dismiss
name: Swipe to dismiss
also_called: SwipeToDismissBox, commit only after flick ends
tier: official
sources: https://developer.android.com/develop/ui/compose/touch-input/user-interactions/swipe-to-dismiss, https://developer.android.com/reference/androidx/recyclerview/widget/ItemTouchHelper
popularised: webOS=https://www.igen.fr/ios/2014/06/lheritage-de-webos-dans-ios-86327
component: list row, card
behaviour: swipe
motion: slide, collapse
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Swiping a row moves it sideways and shows the action behind it. A far swipe or a flick throws it off, then the other rows close the gap. A short swipe springs back. Nothing is decided until the finger lifts.

## When to use

For clearing items from a list or a stack: mail, notifications, tasks. Offer undo, because the gesture is easy to do by accident.

## When not to use

When a row needs several actions; use swipe actions. When the screen already scrolls or pages sideways. Never as the only way to delete.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ROW_TITLES` | 4 titles | Rows in the demo |
| `SLOP_PX` | 8 | Movement before a swipe or scroll is chosen |
| `DISMISS_RATIO` | 0.45 | Share of the row width that dismisses on release |
| `FLICK_PX_PER_MS` | 0.6 | Release speed that counts as a flick |
| `VELOCITY_WINDOW_MS` | 80 | Time span used to measure release speed |
| `MIN_EXIT_PX_PER_MS` | 1.2 | Slowest speed at which a row leaves |
| `STIFFNESS` | 400 | Spring back stiffness |
| `DAMPING` | 32 | Spring back damping |
| `COLLAPSE_MS` | 220 | Time for the gap to close |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

The row still follows the finger. A short swipe returns at once. A dismissed row fades out and the gap closes with no movement.
