---
id: floating-label
name: Floating label input
also_called: floating label
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/TextField.md
originated: Matt D. Smith=https://bradfrost.com/blog/post/float-label-pattern/
component: text field
behaviour: focus
motion: slide, scale
driver: state-transition
platform: android, web
status: draft
---

## What it does

The label sits inside an empty field. When the field gets focus, the label shrinks and moves up, and the placeholder appears. It stays up while the field has a value and drops back only if the field is left empty. The filled field has a line underneath; the outlined field has a border with a notch for the label.
Uses Material Web (vendor/material-web.js).

## When to use

For forms where space is tight and the label must stay visible after typing.

## When not to use

Where a plain label above the field fits. It is easier to read and leaves room for an example in the field. Avoid it for very long labels.

## Numbers

The label timing (150 ms, standard easing), its distance and its size come from the library. These theme tokens are the tunable ones.

| Token | Value | Controls |
|---|---|---|
| `--md-sys-color-primary` | `var(--accent)` | Focused label, line and border |
| `--md-sys-color-on-surface` | `var(--text)` | Typed text and hover line |
| `--md-sys-color-on-surface-variant` | `var(--muted)` | Resting label, placeholder and resting line |
| `--md-outlined-text-field-outline-color` | `var(--muted)` | Outlined field border |
| `--md-sys-color-surface-container-highest` | `var(--track)` | Filled field background |
| `--md-ref-typeface-plain` | system font stack | Field font |

## Reduced motion

The library still animates the label, so the demo finishes that animation at once and the label jumps to its new place.
