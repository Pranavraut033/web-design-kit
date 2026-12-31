---
id: hide-on-scroll-bar
name: Hide-on-scroll bar
also_called: enterAlways, shy header, floating toolbar hide on scroll
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/TopAppBar.md, https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/FloatingToolbar.md, https://learn.microsoft.com/en-us/windows/apps/develop/composition/input-driven-animations
component: toolbar
behaviour: scroll
motion: slide
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A top bar and a floating toolbar slide away as you scroll on. They come back as soon as you scroll back, wherever you are in the list. If you stop halfway, they settle fully in or out.

## When to use

Long feeds and reading views where the content needs the space and the actions are only wanted now and then.

## When not to use

When the actions are used all the time, or the page is short. Not when the bar holds status the user must keep seeing.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BAR_PX` | 56 | Height of the top bar, the distance it travels |
| `FLOAT_TRAVEL_PX` | 72 | Distance the floating toolbar travels to leave the screen |
| `SETTLE_DELAY_MS` | 140 | Quiet time after scrolling before a half-hidden bar settles |
| `STIFFNESS` | 400 | Settle spring stiffness |
| `DAMPING` | 40 | Settle spring damping, no overshoot |
| `SUBSTEP_S` | 0.004 | Longest spring sub-step, seconds |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

The bars do not follow the scroll or spring. They switch at once between shown and hidden by scroll direction.
