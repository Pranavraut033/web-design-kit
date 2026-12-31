---
id: marquee-select
name: Marquee selection
also_called: selection marquee, selection box
tier: standard
sources: https://help.figma.com/hc/en-us/articles/360040449873-Select-layers-and-objects, https://www.notion.com/help/writing-and-editing-basics, https://www.notion.com/help/keyboard-shortcuts
component: canvas
behaviour: drag
motion: stretch
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Dragging from empty space draws a rectangle from the press point to the pointer. Every object it touches is selected while you drag, and drops out again if the rectangle shrinks off it. On release the rectangle goes and the selection stays. A new drag replaces the selection. Shift adds to it, and Shift-click removes one object.

## When to use

When people need to pick several loose objects at once, such as shapes on a canvas or files in an icon view.

## When not to use

Not in a simple list on a phone, where the same drag scrolls the page; use checkboxes there. Not as the only way to select, because it needs a precise drag.

## Numbers

All values are tuned by eye. The sources state none.

| Constant | Value | Controls |
|---|---|---|
| `SLOP_PX` | 3 | Movement below this counts as a click, not a drag |
| `NUDGE_PX` | 8 | Distance one arrow key press moves the selected objects |

## Reduced motion

Nothing changes. The rectangle only follows the pointer, and objects switch to selected at once with no animation.
