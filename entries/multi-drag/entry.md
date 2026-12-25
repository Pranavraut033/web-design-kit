---
id: multi-drag
name: Multi-item drag and drop
also_called: multi drag, multi-select drag and drop, bulk move
tier: standard
sources: https://linear.app/changelog/issue-selection, https://www.notion.com/help/manage-your-calendars-and-events, https://github.com/atlassian/react-beautiful-dnd/blob/master/docs/patterns/multi-drag.md
component: list
behaviour: drag
motion: stack, spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Several items are selected first. Dragging any one of them carries the whole selection: that item follows the pointer with a count badge, and the others stay in place, greyed out. A line shows where the group will land. On release they all move there together, with the dragged item first, and they stay selected. Escape cancels the drag and keeps the selection.

## When to use

For moving many things at once, such as sorting a packing list or shifting several tasks to the top of a plan. It saves repeating the same drag for each item.

## When not to use

Not for short lists where people only ever move one item; selecting adds a step. Not as the only way to move items to a place far away or out of sight; offer a "Move to" action as well.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `START_PX` | 4 | Movement before a press becomes a drag |
| `OUTSIDE_PX` | 24 | How far outside the list still counts as inside |
| `GAP_PX` | 2 | Space between rows; the line sits in its middle |
| `EDGE_PX` | 10 | Room kept at the stage edge for the badge and the stack |
| `STIFFNESS` | 400 | Spring that moves rows into place after a drop or a cancel |
| `DAMPING` | 30 | How fast that spring settles |
| `--dim-opacity` | 0.4 | Opacity of the carried items' original rows |

## Reduced motion

The carried item still follows the pointer. After a drop or a cancel all rows are in place at once, with no spring.
