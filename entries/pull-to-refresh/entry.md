---
id: pull-to-refresh
name: Pull to refresh
also_called: swipe to refresh, pull down to refresh
tier: official
sources: https://developer.android.com/reference/kotlin/androidx/compose/material3/pulltorefresh/PullToRefreshDefaults, https://developer.apple.com/design/human-interface-guidelines/progress-indicators, https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pull-to-refresh
originated: Tweetie=https://www.imore.com/hall-fame-loren-brichter-and-tweetie
component: list
behaviour: drag
motion: spring
driver: gesture-tracked
platform: android, ios
status: draft
---

## What it does

Pulling down at the top of a list reveals a spinner that draws as you pull. Letting go past the threshold reloads the list and adds what is new at the top. Letting go earlier does nothing.

## When to use

For feeds and inboxes where newest content sits at the top and people want to ask for more.

## When not to use

Where content updates by itself, where the top of the list is not the newest, or as the only way to refresh: offer a button too.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RUBBER_C` | 0.55 | Resistance while pulling |
| `THRESHOLD_PX` | 72 | Visible pull needed to trigger a refresh |
| `HOLD_PX` | 56 | Where the list rests while refreshing, and the indicator height |
| `REFRESH_MS` | 1500 | How long the pretend refresh takes |
| `STIFFNESS` | 200 | Return spring strength |
| `DAMPING` | 26 | Return spring damping |
| `FRICTION` | 0.0025 | Inertia slow-down per ms |
| `VELOCITY_WINDOW_MS` | 80 | Movement history used for release speed |
| `MIN_SPEED_PX_PER_MS` | 0.02 | Speed below which inertia stops |
| `ARC_MAX_DEG` | 270 | Length of the fully drawn arc |
| `PULL_ROTATE_DEG` | 180 | How far the arc turns over the pull |
| `SPIN_MS` | 800 | Time for one turn while refreshing |
| `POP_SCALE` | 1.15 | Indicator pop at the threshold |
| `POP_MS` | 200 | Length of the pop |
| `WHEEL_LINE_PX` | 16 | Distance of one wheel line |
| `VIEW_HEIGHT_PX` | 320 | Height of the scrolling viewport |
| `ROW_COUNT` | 20 | Number of rows at the start |

## Reduced motion

The list does not travel. The indicator appears in place over the top row, the arc still fills with the pull without turning or popping, and the spinner is replaced by the text "Refreshing…".
