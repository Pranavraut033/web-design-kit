---
id: slide-to-confirm
name: Slide to confirm
also_called: slide to power off, slide to unlock
tier: official
sources: https://support.apple.com/guide/iphone/learn-gestures-to-navigate-iphone-iphfdf164cac/ios
popularised: Apple=https://www.cultofmac.com/490394/iphone-slide-to-unlock-bas-ording/
component: slider
behaviour: drag
motion: slide
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Dragging the thumb to the far end confirms a serious action. Letting go early sends the thumb back and nothing happens.

## When to use

For actions that must not happen by accident, above all on a screen that may be touched in a pocket: power off, emergency call, unlock, pay.

## When not to use

For frequent or easily undone actions. Where the drag is hard for some people, offer another way.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `CONFIRM_FRACTION` | 0.95 | Share of the track that counts as the end |
| `LABEL_FADE_FRACTION` | 0.5 | Travel at which the label is gone |
| `KEY_STEP_FRACTION` | 0.1 | Arrow key step |
| `DONE_MS` | 1600 | How long the confirmed state shows |
| `INSET_PX` | 4 | Gap between thumb and track; matches the CSS |
| `STIFFNESS` | 400 | Spring pull toward rest |
| `DAMPING` | 34 | Spring braking |
| `SUBSTEP_MS` | 4 | Largest spring time step |
| `MAX_FRAME_MS` | 64 | Most time one frame may advance the spring |

## Reduced motion

The thumb returns at once. It still follows the finger.
