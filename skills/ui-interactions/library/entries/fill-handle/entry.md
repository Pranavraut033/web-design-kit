---
id: fill-handle
name: Fill handle
also_called: AutoFill, Autofill handle
tier: standard
sources: https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/editing-items-in-your-project, https://tidbits.com/1992/06/08/excel-4-0-for-the-mac-i/, https://patents.google.com/patent/US5685001
originated: Microsoft Excel=https://tidbits.com/1992/06/08/excel-4-0-for-the-mac-i/
component: table
behaviour: drag
motion: fill
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Selected cells have a small square at the lower right corner. Dragging it down, up or sideways stretches an outline over more cells. Nothing is written until release. Then the covered cells are filled and become the new selection, ready to drag again. One number is copied. Two or more numbers, and day or month names, continue as a series. Holding Ctrl or Option on release swaps copy and series, and so does the button that appears after a fill. Dragging the square back into the selection shades cells and clears them on release. Escape during a drag cancels it.

## When to use

In a table where people often repeat or continue a value over many cells, such as dates down a trip plan or the same status on ten rows.

## When not to use

Not for tables that are only read. Not as the only way to fill cells on a phone, where the square is small; offer a menu action too. Not across cells that hold values people may not notice being replaced, unless there is an undo.

## Numbers

No source gives numbers. The sizes are tuned by eye. The rules for copy, series, trend and clearing come from the patent and the 1992 article in the sources.

| Constant | Value | Controls |
|---|---|---|
| `ROW_COUNT` | 6 | Rows in the sheet |
| `COL_COUNT` | 4 | Columns in the sheet |
| `MAX_DECIMALS` | 2 | Digits shown after the point |
| `LISTS` | 7 days, 12 months | Names that continue and start again at the end |

The square is 10 px wide, or 14 px on touch screens. Its hit area is 22 px, or 36 px on touch screens, so that the cells next to it can still be pressed.

## Reduced motion

Nothing slides in this demo. The outline steps from cell to cell and the values appear at once, so it is the same with reduced motion.
