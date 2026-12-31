---
id: live-status-capsule
name: Expanding status capsule
also_called: Dynamic Island morph
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/live-activities
originated: Apple=https://www.apple.com/newsroom/2022/09/apple-debuts-iphone-14-pro-and-iphone-14-pro-max/
component: status area
behaviour: hold, none
motion: morph
driver: state-transition
platform: ios
status: draft
---

## What it does

A small dark capsule at the top of the screen widens when something live starts. Press and hold grows it into a panel with details and buttons. It shrinks back when closed or when the activity ends.

## When to use

For one ongoing activity the person wants to glance at while doing other things: a timer, a ride, a delivery, a call.

## When not to use

For one-off messages or promotions. Not for content that rarely changes. Do not put anything there that is only reachable by holding.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 380 | Spring pull on width and height |
| `DAMPING` | 28 | Spring friction, low enough for a small overshoot |
| `STEP_S` | 0.004 | Longest spring sub-step, seconds |
| `MAX_FRAME_S` | 0.25 | Most time one frame may advance, seconds |
| `HOLD_MS` | 350 | Hold time before it expands |
| `HOLD_SWELL_SCALE` | 1.06 | Growth while held |
| `AUTO_START_MS` | 900 | Delay before the demo starts a timer by itself |
| `TIMER_S` | 180 | Length of the demo timer, seconds |
| `IDLE_W_PX` | 72 | Width with nothing live |
| `COMPACT_W_PX` | 156 | Width with live content |
| `SMALL_H_PX` | 28 | Height when closed |
| `BIG_W_PX` | 212 | Width when expanded |
| `BIG_H_PX` | 118 | Height when expanded |
| `BIG_RADIUS_PX` | 34 | Largest corner radius |

## Reduced motion

The capsule changes size at once. Its content fades. The countdown keeps running.
