---
id: predictive-back-full-screen
name: Predictive back, full screen
also_called: back preview, edge-swipe back (Android)
tier: official
sources: https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back
component: screen
behaviour: swipe
motion: scale, fade
driver: gesture-tracked
platform: android
status: draft
---

## What it does

A back swipe from a side edge shrinks the current screen and shows where back will go. Releasing early puts the screen back. Releasing far enough, or flicking, fades it out and lands on the previous screen.

## When to use

On Android screens where back leaves the screen, so people can see the destination before they commit.

## When not to use

When back does not leave the screen, such as closing a keyboard or stepping through a form in place. Do not replace the system gesture with your own.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MIN_SCALE` | 0.88 | Screen size at full back progress |
| `SHIFT_PX` | 10 | Sideways shift at full progress |
| `FOLLOW_Y_RATIO` | 0.08 | How much the screen follows the finger up and down |
| `CORNER_PX` | 28 | Corner radius of the shrunken screen |
| `TRAVEL_PX` | 180 | Finger travel for full progress |
| `COMMIT_RATIO` | 0.3 | Share of that travel that goes back on release |
| `FLICK_PX_PER_MS` | 0.5 | Release speed that counts as a flick |
| `VELOCITY_WINDOW_MS` | 80 | Time span used to measure release speed |
| `STIFFNESS` | 400 | Cancel spring stiffness |
| `DAMPING` | 36 | Cancel spring damping |
| `COMMIT_MS` | 250 | Exit after a committed back |
| `EXIT_SCALE_STEP` | 0.04 | Extra shrink during the exit |
| `EXIT_SHIFT_PX` | 30 | Extra sideways shift during the exit |
| `CORNER_RAMP` | 4 | How early the corners reach full radius |
| `MIN_COMMIT_RATIO` | 0.05 | Smallest travel at which a flick can go back |
| `OPEN_MS` | 300 | Opening a message |
| `OPEN_SHIFT_PX` | 48 | How far the opened screen slides in |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

The screen does not shrink or move. The edge arrow still shows the gesture and turns coloured when release will go back. Leaving and opening are short fades.
