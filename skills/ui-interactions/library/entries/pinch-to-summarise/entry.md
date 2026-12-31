---
id: pinch-to-summarise
name: Pinch to summarise
also_called: none
tier: product
sources: https://techcrunch.com/2024/02/23/arc-browsers-new-ai-powered-pinch-to-summarize-feature-is-clever-but-often-miss-the-mark/, https://www.testingcatalog.com/arc-browsers-latest-ios-feature-pinch-to-summarize-rolled-out-for-efficient-web-browsing.md, https://spyglass.org/pinch-to-summarize/
originated: Arc=https://spyglass.org/pinch-to-summarize/
component: page
behaviour: pinch
motion: fold
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Pinch two fingers together on a page and the page folds down like paper. While it is folded a short wait shows, then the main points of that page take its place. Letting go early springs the page open again. Pinching outward, Escape or the button unfolds it.

## When to use

On long pages people want to judge quickly, such as an article or a recipe. Also for a long list of unread messages in one conversation.

## When not to use

Not where a pinch already zooms, such as a map or a photo. Not for text that must be read in full, such as a contract. Do not make the gesture the only way in; keep a visible button.

## Numbers

The sources state no numbers. Every value here is tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `PAGE_PX` | 264 | Height of the page |
| `PANELS` | 4 | Number of paper folds |
| `MAX_FOLD_DEG` | 80 | Angle of each panel when fully folded |
| `MAX_SHADE` | 0.3 | Darkness of the folded faces |
| `PINCH_PX` | 140 | Change in finger distance for a full fold |
| `WHEEL_PX` | 100 | Trackpad pinch amount for a full fold |
| `WHEEL_END_MS` | 180 | Pause that counts as letting go of the trackpad |
| `GESTURE_SCALE` | 0.6 | Change in pinch scale for a full fold, in browsers that report scale |
| `COMMIT` | 0.5 | Fold amount that decides between folded and open on release |
| `LIFT_AT` | 0.8 | Fold amount at which the folded page moves up |
| `WAIT_MS` | 1300 | Simulated time to write the summary |
| `STIFFNESS` | 130 | Spring that finishes the fold or opens the page |
| `DAMPING` | 21 | How quickly that spring settles |
| `--lift-ms` | 260ms | Time for the folded page to move up |
| `--fade-ms` | 150ms | Fade in of the summary |

## Reduced motion

The page does not fold in motion. It dims with the pinch, then the folded page appears at once at the top and the summary fades in within 150 ms. The waiting lines do not shimmer.
