---
id: double-tap-like
name: Double-tap to like
also_called: heart burst
tier: standard
sources: unverified
originated: Instagram=https://thenextweb.com/news/instagram-updates-to-add-double-tap-likes-and-improved-comments
component: image
behaviour: tap
motion: scale, fade
driver: state-transition
platform: any
status: draft
---

## What it does

Two quick taps on a picture drop a heart where the finger is. The heart springs up, then grows a little, rises and fades. The post becomes liked.

## When to use

On a feed of photos or videos where liking is frequent and harmless. Keep a visible like button as well.

## When not to use

Not where a single tap must respond at once on the same surface, because the app has to wait to see if a second tap comes. Not for anything with a real cost.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DOUBLE_TAP_MS` | 300 | Longest gap between the two taps |
| `DOUBLE_TAP_SLOP_PX` | 30 | Furthest the second tap may be from the first |
| `TAP_MOVE_PX` | 10 | Finger travel that stops it being a tap |
| `HEART_MS` | 1000 | Total life of the heart |
| `FADE_OUT_MS` | 300 | Fade at the end |
| `STIFFNESS` | 400 | Pop spring stiffness |
| `DAMPING` | 18 | Pop spring damping |
| `START_SCALE` | 0.2 | Size the heart starts from |
| `EXIT_GROW` | 0.4 | Extra size while fading |
| `EXIT_RISE_PX` | 30 | Upward drift while fading |
| `MAX_TILT_DEG` | 15 | Random tilt |
| `REDUCED_FADE_MS` | 150 | Fade with reduced motion |
| `BASE_COUNT` | 128 | Like count before yours |

## Reduced motion

The heart does not scale, tilt or move. It fades in at the tap point and fades out.
