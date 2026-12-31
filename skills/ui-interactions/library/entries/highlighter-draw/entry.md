---
id: highlighter-draw
name: Highlighter draw
also_called: marker highlight
tier: award
sources: unverified
component: text
behaviour: scroll
motion: draw
driver: state-transition
platform: web
status: draft
---

## What it does

A marker stroke sweeps behind a phrase when it scrolls into view. The stroke runs line by line through a wrapped phrase, then stays. In the demo, Back to top clears the strokes so they can be drawn again.

## When to use

In a long article or landing page, to point at one key sentence in a section.

## When not to use

Not for many phrases on one screen, and not as the only way to mark meaning, since some people will not see the colour.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DRAW_MS` | 700 | Time for the stroke to cross the phrase |
| `DELAY_MS` | 150 | Wait after the phrase arrives before drawing |
| `BOTTOM_MARGIN_PX` | 60 | How far above the bottom edge the words must be |
| `VISIBLE_RATIO` | 0.6 | How much of the phrase must show before it draws |
| `INK_PCT` | 34 | Strength of the ink, as a share of the accent colour |

## Reduced motion

The stroke appears at once when the words come into view. It does not sweep.
