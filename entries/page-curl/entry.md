---
id: page-curl
name: Page curl
also_called: partial curl
tier: official
sources: https://developer.apple.com/documentation/uikit/uiviewcontroller/transition
popularised: Apple=https://oleb.net/blog/2010/06/app-store-safe-page-curl-animations
component: screen
behaviour: tap
motion: curl
driver: state-transition
platform: ios
status: draft
---

## What it does

A tap on the folded corner lifts the page from that corner and shows options underneath. A tap on the page lays it flat again.

## When to use

For a few settings that change the view behind them, such as map style, in an app with a paper feel.

## When not to use

For long or frequent settings; a sheet is clearer. The style is dated on current iOS, so use it on purpose.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `CURL_MS` | 550 | Length of the curl |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `REST_FOLD_PX` | 30 | Size of the folded corner at rest |
| `OPEN_X_RATIO` | 0.1 | Where the corner ends up, as a share of the width |
| `OPEN_Y_RATIO` | 0.2 | Where the corner ends up, as a share of the height |
| `ARC_EXPONENT` | 1.35 | Bends the path of the corner; 1 is a straight line |
| `SHADOW_PX` | 34 | Width of the shadow along the fold |

## Reduced motion

The page does not move. It changes to the curled or flat state with a short fade.
