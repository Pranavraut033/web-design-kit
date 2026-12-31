---
id: page-dots-scrub
name: Page dots with scrubbing
also_called: page control
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/page-controls
component: page dots
behaviour: tap, drag
motion: step
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Dots show which page is current. A tap on either side of the current dot moves one page. Dragging along the dots scrubs through pages quickly, with a capsule shown behind them.

## When to use

For a short, flat set of full-width pages, such as onboarding or a photo set.

## When not to use

Not for many pages or a hierarchy. Use a list, grid or progress label instead.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PAGE_COUNT` | 12 | Number of pages |
| `VISIBLE_DOTS` | 7 | Dots shown at once |
| `DOT_PITCH_PX` | 16 | Space per dot, matches the CSS |
| `SCRUB_STEP_PX` | 14 | Finger travel per page while scrubbing |
| `TAP_SLOP_PX` | 6 | Movement still counted as a tap |
| `SWIPE_COMMIT_RATIO` | 0.3 | Share of the width that turns the page |
| `FLICK_PX_PER_MS` | 0.4 | Flick speed that turns the page |
| `EDGE_RESISTANCE` | 3 | How much a swipe past the first or last page is slowed |
| `STALE_MS` | 80 | A finger still for this long before release has no flick |
| `STIFFNESS` | 350 | Page spring stiffness |
| `DAMPING` | 36 | Page spring damping |
| `EPS` | 0.001 | Rest threshold of the spring |

## Reduced motion

Pages change at once instead of sliding, and the dots do not animate.
