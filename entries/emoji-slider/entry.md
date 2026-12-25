---
id: emoji-slider
name: Emoji slider
also_called: emoji slider sticker, smiley slider
tier: product
sources: https://about.instagram.com/blog/announcements/introducing-the-emoji-slider-sticker, https://www.engadget.com/2018-05-10-instagram-emoji-slider.html, https://influencermarketinghub.com/instagrams-emoji-slider/
originated: Instagram=https://about.instagram.com/blog/announcements/introducing-the-emoji-slider-sticker
component: slider
behaviour: drag
motion: scale, spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A card asks a question and has a bar with an emoji as the thumb. Dragging the emoji fills the bar, tilts the emoji and makes a floating copy above it grow. Letting go locks in the answer. The copy flies away and a marker then shows the average of everyone's answers. One person answers once, so another drag only shakes the emoji. The author of the question picks the emoji.

## When to use

For a light question about how much, not yes or no: how ready are you for the trip, how spicy should dinner be. The average is a small reward for answering.

## When not to use

For a value that must be exact or changed later, such as volume or a budget; use a normal slider. Not for serious surveys, because an accidental release counts.

## Numbers

"Source" means a value from a published copy of the interaction. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `START_PERCENT` | 10 | Where the emoji waits before an answer |
| `OTHERS_COUNT` | 48 | Made-up number of earlier answers |
| `OTHERS_AVERAGE_PERCENT` | 62 | Made-up average of those answers |
| `PRESS_SCALE_PERCENT` | 90 | Size of the emoji while held (source) |
| `COPY_MIN_PX` | 26 | Size of the floating copy at the left end |
| `COPY_MAX_PX` | 64 | Size of the floating copy at the right end |
| `TILT_PER_SPEED_DEG` | 0.08 | Tilt for each percent of the bar moved per second |
| `MAX_TILT_DEG` | 22 | Largest tilt |
| `STIFFNESS` | 300 | Spring stiffness for size, tilt and the way back |
| `DAMPING` | 15 | Spring damping |
| `TAP_SLOP_PX` | 4 | Movement below this is a tap and does not answer |
| `KEY_STEP_PERCENT` | 5 | Step for one arrow key press |
| `FLY_MS` | 450 | Time for the copy to fly away |
| `FLY_PX` | 70 | How far the copy flies |
| `AVERAGE_DELAY_MS` | 450 | Wait between the release and the average |
| `AVERAGE_IN_MS` | 220 | Time for the average to appear |
| `SHAKE_MS` | 300 | Length of the shake when already answered |
| `SHAKE_PX` | 5 | Distance of the shake |

## Reduced motion

The emoji still follows the finger, the bar still fills and the copy still changes size, because they show the answer. There is no spring, tilt, flight or shake. The average fades in within 150 ms.
