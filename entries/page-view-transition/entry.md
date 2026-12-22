---
id: page-view-transition
name: Page view transition
also_called: view transition, cross-document transition
tier: official
sources: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
component: page
behaviour: tap
motion: any
driver: state-transition
platform: web
status: draft
---

## What it does

The browser takes a picture of the old state and of the new one, then animates between them. Here the tapped picture grows into the header of the next page while the rest cross-fades.

## When to use

For moving between a list and a detail page on the web, or any two states where one element clearly carries over.

## When not to use

Not for frequent small updates, where it only adds delay. Do not rely on it for meaning, because browsers without the API show no motion.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MOVE_MS` | 350 | Time for the picture and frame to move and resize |
| `FADE_MS` | 250 | Time for the cross-fade between old and new |
| `PRESS_MS` | 140 | Time for a pressed picture to shrink |
| `PRESS_SCALE` | 0.97 | Size of a picture while pressed |

## Reduced motion

The pages swap at once. No transition is started and the press shrink is removed.
