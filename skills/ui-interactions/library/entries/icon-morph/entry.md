---
id: icon-morph
name: Icon morph
also_called: Replace and Magic Replace, hamburger to X, play to pause
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
component: icon
behaviour: tap
motion: morph
driver: state-transition
platform: any
status: draft
---

## What it does

One icon changes shape into a related icon in the same spot. The lines and corners move from the first shape to the second. The demo shows menu to close and play to pause.

## When to use

When one button switches between two related actions. The motion shows that it is the same button with a new job.

## When not to use

Not between unrelated icons; swap them or crossfade. Not when the two states must be read at the same time.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MORPH_MS` | 320 | Time for one shape to become the other |
| `FADE_MS` | 150 | Fade used under reduced motion |
| `PRESS_SCALE` | 0.96 | Shrink of the button while pressed |

## Reduced motion

The new icon replaces the old one and fades in. No points move.
