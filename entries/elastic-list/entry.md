---
id: elastic-list
name: Elastic list
also_called: springy list spacing
tier: standard
sources: unverified
popularised: Apple=https://www.objc.io/issues/5-ios7/collection-views-and-uidynamics/
component: list
behaviour: scroll
motion: spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

While a list scrolls, the gaps between rows stretch with the speed. The row under the finger stays with it, and rows further away spread the most. When the scroll stops, the gaps spring back.

## When to use

Short playful lists such as chats or cards, where a soft, physical feel suits the product.

## When not to use

Dense data, tables or settings. Long reading lists, where moving rows make text harder to follow.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ROW_COUNT` | 30 | Rows in the demo |
| `ROW_PX` | 56 | Row height |
| `GAP_PX` | 8 | Gap at rest |
| `PAD_PX` | 12 | Space above and below the list |
| `STRETCH_PER_PX_S` | 0.012 | Extra gap per px per second of scroll speed |
| `MAX_STRETCH_PX` | 18 | Largest extra gap |
| `MIN_STRETCH_PX` | -5 | Most the gap can shrink on the bounce back |
| `STIFFNESS` | 220 | Spring that settles the gaps |
| `DAMPING` | 16 | How fast that spring stops |
| `GLIDE_TAU_S` | 0.33 | How long a flick glides |
| `EDGE_STIFFNESS` | 260 | Spring back from past an end |
| `EDGE_DAMPING` | 32 | Damping of that spring |
| `RUBBER` | 0.55 | Resistance when pulled past an end |
| `KEY_PX_PER_S` | 900 | Scroll speed given by an arrow key |
| `VELOCITY_WINDOW_MS` | 80 | Finger samples used for the flick speed |
| `STEP_S` | 0.004 | Largest physics step |

## Reduced motion

Gaps stay fixed and there is no glide or bounce. The list still follows the finger. Arrow keys move one row at once.
