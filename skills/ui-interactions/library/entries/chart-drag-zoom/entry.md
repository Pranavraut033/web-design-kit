---
id: chart-drag-zoom
name: Drag to zoom
also_called: none
tier: standard
sources: https://vercel.com/docs/observability, https://axiom.co/changelog/show-events
component: chart
behaviour: drag
motion: zoom
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Dragging sideways over a chart marks a span of time with a shaded band. Letting go keeps the band and shows a Zoom in button. Choosing it redraws the chart for that span only, with a new time axis and finer points. You can mark and zoom again, or reset to the full range. A click or Escape removes the band.

## When to use

For time charts where a short event matters, such as a spike in errors during a day. Also when the same span will filter a list next to the chart.

## When not to use

For small charts with a handful of points, where there is nothing more to show. Not on a chart that already scrolls or pans sideways with the same drag.

## Numbers

Tuned by eye. The sources state no timings.

| Constant | Value | Controls |
|---|---|---|
| `ZOOM_MS` | 300 | Time to redraw from one range to the next |
| `DRAG_SLOP_PX` | 4 | Movement below which a press is a click, not a drag |
| `MIN_SPAN_MIN` | 10 | Shortest range in minutes. A shorter band grows to this |
| `DAY_START_MIN` | 480 | Start of the data, in minutes after midnight |
| `FULL_SPAN_MIN` | 720 | Length of the data in minutes |
| `MAX_POINTS` | 72 | Most points drawn across the chart |
| `POINT_STEPS_MIN` | 1, 2, 5, 10 | Minutes that one point can stand for |
| `MAX_TICKS` | 4 | Most steps between times on the axis |
| `TICK_STEPS_MIN` | 2, 5, 10, 15, 30, 60, 120, 180 | Minutes that one step on the axis can stand for |
| `KEY_STEP` | 0.05 | Share of the visible range that one arrow key press moves |
| `KEY_BAND` | 0.25 | Share of the visible range first marked with the keyboard |
| `PLOT_PX` | 160 | Height of the plot |
| `PLOT_TOP_PX` | 16 | Space above the highest value |

## Reduced motion

The zoomed chart appears at once instead of moving to the new range. The band still follows the pointer.
