---
id: selection-shape-morph
name: Shape change on selection
also_called: shape morph buttons, shape morphing toggle buttons and chips
tier: official
sources: https://developer.android.com/jetpack/androidx/releases/compose-material3
originated: Material Design=https://android-developers.googleblog.com/2025/08/introducing-material-3-expressive-for-wear-os.html?hl=en
component: button, chip
behaviour: tap
motion: shape morph
driver: state-transition
platform: android
status: draft
---

## What it does

A toggle button or chip changes its corner shape when selected, along with its colour. In the demo round buttons become squarer, and square chips become round. Pressing squeezes the corners further.

## When to use

For toggle buttons and filter chips where selected and not selected should be easy to tell apart.

## When not to use

Not as the only sign of selection; keep a colour change or a tick. Not on buttons that do not stay selected.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BUTTON_REST_PX` | 36 | Button radius when off (a circle) |
| `BUTTON_ON_PX` | 16 | Button radius when selected |
| `BUTTON_PRESS_PX` | 8 | Button radius while pressed |
| `CHIP_REST_PX` | 8 | Chip radius when off |
| `CHIP_ON_PX` | 22 | Chip radius when selected (a pill) |
| `CHIP_PRESS_PX` | 4 | Chip radius while pressed |
| `STIFFNESS` | 500 | Spring on the radius |
| `DAMPING` | 24 | Damping of that spring |
| `COLOUR_MS` | 150 | Colour change time |

## Reduced motion

The shape and colour change at once, with no spring or fade.
