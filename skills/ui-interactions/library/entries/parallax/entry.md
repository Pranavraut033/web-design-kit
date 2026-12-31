---
id: parallax
name: Parallax
also_called: ParallaxView, layered scroll
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/motion/parallax, https://www.awwwards.com/awwwards/collections/parallax/
component: page, header
behaviour: scroll
motion: parallax
driver: scrubbed
platform: any
status: draft
---

## What it does

Layers behind the content move more slowly than the content as you scroll. The difference in speed reads as depth.

## When to use

A hero header or a picture break on an editorial or product page, where mood matters more than speed of reading.

## When not to use

Task screens and dense lists. Behind body text that must be read. Large parallax can make some people feel sick.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SKY_RATE` | 0.2 | Speed of the sky as a share of scroll speed |
| `FAR_RATE` | 0.45 | Speed of the far hills |
| `NEAR_RATE` | 0.75 | Speed of the near hills |
| `HEAD_RATE` | 0.6 | Speed of the heading |
| `BAND_RATE` | 0.5 | Speed of the pattern inside the middle picture |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

All layers move with the page at the same speed, as an ordinary picture would.
