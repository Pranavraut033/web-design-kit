---
id: modifier-drag-duplicate
name: Hold a key and drag to duplicate
also_called: none
tier: standard
sources: https://help.figma.com/hc/en-us/articles/4409078832791-Copy-and-paste-objects, https://www.notion.com/help/keyboard-shortcuts, https://support.apple.com/en-us/102650
component: canvas object
behaviour: drag
motion: copy
driver: gesture-tracked
platform: desktop
status: draft
---

## What it does

With Option or Alt held, dragging an object leaves the original where it is and moves a copy with the pointer. A plus badge shows that it is a copy. Release to drop it. Without the key the same drag moves the object, and pressing or letting go of the key half-way switches between the two. Right after a copy, Control or Command plus D makes another one at the same distance and direction, so repeated presses build an even row.

## When to use

In editors where people repeat things they have already made, such as shapes on a canvas, events in a calendar or files between folders.

## When not to use

Not as the only way to copy, because nothing on screen tells people about the key; keep a menu item or button too. Not where a second copy causes harm, such as a payment or a booking.

## Numbers

All values are tuned by eye. That the shortcut keeps the distance of the drag comes from the first source.

| Constant | Value | Controls |
|---|---|---|
| `SLOP_PX` | 3 | Movement below this counts as a click, so no copy is made |
| `OFFSET_PX` | 12 | Distance of a copy made with the shortcut when there was no drag before it |
| `NUDGE_PX` | 8 | Distance one arrow key press moves the selected note |

## Reduced motion

Nothing changes. The copy only follows the pointer, and all other changes are instant.
