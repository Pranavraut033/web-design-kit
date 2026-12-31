---
id: path-draw
name: Path draw
also_called: checkmark draw, success checkmark, Draw On and Draw Off, self-drawing line
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/sf-symbols, https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/
popularised: Jake Archibald=https://css-tricks.com/svg-line-animation-works/
component: icon
behaviour: none
motion: draw
driver: state-transition
platform: any
status: draft
---

## What it does

A stroke draws itself along its path. Here a ring draws, then a tick draws inside it. Pressing again draws both off.

## When to use

To confirm that something succeeded, such as a payment or a sent message, or to bring one icon into view.

## When not to use

Not for icons seen all the time, or for long complex shapes that take too long to finish. Always pair it with text.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RING_MS` | 500 | Time to draw the ring |
| `TICK_DELAY_MS` | 380 | Wait before the tick starts |
| `TICK_MS` | 320 | Time to draw the tick |
| `OFF_MS` | 250 | Time to draw both off |
| `FADE_MS` | 150 | Fade used under reduced motion |
| `PRESS_SCALE` | 0.97 | Shrink of the button while pressed |

## Reduced motion

The finished ring and tick fade in without drawing. Reset removes them at once.
