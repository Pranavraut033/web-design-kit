---
id: popover-edge-flip
name: Popover that flips at the edge
also_called: anchored tooltip with position fallback, flip-block
tier: official
sources: https://developer.chrome.com/blog/anchor-positioning-api
component: tooltip, popover
behaviour: scroll, tap
motion: reposition
driver: state-transition
platform: web
status: draft
---

## What it does

A popover sits next to its trigger and follows it. When there is no room on the preferred side, it moves to the other side. It also shifts sideways to stay inside the edge, and its arrow keeps pointing at the trigger.

## When to use

For popovers, tooltips and menus attached to a control that can be near any edge or can scroll.

## When not to use

Not for content too tall to fit on either side; use a sheet or a dialog. Not when the position carries meaning and must not move.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LINES_ABOVE` | 9 | Placeholder lines above the trigger |
| `LINES_BELOW` | 12 | Placeholder lines below the trigger |
| `START_TOP_PX` | 90 | Where the trigger sits at load |
| `GAP_PX` | 10 | Space between trigger and popover |
| `EDGE_PX` | 8 | Space kept from the frame edge |
| `ARROW_INSET_PX` | 16 | Closest the arrow gets to a corner |
| `ENTER_MS` | 180 | Fade and slide in, also after a flip |
| `EXIT_MS` | 150 | Fade out |
| `SLIDE_PX` | 6 | Distance of the slide in |

## Reduced motion

The popover fades in at its new side without sliding.
