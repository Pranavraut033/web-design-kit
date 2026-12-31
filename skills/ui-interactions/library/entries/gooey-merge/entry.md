---
id: gooey-merge
name: Gooey merge
also_called: metaball effect
tier: award
sources: unverified
component: shapes
behaviour: drag, none
motion: merge
driver: self-playing
platform: web
status: draft
---

## What it does

Round shapes drift around. When two come close, a neck stretches between them and they join like drops of liquid. Pulling them apart thins the neck until it snaps.

## When to use

As a playful accent: a hero graphic, a loading moment, a menu whose items split out of one button.

## When not to use

Behind or around text, since the filter softens edges. Avoid large filtered areas on slow phones, where blur filters are costly.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BLUR_PX` | 10 | Blur before thresholding; larger reaches further |
| `ALPHA_GAIN` | 22 | Sharpness of the thresholded edge |
| `ALPHA_CUT` | 10 | Alpha threshold; larger gives thinner shapes |
| `DRIFT_PERIOD_MS` | 7000 | One loop of the slowest drift |
| `STIFFNESS` | 120 | Spring returning the dragged drop |
| `DAMPING` | 12 | Spring damping |
| `KEY_STEP_PX` | 10 | Arrow key move |

## Reduced motion

The shapes do not drift and there is no spring back. The dragged drop still follows the finger and still merges, because the user causes that motion.
