---
id: pulse-ring
name: Pulse ring
also_called: sonar effect, radar effect, pulsar, ping dot, live dot
tier: standard
sources: https://raw.githubusercontent.com/Shopify/polaris-react/main/polaris-tokens/src/themes/base/motion.ts, https://hackernoon.com/how-i-implemented-the-medium-clap-from-scratch-4a16ac90ad3b, https://gist.github.com/JonathanDn/09c3e0f037c4c52efcf56ee0878d5e4c
component: status dot
behaviour: none
motion: pulse
driver: self-playing
platform: any
status: draft
---

## What it does

A ring leaves the edge of a dot or a round button, grows evenly in all directions and fades to nothing. The dot or button keeps its size.

The demo has two forms. The dot on the card pulses by itself, twice and then a pause, until you press it. The round button sends out one ring when the pointer or the keyboard focus arrives, and its border stays coloured while you are there.

## When to use

To point at one new feature until it has been opened. To mark a live value, such as a position on a map. On hover, to show that a round button can be pressed.

## When not to use

Not on several things at once, because they compete for attention. Not for a state that never ends and needs no action, because the endless movement distracts from reading.

## Numbers

The first three rows come from the third source above, an open rebuild of a hover pulse. `DOT_CYCLE_MS` follows a published marker with a 5 second cycle. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `HOVER_MS` | 2000 | Length of the single ring on hover or focus |
| `HOVER_SCALE` | 1.4 | Size at which that ring is gone |
| `START_OPACITY` | 0.7 | Strength of a ring as it leaves the edge |
| `DOT_CYCLE_MS` | 5000 | Two rings and the pause after them |
| `DOT_RING_MS` | 1500 | Length of one ring of the dot |
| `DOT_GAP_MS` | 200 | Time between the two rings |
| `DOT_SCALE` | 2.4 | Size at which the ring of the dot is gone |

## Reduced motion

No ring grows. The dot has a still, pale ring around it, and the round button shows a still ring while it is hovered or focused.
