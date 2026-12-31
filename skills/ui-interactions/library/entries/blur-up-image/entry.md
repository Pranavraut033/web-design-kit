---
id: blur-up-image
name: Blur-up image
also_called: low-quality placeholder
tier: standard
sources: unverified
popularised: Facebook=https://www.mux.com/blog/blurry-image-placeholders-on-the-web
component: image
behaviour: none
motion: blur, fade
driver: state-transition
platform: web
status: draft
---

## What it does

A tiny blurred version of a picture fills its space at once. When the full picture has loaded it fades in on top, so the image seems to come into focus.

## When to use

For large photos on slow connections, such as article headers and feeds. It holds the layout still and hints at what is coming.

## When not to use

For small icons, line art or screenshots with text, where a blur looks like a fault. Not when the image loads almost at once.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LOAD_MS` | 1800 | Simulated time until the full image arrives |
| `FADE_MS` | 500 | Time for the sharp image to fade in |
| `BLUR_PX` | 18 | Blur on the placeholder |
| `LOW_SCALE` | 1.15 | Enlarges the placeholder to hide its soft edge |

## Reduced motion

The sharp image fades in within 150 ms. The button does not shrink.
