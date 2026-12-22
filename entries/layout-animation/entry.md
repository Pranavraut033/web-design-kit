---
id: layout-animation
name: Layout animation
also_called: FLIP, GSAP Flip, reposition
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/motion/xaml-animation, https://aerotwist.com/blog/flip-your-animations/, https://gsap.com/docs/v3/Plugins/Flip/, https://motion.dev/docs/react-layout-animations
component: list, grid
behaviour: tap
motion: glide
driver: state-transition
platform: any
status: draft
---

## What it does

When the layout changes, each item glides from its old place to its new one instead of jumping. A second change mid-glide starts from where the items are.

## When to use

Sorting, filtering, shuffling or switching columns, when people need to follow where each item went.

## When not to use

Very large grids, or changes where the old and new content are unrelated. Many items crossing each other is hard to follow.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `GLIDE_MS` | 400 | Time for every item to reach its new place |
| `FADE_MS` | 150 | Fade used under reduced motion |
| `EASE` | `cubic-bezier(0.2, 0, 0, 1)` | Easing of the glide |

## Reduced motion

Items take their new places at once and fade in over 150 ms.
