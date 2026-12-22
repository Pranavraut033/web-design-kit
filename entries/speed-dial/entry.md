---
id: speed-dial
name: Floating button menu
also_called: FAB menu, FAB morph, speed dial
tier: official
sources: https://developer.android.com/jetpack/androidx/releases/compose-material3
component: floating button
behaviour: tap
motion: expand
driver: state-transition
platform: android
status: draft
---

## What it does

A floating button opens into a short stack of labelled actions. The button changes from a rounded square to a circle and its plus turns into a close cross. The actions appear one after another from the bottom up.
Uses Material Web (vendor/material-web.js). The buttons are `md-fab`; the library has no speed dial, so the opening is built around them.

## When to use

When a screen has one main action that comes in a few kinds, such as new document, photo or voice note.

## When not to use

For a single action, use a plain floating button. For more than about six actions, use a sheet or a menu. Do not hide actions people need all the time.

## Numbers

The motion constants are tuned by eye. The buttons take their size, shadow and ripple from the library.

| Constant or token | Value | Controls |
|---|---|---|
| `STIFFNESS` | 420 | Spring pull |
| `DAMPING` | 30 | Spring friction |
| `STAGGER_MS` | 35 | Delay between one action and the next |
| `RISE_PX` | 18 | How far each action rises |
| `FAB_RADIUS_PX` | 16 | Corner radius when closed |
| `OPEN_RADIUS_PX` | 28 | Corner radius when open, a full circle |
| `--md-fab-container-shape` | 16 to 28 px on the button, 28 px on actions | Corner radius, driven by the two rows above |
| `OPEN_TURN_DEG` | 45 | Turn that makes the plus a cross |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `--md-fab-primary-container-color` | `var(--accent)` | Main button fill |
| `--md-fab-primary-icon-color` | `var(--on-accent)` | Plus and cross |
| `--md-fab-container-color` | `var(--surface)` | Action fill |
| `--md-fab-label-text-color` and its hover, focus and pressed versions | `var(--text)` | Action label, in every state |
| `--md-focus-ring-color` | `var(--accent)` | Keyboard focus ring |
| `--md-fab-icon-color` | `var(--accent)` | Action icon |

## Reduced motion

The actions fade in and out together. Nothing rises, widens or staggers. The button shape and cross change at once.
