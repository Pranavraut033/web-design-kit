---
id: floating-live-reactions
name: Floating reactions
also_called: emotes, live reactions, floating hearts
tier: product
sources: https://help.figma.com/hc/en-us/articles/1500004362321-Guide-to-FigJam, https://help.figma.com/hc/en-us/articles/1500004290981, https://slack.com/help/articles/115003501303
popularised: Periscope=https://fortune.com/2016/04/06/facebook-beefs-up-live-video/
component: canvas
behaviour: tap
motion: float, fade
driver: state-transition
platform: any
status: draft
---

## What it does

Pick an emoji, then press anywhere on the shared view. A burst of that emoji floats up from the point you pressed, fades and is gone. Holding releases a steady stream. Every press adds more on top of those still in the air, and nothing is switched on or off. Emoji from other people appear in the same view. The emoji is put away by itself some seconds after your last reaction, or at once with Escape. Pick one again to go on.

## When to use

When people look at the same thing at the same time and want to react without interrupting: a live video, a call, a shared planning board.

## When not to use

When the reaction must still be there later, such as approving a plan or voting on a date; use a stamp or a counted reaction. Not over content that people must read carefully, because the movement distracts.

## Numbers

All values are tuned by eye. The sources give no numbers.

| Constant | Value | Controls |
|---|---|---|
| `BURST_COUNT` | 6 | Emoji in one burst |
| `GUEST_COUNT` | 3 | Emoji in one burst from another person |
| `STREAM_DELAY_MS` | 250 | Hold time before the stream starts |
| `STREAM_STEP_MS` | 90 | Time between emoji while held |
| `FLOAT_MS` | 1900 | Average time in the air |
| `RISE_PX` | 150 | Average height reached |
| `MIN_RISE_PX` | 40 | Least height when the press is near the top |
| `SWAY_PX` | 14 | Side-to-side movement on the way up |
| `SPREAD_PX` | 36 | How far apart one burst starts and drifts |
| `SIZE_MIN_PX` | 20 | Smallest emoji |
| `SIZE_MAX_PX` | 34 | Largest emoji |
| `GUEST_MIN_MS` | 1500 | Shortest wait between other people's reactions |
| `GUEST_MAX_MS` | 4000 | Longest wait between other people's reactions |
| `MAX_LIVE` | 90 | Emoji in the air at once; the oldest goes first |
| `STILL_MS` | 1000 | Time an emoji shows with reduced motion |
| `STATUS_MS` | 1500 | How long the text under the view stays |
| `PUT_AWAY_MS` | 6000 | Time without a reaction from you before the emoji is put away |

## Reduced motion

Emoji appear in place without floating, stay for a second and fade within 150 ms. Pressing, holding and other people's reactions work the same.
