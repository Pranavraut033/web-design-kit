---
id: cursor-follower
name: Cursor follower
also_called: custom cursor, smooth cursor, magnetic cursor
tier: award
sources: https://tympanus.net/codrops/2019/01/31/custom-cursor-effects/
component: pointer
behaviour: hover
motion: delayed follow
driver: gesture-tracked
platform: web, desktop
status: draft
---

## What it does

A dot marks the pointer and a drawn ring trails behind it. Over a button the ring stretches to wrap the button and leans towards the pointer.

## When to use

On portfolio and campaign sites where the pointer is part of the look and there are only a few large targets.

## When not to use

Not in tools, forms or anything text heavy. A replaced cursor loses the text, resize and busy shapes people rely on, and the lag makes precise work harder. It does nothing useful on touch screens.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RING_PX` | 36 | Ring size when free |
| `FOLLOW_TAU_MS` | 90 | Lag: time to close about two thirds of the gap |
| `STICK_PAD_PX` | 6 | Space between a button and the ring around it, and the furthest the ring leans |
| `PULL_RATIO` | 0.15 | How far the stuck ring leans towards the pointer |

## Reduced motion

There is no lag or stretching in between. The ring jumps straight to the pointer or around the button.
