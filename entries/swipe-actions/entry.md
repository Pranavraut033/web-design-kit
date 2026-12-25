---
id: swipe-actions
name: Swipe actions
also_called: swipe to reveal, swipe to delete, trailing actions
tier: official
sources: https://developer.apple.com/documentation/swiftui/view/swipeactions(edge:allowsfullswipe:content:), https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/swipe, https://www.nngroup.com/articles/contextual-swipe/
originated: Apple=https://www.nngroup.com/articles/contextual-swipe/
component: list
behaviour: swipe
motion: slide
driver: gesture-tracked
platform: ios, android
status: draft
---

## What it does

Swiping a row to the left slides it aside and reveals Archive and Delete behind it. Swiping far enough and letting go deletes the row, and the rows below move up.

## When to use

For quick actions on items in a list, such as mail, messages or tasks, where people repeat them often.

## When not to use

As the only way to reach an action, because the gesture is hidden. Not inside something that already scrolls sideways.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ROW_TITLES` | four titles | The rows shown |
| `ACTION_PX` | 72 | Width of each action |
| `OPEN_X` | -144 | Where an open row rests |
| `SLOP_PX` | 8 | Movement before the direction is decided |
| `OPEN_PAST_PX` | 36 (half of `ACTION_PX`) | Drag distance that leaves the row open |
| `FLICK_PX_PER_MS` | 0.5 | Flick speed that opens the row (leftward) or closes it (rightward) |
| `VELOCITY_WINDOW_MS` | 80 | Movement history used for release speed |
| `STIFFNESS` | 400 | Snap spring strength |
| `DAMPING` | 32 | Snap spring damping |
| `FULL_SWIPE_RATIO` | 0.6 | Share of row width past which release deletes |
| `RUBBER_C` | 0.55 | Resistance when dragging right past closed |
| `COLLAPSE_MS` | 200 | Height collapse after removal |
| `FADE_MS` | 150 | Removal fade with reduced motion |

## Reduced motion

The row still follows the finger but snaps open or closed without a spring. A removed row fades out.
