---
id: card-flip
name: Card flip
also_called: flip horizontal, 3D flip
tier: official
sources: https://developer.android.com/develop/ui/views/animations/reveal-or-hide-view, https://developer.apple.com/documentation/uikit/uiviewcontroller/transition
component: card, screen
behaviour: tap
motion: 3D rotate
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping a card turns it over around its vertical axis and shows the back. Tapping again turns it back.

## When to use

When one object has two sides that belong together: a flashcard, a payment card, a photo and its details.

## When not to use

For content that people need to compare side by side, or for moving to an unrelated screen.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `FLIP_MS` | 500 | Length of the turn |
| `PERSPECTIVE_PX` | 1000 | Viewing distance; smaller looks more dramatic |
| `FADE_MS` | 150 | Crossfade used with reduced motion |
| `PRESS_SCALE` | 0.98 | Shrink while pressed |
| `PRESS_MS` | 140 | Time to shrink and return |

## Reduced motion

No rotation. The front fades into the back.
