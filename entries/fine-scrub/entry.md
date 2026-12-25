---
id: fine-scrub
name: Fine scrubbing
also_called: high-precision scrubbing, variable scrubbing speed
tier: standard
sources: https://www.engadget.com/2009/06/21/inside-iphone-3-0-enhanced-controls-for-podcast-and-audiobook-pla/, https://telegram.org/blog/verifiable-apps-and-more, https://oleb.net/blog/2011/01/obslider-a-uislider-subclass-with-variable-scrubbing-speed
originated: Apple=https://patents.google.com/patent/US8984431B2/en
component: slider
behaviour: drag
motion: follow
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Holding the playhead and dragging sideways moves it one to one with the finger. Sliding the finger away from the bar, without letting go, lowers the speed in steps: half, quarter, then fine. The same sideways movement then changes the position by less. A label names the current speed. Coming back to the bar restores full speed and the playhead catches up with the finger. Letting go keeps the position, and the next hold starts at full speed.

## When to use

For long recordings on a small screen, where one pixel of the bar is many seconds: an hour-long talk or an audiobook chapter. It also suits any slider with far more values than pixels.

## When not to use

Not for short clips or sliders with a few steps, where a plain drag is already exact. Not where there is no room above or below the bar for the finger to move away.

## Numbers

The distances come from a listed source, where they are one developer's own defaults. The half, quarter and eighth rates come from a patent filing noted in the research for this entry. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `LENGTH_S` | 3600 | Length of the pretend recording |
| `START_S` | 1200 | Position when the demo opens |
| `LEVEL_FROM_PX` | 0, 50, 100, 150 | Distance from the bar where each speed begins |
| `LEVEL_RATE_X` | 1, 0.5, 0.25, 0.125 | Playhead movement per pixel of finger movement at each speed |
| `LEVEL_NAME` | Full speed, Half speed, Quarter speed, Fine | Label for each speed |
| `HIT_PX` | 22 | Grab distance around the playhead, and how near the bar the playhead has fully caught up |
| `STEP_S` | 1 | Arrow key step |
| `BIG_STEP_S` | 30 | Shift and arrow key step |
| `MAX_FRAME_S` | 0.1 | Longest time one frame can add, so a hidden tab does not skip ahead |

## Reduced motion

Nothing changes. The playhead only follows the finger or the playing time, and both are information. The speed label and bands switch at once, with no animation.
