---
id: switch-thumb-drag
name: Switch with draggable thumb
also_called: switch thumb drag and press animation
tier: official
sources: https://developer.android.com/jetpack/androidx/releases/compose-material3
component: toggle
behaviour: drag, tap
motion: slide
driver: gesture-tracked
platform: android, web
status: draft
---

## What it does

A Material switch whose thumb can be tapped across or dragged. The thumb grows while pressed, follows the finger 1:1 and settles on the nearer side, or in the direction of a flick, with the library's slight overshoot. Colours change on release, not during the drag. Material Web's switch only supports tapping and keys: the drag is added by the demo.

Uses Material Web (vendor/material-web.js).

## When to use

For one setting that takes effect at once, such as Wi-Fi or dark mode.

## When not to use

Not for a choice that only applies after Save; use a checkbox. Not for picking between two named options.

## Numbers

| Constant or token | Value | Controls |
|---|---|---|
| `TAP_SLOP_PX` | 4 | Movement still counted as a tap |
| `FLICK_PX_PER_MS` | 0.4 | Speed that decides the side regardless of position |
| `STALE_MS` | 80 | A finger still for this long before release has no flick |
| `--md-switch-track-width`, `--md-switch-track-height` | 52px, 32px (default) | Track size |
| `--md-switch-handle-width` / `-height` | 16px (default) | Thumb when off |
| `--md-switch-selected-handle-width` / `-height` | 24px (default) | Thumb when on |
| `--md-switch-pressed-handle-width` / `-height` | 28px (default) | Thumb while pressed |
| `--md-switch-handle-color`, `--md-switch-*-track-outline-color` | `--muted` | Off thumb and outline, which the shared mapping makes too faint |
| `--md-switch-selected-{hover,focus,pressed}-handle-color` | `--on-accent` | Keeps the on thumb from turning the library's purple |
| `REDUCED_FADE_MS` | 100 | Ripple fade under reduced motion |
| `--md-sys-color-secondary` | `--accent` | Focus ring, otherwise the library's purple-grey |

## Reduced motion

The thumb jumps to its new side and size, and the ripple becomes a flat fade. Dragging still follows the finger. The library does not do this itself; the demo adds it.
