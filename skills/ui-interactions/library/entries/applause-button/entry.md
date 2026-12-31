---
id: applause-button
name: Applause button
also_called: clap button, claps, applause, kudos
tier: product
sources: https://hackernoon.com/how-i-implemented-the-medium-clap-from-scratch-4a16ac90ad3b, https://thenextweb.com/news/mediums-new-claps-reaction-button-lets-you-applaud-authors-you-love, https://technext24.com/news/can-now-clap-posts-medium-much-like/
popularised: Medium=https://thenextweb.com/news/mediums-new-claps-reaction-button-lets-you-applaud-authors-you-love
component: button
behaviour: tap, hold
motion: particles, count
driver: state-transition
platform: any
status: draft
---

## What it does

Every press adds one to your own total, up to 50. Each time, small particles fly out and a bubble above the button shows your running count. Holding the button keeps adding. The total from everyone hides while you press and comes back higher. A second press never takes anything away. To undo, use the small X that slides out beside the button after a pause.

## When to use

When how much someone liked a thing matters, not only whether they did: a long article, a talk, a finished project. The limit stops one person from swamping the total.

## When not to use

For a plain yes or no, such as saving a recipe or liking a comment in a long list; use a like button that switches on and off. Not for votes that must count each person once.

## Numbers

"Source" means a value from the listed sources or from published copies of the interaction. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `MAX_CLAPS` | 50 | Limit for one person (source) |
| `START_TOTAL` | 1204 | Made-up total from everyone else |
| `HOLD_DELAY_MS` | 400 | Hold time before repeating starts, so a slow click adds only one |
| `HOLD_STEP_MS` | 200 | Time between claps while held with mouse, pen or key, 5 per second (source) |
| `HOLD_STEP_TOUCH_MS` | 500 | The same for touch, 2 per second (source) |
| `SWELL_MS` | 300 | Length of the button swell (source) |
| `SWELL_SCALE` | 1.2 | Largest size of the button in the swell (source: 10 to 20 percent) |
| `BUBBLE_IN_MS` | 300 | Time for the bubble to appear (source) |
| `BUBBLE_PAUSE_MS` | 150 | Wait before the bubble leaves (source) |
| `BUBBLE_OUT_MS` | 300 | Time for the bubble to fade (source) |
| `BUBBLE_RISE_PX` | 30 | Height where the bubble rests (source) |
| `BUBBLE_EXIT_PX` | 80 | Height where the bubble is gone (source) |
| `BURST_MS` | 450 | Length of one burst; the source uses 300, slower is easier to see |
| `BURST_GROUPS` | 5 | Particle groups, 72 degrees apart (source) |
| `BURST_START_PX` | 50 | Distance from the centre where particles start (source) |
| `TRIANGLE_END_PX` | 95 | Distance where triangles end (source) |
| `SQUARE_END_PX` | 75 | Distance where squares end (source) |
| `PAIR_GAP_DEG` | 12 | Angle between the square and the triangle in a group |
| `UNDO_DELAY_MS` | 700 | Pause before the X slides out |
| `UNDO_SHOW_MS` | 3000 | How long the X stays when the pointer is elsewhere |

## Reduced motion

The numbers change as usual. There are no particles, no swell and no hover ring. The bubble appears and disappears in place, and the X does not slide.
