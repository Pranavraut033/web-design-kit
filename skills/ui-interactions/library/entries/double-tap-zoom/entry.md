---
id: double-tap-zoom
name: Double-tap to zoom
also_called: smart zoom
tier: official
sources: https://support.apple.com/guide/iphone/learn-basic-gestures-iph75e97af9b/ios
component: image, page
behaviour: double tap
motion: scale
driver: state-transition
platform: any
status: draft
---

## What it does

A double tap zooms in at that point. Another double tap zooms back out. When zoomed, dragging pans.

## When to use

For photos, maps and pages where one fixed closer view is useful and quicker than a pinch.

## When not to use

On buttons or anything where a single tap acts, because the app must wait to see if a second tap follows.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ZOOM_SCALE` | 3 | Zoom level after a double tap |
| `ZOOM_MS` | 300 | Length of the zoom |
| `DOUBLE_TAP_MS` | 300 | Longest gap between the two taps |
| `TAP_MAX_MS` | 250 | Longest press that counts as a tap |
| `TAP_SLOP_PX` | 10 | Movement allowed within a tap |
| `DOUBLE_TAP_SLOP_PX` | 30 | Distance allowed between the two taps |
| `KEY_PAN_PX` | 40 | Pan step for arrow keys |

## Reduced motion

The zoom level changes at once, with no scaling animation.
