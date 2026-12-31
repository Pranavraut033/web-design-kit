---
id: text-shimmer
name: Gradient text shimmer
also_called: shimmer text
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/composition/composition-lighting
component: text
behaviour: none
motion: shimmer
driver: self-playing
platform: any
status: draft
---

## What it does

A band of light moves across the letters, over and over. The text itself stays still and readable.

## When to use

For a short status that is still in progress, such as "Thinking" or "Loading", or to draw the eye to one short line.

## When not to use

Not on more than one line of text at a time, and not on long passages. Stop it once the work is done.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `CYCLE_MS` | 2200 | Time for one pass of the band |
| `BAND_PCT` | 20 | Width of the band, as a share of the gradient, which is three times the text width |

## Reduced motion

The shimmer stops. The text is shown in the normal text colour.
