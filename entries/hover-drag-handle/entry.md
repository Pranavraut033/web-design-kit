---
id: hover-drag-handle
name: Hover drag handle
also_called: drag handle, block handle
tier: standard
sources: https://www.notion.com/help/writing-and-editing-basics, https://www.notion.com/help/keyboard-shortcuts, https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/about-tasklists
component: list row
behaviour: hover
motion: fade
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

A six-dot grip fades in to the left of the row the pointer is on, and only that row. Dragging the grip lifts the row, and a line shows where it will land. Letting go drops it there and the steps renumber. A click on the grip without dragging opens a small menu. Escape during a drag puts the row back.

## When to use

For text that people both edit and reorder, such as the blocks of a document or the steps of a recipe. The text stays free for selecting, and the page stays calm until someone points at a row.

## When not to use

Not in an app used mainly by touch, where there is no hover; show the grips all the time instead. Not when reordering is the main job of the screen, such as ranking a list, because a hidden grip is easy to miss.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `FADE_MS` | 140 | Time for the grip to fade in or out |
| `START_PX` | 4 | Movement before a press on the grip becomes a drag |
| `OUTSIDE_PX` | 24 | How far outside the list still counts as inside |
| `SETTLE_MS` | 180 | Time for rows to slide into place after a drop, a move or a cancel |
| `--dim-opacity` | 0.4 | Opacity of the original row while it is dragged |

## Reduced motion

The grip appears and disappears without a fade. After a drop, a move or a cancel the rows are in place at once. The lifted row still follows the pointer.
