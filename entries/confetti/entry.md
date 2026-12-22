---
id: confetti
name: Confetti
also_called: screen effects: balloons, fireworks, lasers
tier: official
sources: https://support.apple.com/guide/iphone/format-text-and-animate-messages-iphe5c5af4d4/ios
component: screen
behaviour: none
motion: particles
driver: self-playing
platform: any
status: draft
---

## What it does

Small coloured pieces burst over the screen, tumble, drift down and fade out. It marks a happy moment.

## When to use

For rare wins: a first finished task, a goal reached, a birthday message.

## When not to use

For routine actions, errors, or anything the user does many times a day. Never let it block input.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PIECE_COUNT` | 150 | Number of pieces |
| `DURATION_MS` | 3500 | Length of one burst |
| `FADE_OUT_MS` | 700 | Fade at the end of the burst |
| `ORIGIN_Y_RATIO` | 0.3 | Height of the burst point, as a share of the screen |
| `MIN_BURST_PX_PER_S` | 120 | Slowest launch speed |
| `MAX_BURST_PX_PER_S` | 620 | Fastest launch speed |
| `LIFT_PX_PER_S` | 220 | Extra upward launch speed |
| `GRAVITY_PX_PER_S2` | 300 | Downward pull |
| `DRAG_PER_S` | 2.8 | Air resistance |
| `SWAY_PX_PER_S` | 40 | Side to side flutter |
| `SWAY_RAD_PER_S` | 4 | How quickly the flutter swings |
| `MAX_SPIN_RAD_PER_S` | 9 | Fastest spin |
| `MIN_FLIP_RAD_PER_S` | 4 | Slowest tumble |
| `MAX_FLIP_RAD_PER_S` | 12 | Fastest tumble |
| `MIN_PIECE_PX` | 5 | Shortest side of a piece |
| `MAX_PIECE_PX` | 12 | Longest side of a piece |
| `STEP_MS` | 4 | Physics step size |
| `STILL_MS` | 1600 | How long the still confetti shows under reduced motion |

## Reduced motion

Nothing flies or falls. A still scatter of confetti fades in within 150 ms, stays briefly and fades out.
