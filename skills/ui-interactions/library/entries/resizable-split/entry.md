---
id: resizable-split
name: Resizable split panes
also_called: window splitter
tier: standard
sources: https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/, https://slack.com/help/articles/212596808-Adjust-your-sidebar-preferences, https://docs.stripe.com/workbench/overview
component: panel
behaviour: drag
motion: resize
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Two panels share a thin line. Drag the line and one panel grows by exactly as much as the other shrinks. The size stays where you let go, and the next drag starts from there. The line stops at a smallest and a largest size. With the keyboard, the arrow keys move the line, Home and End jump to the limits, and Enter hides the first panel or brings it back at its earlier size.

## When to use

When people need a different balance at different times: a sidebar with long names next to a document, or code next to its preview.

## When not to use

On phones, where two panels side by side are both too narrow; show one at a time. Not when one width suits everyone, such as a settings page with a short menu.

## Numbers

The value range comes from the W3C window splitter page. The rest are tuned by eye; the sources state no sizes or timings.

| Constant | Value | Controls |
|---|---|---|
| Splitter value | 0 to 100 | What a screen reader is told: 0 is the smallest size, 100 the largest (W3C) |
| `MIN_PX` | 64 | Smallest width of either panel |
| `DEFAULT_SHARE` | 0.4 | Starting share of the first panel, restored by a double-click or the button |
| `KEY_STEP_PX` | 10 | Distance moved by one arrow key press |
| `GLIDE_MS` | 200 | Time to hide, show, or go back to the default size |
| `--grab-px` | 20 | Width of the area that can be grabbed; 44 on touch screens |
| `--line-ms` | 140 | Time for the line to get stronger on hover |

## Reduced motion

Hiding, showing and going back to the default size happen at once, and the line changes without a fade. Dragging is the same, because the line only follows the pointer.
