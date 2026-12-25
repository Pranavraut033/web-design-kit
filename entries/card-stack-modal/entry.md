---
id: card-stack-modal
name: Card-stack modal
also_called: card-style sheet
tier: official
sources: https://developer.apple.com/videos/play/wwdc2019/224/
component: sheet
behaviour: tap
motion: slide, scale
driver: state-transition
platform: ios
status: draft
---

## What it does

A sheet slides up as a rounded card. The screen behind it shrinks, moves down a little, rounds its corners and dims, so it reads as a card underneath. Dragging the card down brings the screen behind back in step. Letting go past about a third of its height, or with a quick downward flick, closes it. Otherwise it springs back.

## When to use

For a short separate task that returns to the same place: a new event, a compose window, a settings form.

## When not to use

For moving deeper into content, which should be a normal page. Not for a one-line question, where a dialog is enough.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 300 | Spring pull on the sheet |
| `DAMPING` | 32 | Spring friction |
| `STEP_S` | 0.004 | Longest spring sub-step, seconds |
| `MAX_FRAME_S` | 0.25 | Most time one frame may advance, seconds |
| `SHEET_TOP_PX` | 40 | Gap left above the open sheet |
| `BACK_SCALE` | 0.9 | Size of the screen behind |
| `BACK_SHIFT_PX` | 18 | Downward shift of the screen behind |
| `BACK_RADIUS_PX` | 14 | Corner radius of the screen behind |
| `DIM_OPACITY` | 0.25 | Shade over the screen behind |
| `FADE_MS` | 150 | Fade time with reduced motion |
| `CLOSE_RATIO` | 0.33 | Share of the card's height it must be dragged to close |
| `FLICK_PX_PER_S` | 600 | Downward speed that closes it at any distance; also the most upward speed kept on release |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `PULL_UP_PX` | 24 | Farthest the card can be pulled up |
| `PULL_RESISTANCE` | 0.55 | How easily it gives when pulled up |

## Reduced motion

No slide. The sheet and the layered screen behind appear at once, with a short fade. The card still follows the finger; let go, it returns at once or fades out where it is.
