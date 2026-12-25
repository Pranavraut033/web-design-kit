---
id: wheel-picker
name: Wheel picker
also_called: wheels picker, scroll-dependent wheel list
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/pickers, https://developer.android.com/develop/ui/compose/touch-input/scroll/scroll-modifiers
originated: Apple=https://patents.google.com/patent/US20080165149A1/en
component: picker
behaviour: scroll
motion: scale, snap
driver: gesture-tracked
platform: ios, android
status: draft
---

## What it does

Values sit on a drum that turns as you drag it. Rows get smaller and fainter away from the centre. A flick keeps turning, slows down and stops on a row. Dragging and the arrow keys loop without an end: after 23 or 59 comes 00, in both directions. A mouse wheel stops at the first and last number, so the page can scroll on. The demo sets an alarm time.

## When to use

For picking from a short ordered set on a phone, such as hours, minutes or dates.

## When not to use

Not for long lists people need to search. On desktop, typing or a dropdown is faster.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ITEM_PX` | 36 | Drag distance for one row |
| `ITEM_ANGLE_DEG` | 22 | Angle between rows on the drum |
| `RADIUS_PX` | 96 | Drum radius |
| `SHRINK_RATIO` | 0.3 | How much rows shrink away from the centre |
| `GLIDE_TAU_S` | 0.32 | How long a flick keeps turning (time constant) |
| `FLICK_ROWS_PER_S` | 3 | Speed above which a release counts as a flick |
| `STIFFNESS` | 220 | Snap spring stiffness |
| `DAMPING` | 28 | Snap spring damping |
| `VELOCITY_WINDOW_MS` | 80 | Recent movement used to measure flick speed |
| `MAX_FLICK_ROWS_PER_S` | 40 | Fastest flick allowed |
| `TAP_SLOP_PX` | 5 | Movement still counted as a tap |
| `PAGE_ROWS` | 5 | Rows moved by Page Up and Page Down |
| `SUBSTEP_S` | 0.004 | Largest spring step (s) |

## Reduced motion

Dragging still follows the finger. There is no momentum or spring; release, keys and taps jump straight to the row.
