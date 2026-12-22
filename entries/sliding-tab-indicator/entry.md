---
id: sliding-tab-indicator
name: Sliding tab indicator
also_called: elastic tab indicator, animated tab indicator, animated tab underline
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Tabs.md
component: tabs
behaviour: tap
motion: slide
driver: state-transition
platform: android
status: draft
---

## What it does

The line under the selected tab slides to the tab you tap, changing width on the way to fit the new label. Both ends move together on one curve over 250 ms, so there is no elastic stretch.
Uses Material Web (vendor/material-web.js).

## When to use

For a row of tabs that switch between sibling views. The slide shows which direction you moved.

## When not to use

Not for steps that must be done in order. Not for more tabs than fit; use a scrolling row or another pattern.

## Numbers

The timing (250 ms, emphasized easing) is fixed inside the library. These theme tokens are the tunable ones.

| Token | Value | Controls |
|---|---|---|
| `--md-sys-color-primary` | `var(--accent)` | Indicator and selected label |
| `--md-sys-color-surface` | `var(--surface)` | Tab background |
| `--md-sys-color-on-surface` | `var(--text)` | Hover state and label |
| `--md-sys-color-on-surface-variant` | `var(--muted)` | Unselected label |
| `--md-divider-color` | `var(--line)` | Line under the row |
| `--md-focus-ring-color` | `var(--accent)` | Keyboard focus ring |
| `--md-ref-typeface-plain` | system font stack | Label font |

## Reduced motion

The indicator does not travel; it appears under the new tab at once. The library's own version is a 250 ms fade, which the demo skips.
