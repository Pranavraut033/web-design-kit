---
id: drop-to-combine
name: Drag to merge
also_called: none
tier: standard
sources: https://help.pinterest.com/en/article/merge-boards-and-sections, https://docs.github.com/en/desktop/managing-commits/squashing-commits-in-github-desktop, https://blog.github.com/news-insights/product-news/github-desktop-2-9-squashing-reordering-amending/
component: grid
behaviour: drag
motion: merge
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Drag one item onto the middle of another. The target lights up and a label says they will merge. Letting go opens a question; nothing has changed yet. Confirm, and the dragged item disappears while the target holds the contents of both. Cancel, and both stay as they were. Near the edge of an item a line shows instead, and dropping there only changes the order. No line shows where the item already is. The menu button on each item does the same merge without dragging.

## When to use

For joining things of the same kind that hold other things: two folders of recipes, two photo albums. Also for tidying up a list that has near duplicates.

## When not to use

When the two things cannot sensibly become one, such as two contacts for different people. Not without the question if there is no undo, because a drop is easy to get wrong.

## Numbers

All values are tuned by eye. The sources state none; one of them says only that the drop must land on the centre.

| Constant | Value | Controls |
|---|---|---|
| `EDGE_ZONE` | 0.22 | Share of an item's width and height, on each side, that reorders instead of merging |
| `OUTSIDE_PX` | 40 | How far from an item the reorder line still shows |
| `DRAG_START_PX` | 4 | Movement before a press becomes a drag |
| `SETTLE_MS` | 220 | Time for items to move to their places |
| `MERGE_MS` | 280 | Time for the merged item to shrink into the target |
| `BUMP_SCALE` | 1.25 | How much the count grows for a moment after a merge |

## Reduced motion

Items change place at once, and the merged item disappears without flying to the target. The count does not grow and shrink. The highlight, the label and the copy under the pointer stay.
