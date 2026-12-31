---
id: steeping-tea
name: Hibiscus, steeping
kind: look
technique: grainy gradient from Paper Shaders, its colours and speed set by a slider and by stirring
library: "@paper-design/shaders, Apache-2.0, https://github.com/paper-design/shaders"
weight: 27 KB gzip of code; fonts come on top
status: draft
---

## What it does

Colour hangs in water. A slider sets the minutes and the water goes from clear over pink to garnet, a little late, as colour does. Stir with the button or by dragging and it swirls, then calms.

## When to use

Tea, dye, ink, wine, perfume: something that changes with time. The slider can carry a real fact.

## When not to use

As a background with no meaning. Behind text. Where the colour must be exact: these are chosen by eye and the page says so.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `DRIFT` | 0.32 | The water is never quite still |
| `STIR` / `REST_PER_S` | 3.2 / 0.9 | One stir, and how fast it calms |
| `DRAW_MIN` | 2.2 min | Until about two thirds of the colour is out |
| `EASE_PER_S` | 5 | How late the picture follows the slider |
| `WEAK`, `PINK`, `FULL` | four colours each | Without the middle set, pale into garnet goes through grey |

## Simpler version

A still CSS gradient per minute mark, faded. The page already has one as its fallback.

## Reduced motion

A still picture. The slider changes the colour at once; Stir and Pause are not shown.

## Without WebGL or script

A plain gradient in the same colours, without controls.

## What it costs

60 pictures a second while it drifts, about 1.6 million pixels at most. None when paused, and the library stops off screen. Measured in headless Chrome on a Mac, 31 December 2026.

## Not checked

Safari, Firefox, a real phone, a weak graphics chip, a screen reader. How fast real hibiscus colours water was not measured.
