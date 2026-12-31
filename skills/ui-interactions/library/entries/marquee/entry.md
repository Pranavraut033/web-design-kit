---
id: marquee
name: Marquee
also_called: ticker, seamless loop, text marquee
tier: award
sources: https://motion.dev/docs/react-ticker, https://www.awwwards.com/awwwards_collections/collections/text-marquee-effect/
popularised: Internet Explorer=https://thehistoryoftheweb.com/blink-marquis-tag/
component: text strip
behaviour: none
motion: loop
driver: self-playing
platform: web
status: draft
---

## What it does

A strip of words or logos moves sideways without end. Copies follow each other so the loop has no visible seam. It slows when pointed at.

## When to use

Decoration with low stakes: a partner logo wall, a slogan banner, a row of tags on a landing page.

## When not to use

Anything people must read or click, such as prices, warnings or links. Several strips on one screen compete for attention.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SPEED_PX_PER_S` | 60 | Base speed. The logo strip runs at 0.6 of it, the other way |
| `HOVER_RATE` | 0.25 | Share of the speed kept while pointed at |
| `EASE_S` | 0.25 | How softly the speed changes |

## Reduced motion

Nothing moves and no copies are made. Each strip can be scrolled by hand, and the Pause button is hidden.
