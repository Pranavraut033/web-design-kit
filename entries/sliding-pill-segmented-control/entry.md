---
id: sliding-pill-segmented-control
name: Sliding pill segmented control
also_called: segmented control, animated tab indicator, sliding selection
tier: standard
sources: unverified
component: tabs
behaviour: tap, drag
motion: slide
driver: gesture-tracked
platform: ios, web
status: draft
---

## What it does

A row of options with a pill behind the selected one. Picking another makes the pill slide there and change width to fit. The pill can also be dragged and snaps to the nearest option.

## When to use

For switching between two to five closely related views or ranges, such as day, week and month, where all choices should stay visible.

## When not to use

For more than about five options or long labels; use a scrolling tab bar or a menu. Not for actions, or for turning one setting on and off.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 400 | Spring stiffness of the pill's position and width |
| `DAMPING` | 30 | Spring damping of the pill's position and width |
| `PRESS_SCALE` | 0.96 | Pill size while pressed |
| `PRESS_MS` | 140 | Time to scale down and back |
| `DRAG_SLOP_PX` | 4 | A press that moves less than this is a tap |

## Reduced motion

The pill jumps to the chosen option and does not scale. While dragged it still follows the finger.
