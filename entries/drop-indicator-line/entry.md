---
id: drop-indicator-line
name: Drop indicator line
also_called: blue guides, blue indicator
tier: standard
sources: https://help.figma.com/hc/en-us/articles/360040450233-Arrange-layers-with-Smart-selection, https://www.notion.com/help/writing-and-editing-basics, https://www.notion.com/help/keyboard-shortcuts
component: list
behaviour: drag
motion: slide
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

While an item is dragged, a thin line jumps to the gap where the item would land. The other items stay still and the original stays in place, dimmed. Letting go moves the item to the line, and its background flashes once. Escape, or letting go outside the list, puts it back.

## When to use

For lists where the order matters and the rows should not move during the drag, such as a to-do list or a page made of blocks. It also suits rows of different heights, because nothing has to make room.

## When not to use

Not for a free canvas, where an item can land anywhere and there is no gap to mark. Not for dropping onto a target such as a folder; highlight the folder instead.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `--line-px` | 2px | Line thickness, from published design guidelines |
| `--cap-px` | 8px | Width of the round end cap; half of it sticks out to the left, from published design guidelines |
| `--dim-opacity` | 0.4 | Opacity of the original while dragged, from published design guidelines |
| `PREVIEW_OFFSET_PX` | 8 | Distance of the preview below the pointer, from published design guidelines |
| `GAP_PX` | 8 | Space between rows; the line sits in its middle, tuned by eye |
| `START_PX` | 4 | Movement before a press becomes a drag, tuned by eye |
| `OUTSIDE_PX` | 24 | How far outside the list still counts as inside, tuned by eye |
| `FLASH_MS` | 700 | Length of the flash after a drop, tuned by eye |
| `FLASH_REDUCED_MS` | 150 | Length of the flash with reduced motion, tuned by eye |
| `STIFFNESS` | 400 | Spring that returns the preview after a cancel, tuned by eye |
| `DAMPING` | 30 | How fast that spring settles, tuned by eye |

## Reduced motion

The preview still follows the pointer and the line still jumps. After a cancel the preview disappears at once instead of springing back, and the flash is a 150 ms fade.
