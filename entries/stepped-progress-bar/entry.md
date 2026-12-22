---
id: stepped-progress-bar
name: Stepped progress bar
also_called: segmented progress
tier: standard
sources: unverified
component: progress bar
behaviour: tap
motion: draw, fill
driver: state-transition
platform: any
status: draft
---

## What it does

A bar split into one segment per step. Finishing a step draws its segment in from the start side. Going back draws it out again.

## When to use

For a short flow with a fixed number of steps, such as sign-up or checkout.

## When not to use

When the number of steps changes along the way, or there are so many that the segments become slivers. Not for measuring a download; use a continuous bar.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SEG_MS` | 450 | Time for a segment to draw in or out |
| `STEPS` | 4 names | Number and titles of the steps (no unit) |

## Reduced motion

Segments fill and empty at once. The buttons do not shrink.
