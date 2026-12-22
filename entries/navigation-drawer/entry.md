---
id: navigation-drawer
name: Navigation drawer
also_called: drawer, modal drawer
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/NavigationDrawer.md
component: drawer
behaviour: tap
motion: slide
driver: state-transition
platform: android
status: draft
---

## What it does

A menu button slides a panel of destinations over the page, with a dimmed background. It can also be dragged in from the left edge and dragged away. A standard drawer stays beside the page instead; the demo shows the modal one.

## When to use

For many top-level destinations, or ones that are used now and then. Use the standard form on wide screens.

## When not to use

For three to five main destinations on a phone, use a bottom bar. A hidden drawer makes places harder to find. An edge swipe can clash with the system back gesture.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 400 | Spring pull |
| `DAMPING` | 40 | Spring friction, no bounce |
| `FLICK_PX_PER_S` | 350 | Release speed that decides open or closed on its own |
| `OPEN_AT_RATIO` | 0.5 | How far out a slow release must be to open |
| `SLOP_PX` | 8 | Movement before a press counts as a drag |
| `VELOCITY_WINDOW_MS` | 80 | Time span used to measure release speed |
| `FADE_MS` | 150 | Fade used with reduced motion |

## Reduced motion

The drawer and dimmed background fade in and out. Nothing slides on a tap. A drag still follows the finger.
