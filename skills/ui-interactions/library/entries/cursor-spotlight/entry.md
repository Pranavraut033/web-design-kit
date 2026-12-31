---
id: cursor-spotlight
name: Cursor spotlight
also_called: spotlight reveal, reveal highlight, magic card, glow follows cursor
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/composition/input-driven-animations
originated: Microsoft=https://www.thurrott.com/?p=116091
component: card, grid
behaviour: hover
motion: glow, follow
driver: gesture-tracked
platform: web, desktop
status: draft
---

## What it does

A soft light follows the pointer across a group of tiles. It lights the surface under the pointer and the nearby borders, including those of neighbouring tiles.

## When to use

On dark or quiet dashboards, launch grids and pricing cards, to show which things are clickable and how they sit together.

## When not to use

Not as the only hover or focus signal, and not on touch-first screens. Skip it where the page already has strong colour or motion.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BORDER_RADIUS_PX` | 110 | Reach of the light on borders |
| `FILL_RADIUS_PX` | 140 | Reach of the light on surfaces |
| `FADE_MS` | 150 | Fade when the pointer arrives or leaves |

## Reduced motion

The light does not travel. The tile under the pointer gets an even highlight and border, with a 150 ms fade.
