---
id: scroll-scrubbed-animation
name: Scroll-scrubbed animation
also_called: scroll-driven animation, scroll-linked animation, scrub
tier: official
sources: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations, https://gsap.com/docs/v3/Plugins/ScrollTrigger/
component: page
behaviour: scroll
motion: any
driver: scrubbed
platform: web
status: draft
---

## What it does

The scroll position is the timeline of the animation. Scrolling on plays it forward, scrolling back plays it in reverse, and stopping holds the frame.

## When to use

To explain how something is put together or how it changes, where the reader should control the pace.

## When not to use

When the content is needed quickly, since the reader must scroll through every frame. Not for decoration on task pages.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SCRUB_PX` | 800 | Scroll distance that plays the whole animation |
| `SPREAD_PX` | 72 | Gap that opens between the layers |
| `TURN_DEG` | 12 | How far the stack turns |
| `TAG_START` | 0.65 | Progress at which the labels begin to appear |
| `REDUCED_STEPS` | 2 | Number of jumps from closed to open with reduced motion |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

The picture jumps between closed, half open and open. It does not turn or move in between.
