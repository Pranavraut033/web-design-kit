---
id: scroll-triggered-reveal
name: Scroll-triggered reveal
also_called: scroll fading, scroll-triggered animation
tier: standard
sources: https://www.nngroup.com/articles/scroll-fading-101/, https://www.nngroup.com/articles/scroll-animations/
component: page sections
behaviour: scroll
motion: fade, slide
driver: state-transition
platform: web
status: draft
---

## What it does

A block fades and slides in the first time it is scrolled into view. It then stays put. Scrolling back does not replay it.

## When to use

Sparingly, on marketing and story pages, to draw the eye to a few key sections.

## When not to use

On content people scan or return to. Waiting for text to appear slows reading, and hidden blocks can look like the page has ended.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `REVEAL_MS` | 500 | Length of the fade and slide |
| `RISE_PX` | 32 | How far a card slides up |
| `TRIGGER_INSET_PCT` | 15 | How far above the bottom edge a card must come before it plays, percent of the screen |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

Cards only fade, over 150 ms. They do not slide.
