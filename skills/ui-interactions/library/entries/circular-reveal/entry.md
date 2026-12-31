---
id: circular-reveal
name: Circular reveal
also_called: clip-path circle
tier: official
sources: https://developer.android.com/develop/ui/views/animations/reveal-or-hide-view, https://developer.chrome.com/docs/web-platform/view-transitions/same-document
component: screen, view
behaviour: tap
motion: clip reveal
driver: state-transition
platform: android, web
status: draft
---

## What it does

A circle grows from the centre of the tapped button and uncovers the new view. Closing shrinks the circle back to the same point.

## When to use

When the new view comes from one clear spot, such as a button that opens search or a compose screen. Also for a theme switch.

## When not to use

For ordinary page to page moves, where it is slow and draws too much attention. Not when there is no visible starting point.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `REVEAL_MS` | 420 | Time to grow |
| `HIDE_MS` | 320 | Time to shrink |
| `FADE_MS` | 150 | Fade used with reduced motion |

## Reduced motion

No circle. The new view fades in and out.
