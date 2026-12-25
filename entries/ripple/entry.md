---
id: ripple
name: Ripple
also_called: ink ripple, touch ripple, state layer
tier: official
sources: https://developer.android.com/reference/android/graphics/drawable/RippleDrawable, https://raw.githubusercontent.com/material-components/material-web/main/docs/components/ripple.md
popularised: Material Design=https://blog.logrocket.com/designing-ripple-effect-ui-feedback/
component: button
behaviour: tap
motion: ripple
driver: state-transition
platform: android, web
status: draft
---

## What it does

A soft-edged circle grows from the point you press toward the middle until it covers the whole surface. It stays while you hold and fades when you let go. A mouse also gets a faint hover tint. With Space or Enter the ripple starts from the centre and plays once; it is not held. On touch it waits briefly, so that scrolling does not set it off.

Uses Material Web (vendor/material-web.js).

## When to use

On anything tappable in a Material style interface: buttons, list rows, cards, chips. It shows that the press landed and where.

## When not to use

In interfaces that follow another platform's conventions, where a highlight or scale is expected. Not on very large surfaces, where the growing circle is distracting, and not as the only sign that something is tappable.

## Numbers

The library fixes the timing: grow 450 ms, shortest press 225 ms, touch delay 150 ms, fade out 375 ms. The tunable numbers are these tokens, left at their defaults in the demo.

| Token | Value | Controls |
|---|---|---|
| `--md-ripple-pressed-opacity` (inside the button and list item: `--md-filled-button-pressed-state-layer-opacity`, `--md-list-item-pressed-state-layer-opacity`) | 0.12 | Strength of the circle |
| `--md-ripple-hover-opacity` (likewise `...-hover-state-layer-opacity`) | 0.08 | Strength of the hover tint |
| `--md-sys-color-primary`, `--md-sys-color-on-primary` | `--accent`, `--on-accent` | Button fill and its ripple |
| `--md-sys-color-on-surface` | `--text` | List item ripple |
| `REDUCED_FADE_MS` | 100 | Ripple fade under reduced motion |
| `--md-sys-color-secondary` | `--accent` | Focus ring, otherwise the library's purple-grey |

## Reduced motion

Nothing grows. A flat highlight covers the whole surface, fading in and out in 100 ms. The library does not do this itself; the demo adds it.
