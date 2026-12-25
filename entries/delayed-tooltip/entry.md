---
id: delayed-tooltip
name: Delayed tooltip
also_called: tooltip delay group, tooltip warm-up, hover intent tooltip
tier: standard
sources: https://www.nngroup.com/articles/timing-exposing-content/, https://www.nngroup.com/articles/tooltip-guidelines/
originated: Microsoft=https://patents.google.com/patent/US6281879B1/en
component: tooltip
behaviour: hover
motion: fade
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

A tooltip waits a moment before appearing, so passing over a button does not set it off. Once one is showing, the neighbouring buttons show theirs at once.

## When to use

For toolbars and other rows of icon-only buttons, where people may want to read several names in a row.

## When not to use

For information people need in order to act, which should be visible text. Not on touch screens, which have no hover.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `OPEN_DELAY_MS` | 500 | Hover time before the first tooltip (NN/g recommends 300 to 500 ms) |
| `SKIP_WINDOW_MS` | 400 | Time after closing in which the next one opens at once |
| `GAP_PX` | 8 | Space between tooltip and button |
| `EDGE_PX` | 8 | Closest the tooltip comes to the stage edge |
| `--enter-ms` | 150ms | Fade and grow in |
| `--exit-ms` | 100ms | Fade out |
| `--enter-scale` | 0.96 | Starting size when entering |

## Reduced motion

The tooltip only fades; it does not scale.
