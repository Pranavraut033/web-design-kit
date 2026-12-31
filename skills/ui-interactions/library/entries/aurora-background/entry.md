---
id: aurora-background
name: Aurora background
also_called: moving gradient
tier: award
sources: unverified
component: background
behaviour: none
motion: drift
driver: self-playing
platform: web
status: draft
---

## What it does

Large blurred patches of colour drift slowly behind the content, like northern lights.

## When to use

Behind a hero, a sign-in screen or a paywall where there is little text and some warmth helps.

## When not to use

Behind long reading, tables or forms. Check text contrast at every point of the drift, not just the first frame. Heavy blur costs battery.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DRIFT_MS` | 9000 | Time for the quickest patch to cross its path |
| `TRAVEL_PX` | 90 | How far a patch moves |
| `SCALE_MAX` | 1.35 | Largest a patch grows |
| `BLUR_PX` | 36 | Softness of the patches |

## Reduced motion

The colours stay where they are as a still gradient. The pause button is hidden.
