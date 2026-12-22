---
id: keyboard-key-press
name: On-screen keycap press
also_called: keyboard shortcut keys that press down
tier: standard
sources: unverified
component: keycap
behaviour: key press
motion: sink
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

Drawn keycaps sink while the matching real keys are held. When all the keys of the shortcut are down together, a success message shows.

## When to use

To teach a keyboard shortcut in onboarding, help or a product tour.

## When not to use

As a replacement for a button. Not on touch-only devices, which have no shortcuts to learn.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `KEY_TRAVEL_PX` | 6 | Height of a keycap; it sinks 1 px less, so a thin edge stays visible |
| `PRESS_MS` | 50 | Time to go down |
| `RELEASE_MS` | 120 | Time to come back up |
| `LATCH_MS` | 2500 | How long a tapped keycap stays down |
| `SUCCESS_MS` | 1600 | How long the success state shows |

## Reduced motion

Keys do not move. The pressed key still changes colour.
