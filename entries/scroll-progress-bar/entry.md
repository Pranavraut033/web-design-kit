---
id: scroll-progress-bar
name: Scroll progress bar
also_called: reading progress indicator
tier: award
sources: https://scroll-driven-animations.style/
component: progress bar
behaviour: scroll
motion: fill
driver: scrubbed
platform: web
status: draft
---

## What it does

A thin bar at the top fills as the page is read and empties as you scroll back. It shows how far along you are.

## When to use

Long articles and guides where the reader wants to judge how much is left.

## When not to use

Short pages, endless feeds, or pages with comments and footers that make the end of the text and the end of the page differ a lot.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BAR_PX` | 4 | Thickness of the bar |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

The bar stays, because it carries information. It only follows the reader's own scroll. The mouse fling is off.
