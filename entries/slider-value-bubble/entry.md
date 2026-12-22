---
id: slider-value-bubble
name: Slider value bubble
also_called: slider value label, live value feedback
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Slider.md, https://developer.apple.com/design/human-interface-guidelines/sliders
component: slider
behaviour: drag
motion: follow, snap
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A small label appears above the thumb while the slider is hovered, held or focused, and shows the current value. It stays until focus leaves. On a stepped slider the thumb jumps from stop to stop, and tick marks show the stops.

Uses Material Web (vendor/material-web.js).

## When to use

When the exact value matters and the thumb would hide it under a finger.

## When not to use

Not when the effect is already visible on screen, such as brightness in a full preview. Not if a value is always shown beside the slider.

## Numbers

The library fixes the label motion: it scales in and out in 100 ms, and hides as soon as focus or hover ends. The tunable numbers are these attributes and tokens, the tokens left at their defaults.

| Attribute or token | Value | Controls |
|---|---|---|
| `step` | 1, or 25 with `ticks` | Distance between stops |
| `--md-slider-label-container-height` | 28px | Size of the label |
| `--md-slider-handle-width` / `-height` | 20px | Thumb size |
| `--md-slider-active-track-height`, `--md-slider-inactive-track-height` | 4px | Track thickness |
| `--md-sys-color-primary`, `--md-sys-color-on-primary` | `--accent`, `--on-accent` | Thumb, track and label |
| `--md-sys-color-surface-container-highest` | `--track` | Unfilled track |
| `REDUCED_FADE_MS` | 100 | Ripple fade under reduced motion |
| `--md-sys-color-secondary` | `--accent` | Focus ring, otherwise the library's purple-grey |

## Reduced motion

The label appears and disappears at once. The library's own rule for this is ignored by browsers, so the demo adds it. The ripple around the thumb becomes a flat fade.
