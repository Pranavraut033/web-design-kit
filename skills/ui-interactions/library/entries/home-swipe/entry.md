---
id: home-swipe
name: Swipe up to home or app switcher
also_called: home gesture
tier: official
sources: https://support.apple.com/guide/iphone/learn-gestures-to-navigate-iphone-iphfdf164cac/ios
popularised: Apple=https://techcrunch.com/?p=1635876
component: screen
behaviour: swipe
motion: scale, follow
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Dragging up from the bottom edge shrinks the app under the finger. Flicking or lifting high enough goes to the home screen. Pausing part way opens the app switcher. A short drag springs back.

## When to use

As a reference for system-style navigation, or for an in-app full screen view that shrinks back to where it came from.

## When not to use

Do not build your own version on top of the real system gesture. Apps should not fight the bottom edge.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SHRINK_PER_SCREEN` | 0.9 | How much the card shrinks per screen height of drag |
| `MIN_SCALE` | 0.35 | Smallest size while held |
| `HOME_PX` | 110 | Lift that goes home on release |
| `SWITCHER_MIN_PX` | 60 | Lift needed before a pause counts |
| `FLICK_PX_PER_MS` | 0.45 | Upward flick that goes home |
| `PAUSE_MS` | 220 | Stillness that arms the switcher |
| `PAUSE_PX_PER_MS` | 0.12 | Speed below which the finger counts as still |
| `SWITCHER_SCALE` | 0.66 | Card size in the switcher |
| `SWITCHER_GAP_PX` | 12 | Gap between cards |
| `SWITCHER_X_RATIO` | 0.14 | Current card's shift right in the switcher, share of width |
| `SWITCHER_Y_RATIO` | -0.02 | Cards' shift up in the switcher, share of height |
| `SIDE_HIDE_RATIO` | 0.4 | How far out neighbour cards start, share of width |
| `SQUARE_SCALE` | 0.6 | Card size at which it starts to trim to a square |
| `FADE_SCALE` | 0.5 | Card size at which it starts to fade into the icon |
| `ICON_PX` | 56 | Icon size the card shrinks into, matches the CSS |
| `FLICK_MIN_PX` | 16 | Lift needed before a flick counts |
| `STALE_MS` | 80 | A finger still for this long before release has no flick |
| `STIFFNESS` | 320 | Settle spring stiffness |
| `DAMPING` | 32 | Settle spring damping |
| `EPS` | 0.001 | Rest threshold of the spring |

## Reduced motion

The card still follows the finger while held. On release it changes to home, switcher or app at once.
