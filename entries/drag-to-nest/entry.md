---
id: drag-to-nest
name: Drag to nest
also_called: reparenting
tier: standard
sources: https://manual.raycast.com/notes, https://www.notion.com/help/writing-and-editing-basics, https://www.notion.com/help/keyboard-shortcuts
component: tree
behaviour: drag
motion: indent
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Dragging a row up or down picks the place, and dragging it left or right picks the level. Further right puts it inside the row above, further left moves it out a level. The guide line starts further right for a deeper level, and the row that would become the parent is tinted. Children travel with their parent. Escape puts everything back.

## When to use

For outlines where both order and grouping matter, such as a trip plan with sub-tasks or a page tree. One drag sets both, and the same drag to the left undoes it.

## When not to use

Not for flat lists, where a small sideways slip would nest a row by mistake. Not when an item can go into a container that is far away or closed; a "Move to" picker is easier.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `INDENT_PX` | 20 | Indent of one level, and the sideways drag that changes the level by one |
| `GAP_PX` | 2 | Space between rows; the line sits in its middle |
| `START_PX` | 4 | Movement before a press becomes a drag |
| `OUTSIDE_PX` | 24 | How far above or below the list still counts as inside |
| `STIFFNESS` | 400 | Spring that moves rows into place after a drop or a cancel |
| `DAMPING` | 30 | How fast that spring settles |
| `--dim-opacity` | 0.4 | Opacity of the original rows while they are dragged |

## Reduced motion

The dragged rows still follow the pointer and the line still shows the place and level. After a drop or a cancel all rows are in place at once, with no spring.
