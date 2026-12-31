---
id: dust-delete
name: Disintegrate on delete
also_called: vaporize animation, dust effect
tier: standard
sources: https://telegram.org/blog/calls-and-bots, https://telegram.org/blog/similar-channels/, https://raw.githubusercontent.com/DrKLO/Telegram/master/TMessagesProj/src/main/java/org/telegram/ui/Components/ThanosEffect.java
component: message
behaviour: tap
motion: particles
driver: state-transition
platform: any
status: draft
---

## What it does

A deleted message breaks into tiny pieces of itself. The break-up sweeps from left to right. The pieces keep their colours, drift outward, rise and fade. When the dust has cleared, the messages below close the gap. Several messages can break up at the same time.

## When to use

For deleting one message or one photo, where people should see that it is gone for good. Also for content that removes itself when a timer runs out.

## When not to use

Not for clearing a long list or for work people repeat all day, because each one takes about two seconds. Not for archive or move, where the item still exists.

## Numbers

The fade time comes from the published Android code in the sources. That code also gives a base life of 1.5 s run at 1.15 speed, about 2 s in all; the sweep and life here add up to about the same. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `PIECE_PX` | 2 | Size of one piece |
| `SWEEP_MS` | 600 | Time for the break-up to cross from left to right |
| `JITTER_MS` | 120 | Random delay that roughens the edge of the sweep |
| `LIFE_MS` | 1250 | Longest life of a piece after it lets go |
| `MIN_LIFE` | 0.65 | Shortest life, as a share of the longest |
| `FADE_MS` | 550 | Fade at the end of a piece's life (from the source) |
| `MIN_SPEED_PX_S` | 6 | Slowest starting speed |
| `MAX_SPEED_PX_S` | 46 | Fastest starting speed |
| `RISE_PX_S2` | 70 | Upward pull on the pieces |
| `GAP_MS` | 220 | Time for the list to close the gap |
| `REDUCED_FADE_MS` | 150 | Fade used with reduced motion |

## Reduced motion

There are no pieces. The message fades out in 150 ms and the gap closes at once.
