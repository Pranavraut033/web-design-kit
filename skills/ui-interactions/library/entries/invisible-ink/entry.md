---
id: invisible-ink
name: Hidden message reveal
also_called: Invisible Ink
tier: official
sources: https://support.apple.com/guide/iphone/format-text-and-animate-messages-iphe5c5af4d4/ios
popularised: Apple=https://www.bustle.com/life/invisible-ink-imessage-gossip-popularity
component: message bubble
behaviour: swipe
motion: particles, blur
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

A message arrives covered in moving specks and blurred. Swiping a finger over it clears the spot under the finger. The cleared parts blur again a moment later.

## When to use

For a surprise or a spoiler in chat, where the reader should choose when to see it.

## When not to use

Not for private data such as passwords. It only hides the text from a glance, and it is no protection once received. Not for important information.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BRUSH_PX` | 34 | Radius cleared around the finger |
| `POINT_STEP_PX` | 10 | Spacing of the cleared spots along a swipe |
| `REHIDE_MS` | 2500 | How long a spot stays clear, including the fade back |
| `REFADE_MS` | 700 | Time a spot takes to blur again |
| `BLUR_PX` | 7 | Blur on the hidden text |
| `DOT_COUNT` | 420 | Number of specks |
| `DOT_SPEED_PX_PER_S` | 14 | Drift speed of the specks |
| `DOT_SIZE_PX` | 1.6 | Size of one speck |
| `MAX_POINTS` | 80 | Most cleared spots kept at once |

## Reduced motion

The specks stay still. Swiping still clears the text, and it still blurs again after the same time.
