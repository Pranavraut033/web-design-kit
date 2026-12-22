---
id: radio-pop
name: Radio pop
also_called: radio dot scale
tier: standard
sources: unverified
component: radio button
behaviour: tap
motion: scale
driver: state-transition
platform: any
status: draft
---

## What it does

The inner dot of a radio button pops in when its option is chosen. It grows a little past its size, then settles. The dot that was selected shrinks away.

## When to use

For a short list where exactly one option can be chosen. The pop confirms which one was picked.

## When not to use

For a list of more than about seven options; use a picker or a dropdown. Not for on and off settings; use a switch.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `POP_MS` | 260 | Time for the dot to grow in (ms) |
| `OUT_MS` | 120 | Time for the old dot to shrink away (ms) |
| `RING_MS` | 150 | Ring colour and press transition (ms) |
| `OVERSHOOT` | 2.2 | How far the dot grows past full size (curve value) |
| `PRESS_SCALE` | 0.9 | Shrink of the circle while pressed |

## Reduced motion

The dot and ring change at once. There is no growth, overshoot or press shrink.
