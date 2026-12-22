---
id: message-reactions
name: Message reactions
also_called: Tapback
tier: official
sources: https://support.apple.com/guide/iphone/react-with-tapbacks-iph018d3c336/ios
component: message bubble
behaviour: double tap, hold
motion: pop
driver: state-transition
platform: any
status: draft
---

## What it does

Holding or double tapping a message opens a small bar of reactions. The chosen one attaches to the corner of the message. Choosing it again removes it.

## When to use

In chat or comments, to answer without writing a reply.

## When not to use

Not where the answer needs words or must be clearly seen as agreement. Do not hide it as the only way to do an action, because hold and double tap are hard to discover.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 420 | Hold time that opens the bar |
| `DOUBLE_TAP_MS` | 300 | Longest gap between the two taps |
| `MOVE_CANCEL_PX` | 10 | Movement that cancels a hold or tap |
| `STIFFNESS` | 420 | Spring stiffness of the pop |
| `DAMPING` | 24 | Spring damping of the pop |
| `START_SCALE` | 0.4 | Size the bar and badge pop from |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

The bar and badge do not scale. They fade in.
