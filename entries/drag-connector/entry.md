---
id: drag-connector
name: Drag to connect
also_called: wiring, connection noodle
tier: standard
sources: https://help.figma.com/hc/en-us/articles/31011968186007-FD4B-Add-prototype-connections, https://www.notion.com/releases/2022-12-15, https://super.so/blog/how-to-create-notion-timeline-dependencies-2024
component: canvas
behaviour: drag
motion: draw
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

A small handle appears on the edge of an item. Pressing it and dragging pulls out a line that follows the pointer. Near another item the line snaps to it, and letting go there leaves a lasting line with an arrowhead. Letting go over empty space makes no link. An item can have several lines, and they stay attached when it moves. To remove a line, select it and press Delete, or drag its arrow end to empty space.

## When to use

When people need to show that one thing leads to another, such as steps in a flow, tasks that wait for each other or screens in a prototype.

## When not to use

Not when each item has only one simple setting to choose; a menu is quicker. Not as the only way on a small screen with many items, where lines cross and handles are hard to hit.

## Numbers

All values are tuned by eye. The sources state none.

| Constant | Value | Controls |
|---|---|---|
| `SNAP_PX` | 22 | How close to an item the pointer must be before the line snaps to it |
| `SLOP_PX` | 4 | Movement below this counts as a click, not a drag |
| `END_PX` | 26 | How close to the arrow end a press must be to pick that end up |
| `CURVE_MIN_PX` | 16 | Smallest bend of a line |
| `CURVE_MAX_PX` | 48 | Largest bend of a line |
| `NUDGE_PX` | 8 | Distance one arrow key press moves an item |
| Handle fade | 140 ms | How fast the handle appears on hover, set in the CSS |

## Reduced motion

The handle appears at once instead of fading in. The line still follows the pointer, because that is the control itself.
