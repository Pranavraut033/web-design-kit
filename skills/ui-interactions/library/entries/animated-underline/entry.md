---
id: animated-underline
name: Animated underline
also_called: link underline draw
tier: award
sources: unverified
component: link
behaviour: hover
motion: draw
driver: state-transition
platform: web
status: draft
---

## What it does

A line draws under a link from left to right when the pointer is over it. When the pointer leaves, the line carries on out to the right. Reversing part way continues from where the line is.

## When to use

Navigation links, footers and portfolio pages where links are not underlined by default and need a clear hover and focus state.

## When not to use

Links inside body text. Those need an underline at all times, or people cannot find them. Touch screens have no hover, so do not rely on it there.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DRAW_MS` | 300 | Time for an edge of the line to cross the word |
| `TAP_HOLD_MS` | 500 | How long the line stays after a touch is lifted |

## Reduced motion

The line appears and disappears at once, with no drawing.
