---
id: progressive-blur
name: Progressive blur at scroll edges
also_called: scroll edge effect
tier: official
sources: https://developer.apple.com/documentation/swiftui/scrolledgeeffectstyle, https://developer.apple.com/videos/play/wwdc2025/356/
popularised: Apple=https://spline.design/blog/introducing-progressive-blur-gradients
component: toolbar edge
behaviour: scroll
motion: blur
driver: scrubbed
platform: any
status: draft
---

## What it does

Content scrolling under a title or floating control blurs more strongly the closer it gets to the edge. The effect fades away when there is nothing beyond that edge.

## When to use

Where bars float over content and text must stay readable without a solid bar.

## When not to use

Not with a solid bar, not over plain backgrounds, and not where backdrop blur would be too slow on the target device.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LAYER_COUNT` | 5 | Blur layers per edge |
| `MAX_BLUR_PX` | 12 | Blur at the very edge |
| `TOP_EDGE_PX` | 80 | Height of the top effect |
| `BOTTOM_EDGE_PX` | 88 | Height of the bottom effect |
| `TINT_PERCENT` | 75 | Background tint at the edge |
| `FADE_SCROLL_PX` | 40 | Scroll distance over which the effect fades in |

## Reduced motion

Nothing moves on its own. The effect switches on and off at the ends instead of fading with the scroll.
