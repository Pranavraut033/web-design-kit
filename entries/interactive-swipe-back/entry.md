---
id: interactive-swipe-back
name: Interactive swipe back
also_called: interactive pop, edge-swipe back (iOS), swipe back from anywhere
tier: official
sources: https://developer.apple.com/documentation/uikit/uinavigationcontroller/interactivepopgesturerecognizer, https://developer.apple.com/documentation/uikit/uinavigationcontroller/interactivecontentpopgesturerecognizer
component: screen
behaviour: swipe
motion: slide
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Dragging the top screen sideways moves it with the finger and uncovers the previous screen. The one underneath moves more slowly and brightens. Let go past halfway, or flick, to go back. Otherwise it returns.

## When to use

In a push and pop navigation stack, so people can go back without reaching for the button, and can look before they decide.

## When not to use

On screens where a sideways drag already means something: maps, carousels, sliders, drawing. Not as the only way back; keep a back button.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PARALLAX_RATIO` | 0.3 | How far the screen underneath starts to the left, as a share of width |
| `DIM_MAX` | 0.18 | Darkness of the screen underneath when fully covered |
| `SLOP_PX` | 8 | Movement before the drag starts |
| `COMMIT_RATIO` | 0.5 | Share of the width that goes back on release |
| `FLICK_PX_PER_MS` | 0.4 | Release speed that counts as a flick |
| `VELOCITY_WINDOW_MS` | 80 | Time span used to measure release speed |
| `STIFFNESS` | 380 | Settle spring stiffness |
| `DAMPING` | 39 | Settle spring damping, close to no bounce |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

The top screen still follows the finger, without parallax. Push, pop and release happen at once with a short fade.
