---
id: glass-shape-merge
name: Glass shapes that merge
also_called: glass effect transitions
tier: official
sources: https://developer.apple.com/documentation/swiftui/glasseffecttransition
component: button group
behaviour: tap
motion: morph
driver: state-transition
platform: any
status: draft
---

## What it does

Glass shapes that are close flow into one shape. When a group opens, new shapes bud out of an existing one and separate. When it closes, they join it again.

## When to use

For a small group of related floating controls that expand from one button, on platforms that use this material.

## When not to use

Not for controls that are unrelated, because merging says they belong together. Not for large groups or menus with text; use a menu.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SIZE_PX` | 48 | Diameter of each shape |
| `SPACING_PX` | 58 | Distance between shape centres when open |
| `MAIN_X_PX` | 206 | Centre of the main button from the left |
| `ROW_Y_PX` | 160 | Centre of the row from the top |
| `BLUR_PX` | 7 | Blur of the merge filter; larger joins from farther apart |
| `STIFFNESS` | 220 | Spring that moves the shapes |
| `DAMPING` | 24 | Damping of that spring |
| `STAGGER_MS` | 30 | Delay between one shape and the next |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

The tools appear and disappear at their final places with a short fade. Nothing travels or merges.
