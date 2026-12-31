---
id: swipe-between-tabs
name: Swipeable tabs
also_called: swipe views, horizontal paging, pivot
tier: standard
sources: https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh202919(v=vs.105), https://developer.android.com/guide/navigation/navigation-swipe-view-2, https://telegram.org/blog/folders
component: tabs
behaviour: swipe
motion: slide
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A row of tabs sits above a page. Dragging the page sideways moves it with the finger and brings the next tab's page in beside it. The underline slides along the tab row at the same time. Let go past halfway, or flick, and it settles on the next tab. Let go early and it slides back. Tapping a tab goes straight to it.

## When to use

For a few views of equal weight that people move between often, such as the lists in a to-do app or folders of messages.

## When not to use

Not when the page itself needs sideways dragging, such as a map or a wide table. Not for steps that must be done in order.

## Numbers

The sources state no distances or timings, so all values are tuned by eye. One source advises four pages or fewer, and the demo has four.

| Constant | Value | Controls |
|---|---|---|
| `TURN_PAGES` | 0.5 | Part of a page to drag before release turns it |
| `FLICK_PX_PER_S` | 350 | Speed at which a short flick turns the page |
| `SLOP_PX` | 6 | Sideways movement before a press counts as a drag |
| `STRETCH_PX` | 120 | Size used by the rubber-band pull at the first and last tab |
| `WHEEL_TURN_PAGES` | 0.3 | Part of a page a trackpad swipe must cover to turn it |
| `WHEEL_GAP_MS` | 120 | Pause that ends one trackpad swipe |
| `WHEEL_LOCK_MS` | 250 | Time after a trackpad turn before a new swipe can count |
| `WHEEL_KICK_PX` | 12 | Jump in trackpad speed that marks a new swipe |
| `STIFFNESS_PER_S2` | 400 | Pull of the spring towards the chosen page |
| `DAMPING_PER_S` | 40 | Damping of the spring, high enough not to wobble |

## Reduced motion

The page still follows the finger. After release, and when a tab is tapped, the chosen page appears at once with no slide.
