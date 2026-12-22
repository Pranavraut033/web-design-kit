---
id: smooth-scroll
name: Smooth wheel scroll
also_called: Lenis smooth scroll, lerp scroll
tier: award
sources: https://github.com/darkroomengineering/lenis
component: page
behaviour: scroll
motion: ease
driver: gesture-tracked
platform: web, desktop
status: draft
---

## What it does

Each wheel step moves a target, and the page glides towards it. Steps in quick succession add up into one motion.

## When to use

On marketing and story pages where large wheel jumps would break scroll-linked effects.

## When not to use

On apps, documents and forms. It adds delay between the hand and the page, and replaces behaviour people already set in their system.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `EASE_PER_S` | 7 | Share of the remaining distance closed per unit of time |
| `NOTCH_PX` | 160 | Distance of the Wheel step button |
| `WHEEL_GAIN` | 1 | Multiplier on wheel distance |
| `FLING_PROJECT_S` | 0.14 | How far a drag release glides on. Close to 1 / `EASE_PER_S`, so the glide starts at the finger's speed |
| `STOP_DISTANCE_PX` | 0.5 | Distance at which the glide ends |
| `MAX_STEP_S` | 0.004 | Longest physics slice, in seconds |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `MAX_FLING_PX_PER_S` | 4000 | Cap on the release speed |
| `KEY_STEP_PX` | 56 | Distance for one arrow key press |
| `PAGE_RATIO` | 0.9 | Page Up, Page Down and Space distance, as a share of the view |

## Reduced motion

No glide. The page moves to the target at once.
