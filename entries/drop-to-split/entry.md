---
id: drop-to-split
name: Drag to split
also_called: split view, split-screen, create columns
tier: standard
sources: https://www.notion.com/help/columns-headings-and-dividers, https://thomasjfrank.com/how-to-create-multi-column-layouts-in-notion/, https://clipcontent.substack.com/p/arc-has-changed-the-way-i-browse-22-11-08
component: layout
behaviour: drag
motion: reflow
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Drag a block near the side of another and a vertical line shows where it will land. Drop it there and the two share the width side by side. A third or fourth block adds another column. Above or below a block the line is horizontal and spans the full width: dropping there only changes the order, or takes a block out of its columns and makes it full width again. Letting go where there is no line, or pressing Escape, changes nothing.

## When to use

For layouts people arrange themselves, such as notes with a list beside a picture. Also for opening two documents next to each other in one window.

## When not to use

On narrow phone screens, where columns are too thin to read; stack the blocks instead. Not for a list where only the order matters, because the side targets get in the way.

## Numbers

All values are tuned by eye. The sources state none.

| Constant | Value | Controls |
|---|---|---|
| `ROW_PX` | 56 | Height of a row |
| `GAP_PX` | 10 | Space between rows and between columns |
| `LEFT_ZONE_PX` | 10 | How far inside a block's left edge still counts as its left side. Small, so dragging straight down by the handles only reorders |
| `RIGHT_ZONE` | 0.25 | Share of a block's width, from the right, that counts as its right side |
| `OUTSIDE_PX` | 40 | How far outside the page the line still shows |
| `DRAG_START_PX` | 4 | Movement before a press becomes a drag |
| `GHOST_PX` | 130 | Largest width of the copy under the pointer |
| `NARROW_PX` | 90 | Below this column width the handle sits above the text |
| `SETTLE_MS` | 220 | Time for blocks to move to their new places |

## Reduced motion

Blocks jump to their new places at once. The copy under the pointer and the guide line stay, because they show where the block will land.
