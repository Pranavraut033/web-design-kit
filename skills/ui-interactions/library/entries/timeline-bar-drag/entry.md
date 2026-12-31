---
id: timeline-bar-drag
name: Draggable timeline bar
also_called: task bar drag, Gantt Chart bar drag
tier: standard
sources: https://www.notion.com/help/timelines, https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout, https://docs.oracle.com/cd/E80480_01/help/en/user/144583.htm
component: timeline
behaviour: drag
motion: slide, stretch
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Each bar on a timeline is one item, from its start date to its end date. Dragging the left edge changes the start date. Dragging the right edge changes the end date. Dragging the middle slides the whole bar, so both dates change and the length stays the same. The dates change live during the drag, and the bar settles on whole days when it is let go. Escape during a drag puts the old dates back.

## When to use

For planning work where the length and the order of items matter, such as a trip plan or a project schedule. It suits quick changes of a few days that people want to compare with the other rows.

## When not to use

Not for setting one exact date far away, such as a birthday; a date field is faster. Not as the only way to edit dates on a phone, where a one-day bar is too small to grab well.

## Numbers

No source gives numbers. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `DAYS` | 10 | Days shown across the timeline |
| `FIRST_DAY` | 2 | Date of the first column |
| `MIN_DAYS` | 1 | Shortest bar; an edge cannot pass the other edge |
| `STIFFNESS` | 400 | Pull of the spring that settles a bar on whole days |
| `DAMPING` | 30 | How fast that spring comes to rest |

## Reduced motion

The bar still follows the pointer. On release it jumps to the nearest whole day instead of sliding there.
