---
id: arrival-highlight
name: Target highlight
also_called: Yellow Fade Technique, :target highlight
tier: standard
sources: https://linear.app/changelog/2024-12-18-personalized-sidebar, https://signalvnoise.com/archives/000558, https://tympanus.net/codrops/?p=21882
component: section
behaviour: tap
motion: glow, fade
driver: state-transition
platform: any
status: draft
---

## What it does

A link leads to one item in a longer list. The list scrolls until the item is in view. Then the item lights up, holds for a moment and fades back to normal by itself. Using the same link again plays the glow again.

## When to use

For a notification that opens one comment in a long thread. Also for links to items near the end of a page, which cannot reach the top of the view and are easy to miss.

## When not to use

Not when the link opens a page about that one item, because there is nothing to pick out. Not for a state that should last, such as a selected row or an unread message.

## Numbers

One source says its highlight fades "in a second or two". The hold and fade together stay within that. The exact values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `SCROLL_MS` | 450 | Time of the scroll to the item |
| `TOP_GAP_PX` | 12 | Space left above the item when it can reach the top |
| `GLOW_IN_MS` | 120 | Time for the glow to appear |
| `HOLD_MS` | 700 | Time the glow stays at full strength |
| `FADE_MS` | 900 | Time for the glow to fade away |

## Reduced motion

The list jumps to the item at once. The item shows a still highlight for the same total time, and then it is removed without a fade.
