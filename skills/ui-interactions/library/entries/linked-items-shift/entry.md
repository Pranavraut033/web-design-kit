---
id: linked-items-shift
name: Dependency shifting
also_called: automatic date shifting, bumping
tier: standard
sources: https://linear.app/changelog/2024-08-08-project-dependencies, https://linear.app/docs/project-dependencies, https://www.notion.com/help/tasks-and-dependencies
component: timeline
behaviour: drag
motion: push
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Bars on a timeline are joined by lines that say which one must finish first. Dragging a bar also moves the bars that depend on it, during the drag, and the lines follow. Bars it depends on and bars without a link stay where they are. "Keep gap" moves every dependent bar by the same amount. "On overlap" uses up the gap first and then pushes. "Never" moves only the dragged bar. A line turns red with a badge when a bar starts before the one it waits for has ended.

## When to use

For plans where one late step delays the next, such as building a shed: plan, build, then tile the roof. It saves moving every later step by hand.

## When not to use

Not when the later dates are fixed, such as a booked event; show the conflict instead. Not for a simple list of tasks that can be done in any order.

## Numbers

No source gives numbers. All values are tuned by eye. The shifting rules come from the sources.

| Constant | Value | Controls |
|---|---|---|
| `DAYS` | 14 | Days shown across the timeline |
| `FIRST_DAY` | 2 | Date of the first column |
| `BAR_PX` | 32 | Bar height |
| `ROW_PX` | 46 | Distance from one row to the next |
| `ELBOW_PX` | 8 | How far inside the bar ends a line leaves and arrives |
| `STIFFNESS` | 400 | Pull of the spring that settles bars on whole days |
| `DAMPING` | 30 | How fast that spring comes to rest |

## Reduced motion

The dragged bar and its dependents still follow the pointer. On release, cancel or reset they jump to their days instead of sliding there.
