---
id: spinner
name: Spinner
also_called: looped animation, indeterminate indicator, faster spinner
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/loading, https://www.nngroup.com/articles/progress-indicators/
component: indicator
behaviour: none
motion: rotate
driver: self-playing
platform: any
status: draft
---

## What it does

A looping mark shows that work is under way. It does not say how far along the work is. The demo shows an arc that grows and shrinks as it turns, and a ring of spokes that steps round.

## When to use

For short waits of unknown length, such as fetching a list or submitting a form.

## When not to use

When the length is known or the wait is long; use a progress bar. For loading a whole screen of content, a skeleton is often better. Not for waits so short that it only flashes.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `TURN_MS` | 1600 | One turn of the arc |
| `BREATHE_MS` | 1400 | One grow and shrink of the arc |
| `STEP_TURN_MS` | 900 | One turn of the spokes |
| `SPOKE_COUNT` | 8 | Number of spokes and steps per turn |
| `MIN_SPOKE_OPACITY` | 0.15 | Opacity of the faintest spoke |
| `PULSE_MS` | 1800 | One slow pulse under reduced motion |
| `MIN_PULSE_OPACITY` | 0.35 | Faintest point of that pulse |

## Reduced motion

Nothing turns or changes length. Both marks pulse slowly in opacity, so it is still clear that work is going on.
