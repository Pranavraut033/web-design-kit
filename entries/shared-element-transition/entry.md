---
id: shared-element-transition
name: Shared element transition
also_called: hero, matched geometry, connected animation, direct connected animation, shared layout animation, view-transition-name
tier: official
sources: https://developer.android.com/develop/ui/compose/animation/shared-elements, https://developer.apple.com/documentation/swiftui/view/matchedgeometryeffect(id:in:properties:anchor:issource:), https://learn.microsoft.com/en-us/windows/apps/develop/motion/connected-animation, https://developer.chrome.com/blog/view-transitions-in-2025, https://motion.dev/docs/react-layout-animations
component: image, title
behaviour: tap
motion: move, resize
driver: state-transition
platform: any
status: draft
---

## What it does

An item on one screen, such as a thumbnail and its title, travels to its place on the next screen and changes size on the way. The rest of the two screens crossfades. Going back runs it in reverse, even mid-way.

## When to use

When the same thing appears on both screens: a list row and its detail page, a small player and a full player. It shows where the new screen came from.

## When not to use

When the two screens share nothing, or the match is only loose. Not for many elements at once, because the eye cannot follow them.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MOVE_MS` | 420 | Time for the full move in either direction |
| `FADE_MS` | 150 | Crossfade time with reduced motion |
| `THUMB_RADIUS_PX` | 10 | Corner radius at the start |
| `HERO_RADIUS_PX` | 0 | Corner radius at the end |
| `ROW_FONT_PX` | 15 | Title size in the list |
| `HERO_FONT_PX` | 24 | Title size on the detail screen |

## Reduced motion

Nothing flies or resizes. The screens swap with a short fade.
