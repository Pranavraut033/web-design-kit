---
id: text-scramble
name: Text scramble
also_called: scramble text, decode
tier: award
sources: https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/
component: heading
behaviour: none, hover
motion: swap
driver: self-playing
platform: web
status: draft
---

## What it does

Random characters flicker in place of the text, then settle into the real letters from left to right. Hovering runs it again.

## When to use

For a short label or headline in a technical or playful style, such as a portfolio, a game or a launch page.

## When not to use

Not for sentences, prices, errors or anything read often. The text cannot be read until it settles.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SETTLE_MS` | 90 | Time between one letter settling and the next |
| `LEAD_MS` | 300 | Time all letters scramble before the first settles |
| `SWAP_MS` | 50 | How often an unsettled letter changes |
| `GLYPHS` | A-Z, 0-9, symbols | The random characters |
| `LINES` | ACCESS, GRANTED | The final text |

## Reduced motion

The final text is shown at once. No characters flicker.
