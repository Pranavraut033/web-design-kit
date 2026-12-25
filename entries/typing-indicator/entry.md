---
id: typing-indicator
name: Typing indicator
also_called: composing dots
tier: official
sources: https://support.apple.com/en-us/104972
originated: IBM=https://patents.google.com/patent/US5990887A/en
component: message bubble
behaviour: none
motion: bounce
driver: self-playing
platform: any
status: draft
---

## What it does

Three dots bounce one after another in a bubble while the other person is writing. The message then takes their place.

## When to use

In chat, when a reply is really being written by a person or a program and may take a few seconds.

## When not to use

When nothing is being written, or as a general loading sign. Remove it when the writer stops, or people keep waiting.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `CYCLE_MS` | 1200 | Time for one round of bounces |
| `STAGGER_MS` | 160 | Delay between one dot and the next |
| `BOUNCE_MS` | 500 | Time one dot takes to go up and down |
| `BOUNCE_PX` | 5 | Height of the bounce |
| `REST_OPACITY` | 0.45 | Opacity of a dot at rest |
| `TYPING_MS` | 3600 | How long the demo shows the dots |
| `READ_MS` | 2400 | How long the demo shows the message |
| `POP_MS` | 200 | Time for a bubble to appear |

## Reduced motion

The dots stay still at full opacity and bubbles appear without growing. The dots still say someone is writing.
