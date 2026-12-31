---
id: radial-menu
name: Radial menu
also_called: pie menu, ring menu
tier: standard
sources: https://www.nngroup.com/articles/ui-elements-glossary/, https://blog.dshr.org/2018/05/pie-menus.html, https://en.wikipedia.org/wiki/Pie_menu
originated: PIXIE=https://donhopkins.com/home/Wiseman%20Notes%20on%20Radial%20Menus%20in%20PIXIE.pdf
component: menu
behaviour: tap, hold
motion: expand
driver: state-transition
platform: any
status: draft
---

## What it does

Pressing opens a wheel of choices centred on the pointer. Moving towards a choice lights its whole slice. Only the direction counts, not the distance. Letting go runs the choice and closes the wheel. A quick click leaves the wheel open, so you can move and click instead. The centre is a dead zone: letting go or clicking there cancels, and so does Escape.

Each choice keeps its place, so the direction can be learned. This is the later pie menu form. The first radial menus were different: their buttons stayed on screen around the cursor and were picked with a light pen.

## When to use

A drawing or map tool where the same few actions are used all day. A game or a pen screen, where a short stroke is easier than reaching for a list.

## When not to use

More than eight choices, or choices with long names, because the slices get too thin. An object at the edge of the screen, where part of the wheel would be cut off.

## Numbers

All values are tuned by eye. The sources give no sizes or timings. They do say that four or eight choices suit a keyboard best.

| Constant | Value | Controls |
|---|---|---|
| `RADIUS_PX` | 88 | Outer radius of the wheel |
| `DEAD_PX` | 22 | Radius of the centre that cancels |
| `LABEL_PX` | 62 | Distance of the labels from the centre |
| `EDGE_PX` | 4 | Space kept between the wheel and the edge of the card |
| `OPEN_MS` | 140 | Time for the wheel to grow and fade in |
| `CLOSE_MS` | 100 | Time for the wheel to fade out |
| `OPEN_SCALE` | 0.6 | Size the wheel grows from |

## Reduced motion

The wheel does not grow. It fades in and out in place. Slices light up as before.
