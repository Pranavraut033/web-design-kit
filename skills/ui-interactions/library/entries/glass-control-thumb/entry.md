---
id: glass-control-thumb
name: Glass thumb while dragging
also_called: Liquid Glass controls, liquid switch
tier: official
sources: https://developer.apple.com/videos/play/wwdc2025/323/
originated: Apple=https://developer.apple.com/videos/play/wwdc2025/323/
component: toggle, slider, segmented control
behaviour: drag
motion: material change
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

At rest the thumb of a slider or switch is solid. While it is pressed, dragged or travelling, it grows and turns into clear glass that shows the track through it. It turns solid again when it stops.

## When to use

On platforms that already use this material, so that the value under the finger stays visible while adjusting.

## When not to use

Where the rest of the app has flat controls, or over busy content where a clear thumb gets lost. Do not rebuild it if the system control already does it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LIFT_SCALE` | 1.35 | Thumb size while glass |
| `LENS_ZOOM` | 1.5 | Magnification of the slider track seen through the thumb |
| `SWITCH_LENS_ZOOM` | 1.15 | Magnification on the switch |
| `FADE_MS` | 150 | Material fade under reduced motion |
| `STIFFNESS` | 400 | Spring that moves the thumb to rest |
| `DAMPING` | 30 | Damping of that spring |
| `GLASS_STIFFNESS` | 500 | Spring between solid and glass |
| `GLASS_DAMPING` | 32 | Damping of that spring |
| `STRETCH_PER_PX_S` | 0.00012 | Stretch added per px per second of speed |
| `MAX_STRETCH` | 0.18 | Largest stretch |
| `STRETCH_FOLLOW_PER_S` | 25 | How quickly the stretch follows a change of speed |
| `STILL_MS` | 60 | Time without movement after which a held thumb counts as still |
| `TAP_SLOP_PX` | 4 | Movement still counted as a tap |
| `SETTLE_PX` | 2 | Distance from rest where the thumb starts turning solid |
| `STEP_PERCENT` | 5 | Slider step per arrow key |

## Reduced motion

The thumb moves to rest at once, without growing, stretching or magnifying. The change between solid and glass is a short fade.
