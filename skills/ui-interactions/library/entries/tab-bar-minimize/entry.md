---
id: tab-bar-minimize
name: Tab bar minimize on scroll
also_called: shrinking tab bar
tier: official
sources: https://developer.apple.com/videos/play/wwdc2025/323/
originated: Apple=https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
component: tab bar
behaviour: scroll
motion: resize
driver: state-transition
platform: ios
status: draft
---

## What it does

Scrolling down shrinks the floating tab bar to the current tab only, and the bar above it moves down into the freed space. Scrolling up, or tapping the small button, brings the full bar back.

## When to use

For content-first screens with long scrolling, where the bar covers reading space.

## When not to use

Not when people switch tabs all the time, or when the screen barely scrolls.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MINIMIZE_AFTER_PX` | 24 | Downward scroll before shrinking |
| `EXPAND_AFTER_PX` | 16 | Upward scroll before expanding |
| `TOP_EXPAND_PX` | 8 | Always expanded this close to the top |
| `MORPH_MS` | 350 | Length of the change |
| `MORPH_EASE` | cubic-bezier(0.3, 1.25, 0.5, 1) | Curve of the change, with a slight overshoot |
| `ROW_COUNT` | 20 | Rows in the list |

## Reduced motion

The bar switches between its two forms at once.
