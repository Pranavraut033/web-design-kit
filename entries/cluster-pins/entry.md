---
id: cluster-pins
name: Marker clustering
also_called: clusters
tier: standard
sources: https://help.figma.com/hc/en-us/articles/360041547593-View-and-manage-comments, https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files, https://developers.google.com/maps/documentation/javascript/marker-clustering
component: map
behaviour: tap, scroll
motion: merge, split
driver: state-transition
platform: any
status: draft
---

## What it does

Pins that come close together on screen join into one marker that shows how many it holds. Zooming in pulls them apart again. Tapping a numbered marker zooms to its pins. The groups are worked out again at every zoom level, and the numbers always add up to the total.

## When to use

For a map or canvas with more items than fit without overlapping, such as every stop on a long trip. Also for comments pinned to a large drawing.

## When not to use

When there are only a few pins that never overlap. Not when each pin must be visible at all times, such as a map of emergency exits.

## Numbers

Values are tuned by eye unless the row names a source.

| Constant | Value | Controls |
|---|---|---|
| `MERGE_PX` | 60 | Screen distance below which pins join. The default radius in source 3 |
| `ZOOM_MS` | 300 | Time for one zoom, with its split or merge. The default of a common open-source clustering plugin |
| `BASE_PX` | 240 | Width of the whole map at the widest zoom |
| `MIN_ZOOM_LEVEL` | 0 | Widest zoom |
| `MAX_ZOOM_LEVEL` | 4 | Closest zoom. Each level doubles the size |
| `FIT_PAD_PX` | 32 | Space kept around the pins when a cluster is opened |
| `WHEEL_STEP_PX` | 60 | Scroll distance for one zoom level |
| `PAN_KEY_PX` | 60 | Map movement for one arrow key press |
| `DRAG_SLOP_PX` | 4 | Movement before a press counts as a drag |
| Cluster fade | 150 ms | How fast a new cluster appears, set in the CSS |

## Reduced motion

The new zoom level appears at once, with the pins and clusters already in place. Nothing slides.
