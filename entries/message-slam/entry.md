---
id: message-slam
name: Message bubble effects
also_called: Slam, Loud, Gentle
tier: official
sources: https://support.apple.com/guide/iphone/format-text-and-animate-messages-iphe5c5af4d4/ios
originated: Apple=https://www.macstories.net/stories/ios-10-the-macstories-review/11
component: message bubble
behaviour: tap
motion: scale, shake
driver: state-transition
platform: ios
status: draft
---

## What it does

A sent message arrives with a chosen effect. Slam drops it hard and jolts the messages around it. Loud swells and shakes it. Gentle shows a slightly large bubble with small text, holds a moment, then both settle to normal size.

## When to use

In chat, when the sender wants to add tone to one message. The effect should be a choice each time, never the default.

## When not to use

Not for work or system messages. Not to carry meaning on its own, because people with reduced motion will not see it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SLAM_MS` | 280 | Time for the slam drop and settle |
| `SLAM_FROM_SCALE` | 3.2 | Size the slam starts from |
| `JOLT_MS` | 360 | Time the other bubbles shake |
| `JOLT_PX` | 9 | How far the nearest bubble jumps |
| `LOUD_MS` | 1300 | Length of the loud effect |
| `LOUD_SCALE` | 1.7 | Peak size of the loud bubble |
| `LOUD_SHAKE_DEG` | 5 | Shake angle of the loud bubble |
| `GENTLE_MS` | 1800 | Length of the gentle effect |
| `GENTLE_BUBBLE_SCALE` | 1.15 | Size the gentle bubble starts at |
| `GENTLE_TEXT_SCALE` | 0.5 | Size its text starts at, relative to the bubble |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

No effect plays. The message fades in.
