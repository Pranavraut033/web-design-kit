---
id: dock-magnification
name: Dock magnification
also_called: floating dock, icon magnify
tier: official
sources: https://support.apple.com/guide/mac-help/mchlp1119/mac
popularised: Apple=https://www.microsoft.com/en-us/research/wp-content/uploads/2008/01/cockburn-ComputingSurveys09.pdf
component: icon row
behaviour: hover
motion: scale
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Icons grow as the pointer passes over them. The nearest one grows most, its neighbours less, and the row spreads to make room. The name of the nearest icon shows above it.

## When to use

For a short row of well-known icons that must stay small at rest, such as a desktop launcher. The growth gives a larger target right where the pointer is.

## When not to use

On touch-first screens, where the finger hides the icon. Not for long rows or text items, and not where moving targets make aiming harder.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `BASE_PX` | 34 | Icon size at rest |
| `MAX_PX` | 66 | Icon size right under the pointer |
| `RANGE_PX` | 90 | Distance at which the growth fades to nothing |
| `GAP_PX` | 6 | Space between icons |
| `PAD_PX` | 8 | Space at each end of the tray |
| `STIFFNESS` | 600 | Spring pull towards the target size |
| `DAMPING` | 45 | Spring damping |
| `BOUNCE_PX` | 22 | Height of the hop after a click |
| `BOUNCE_MS` | 500 | Length of the two hops |

## Reduced motion

Icons do not grow or hop. The nearest icon gets an outline and its name still shows.
