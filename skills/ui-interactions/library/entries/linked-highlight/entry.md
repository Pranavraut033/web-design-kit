---
id: linked-highlight
name: Linked highlighting
also_called: highlight on hover, linking, brushing
tier: standard
sources: https://help.figma.com/hc/en-us/articles/360040449873-Select-layers-and-objects, https://clickz.com/?p=94783, https://vercel.com/docs/vercel-toolbar/layout-shift-tool
component: map and list
behaviour: hover
motion: highlight
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Pointing at a row lights up the same item in a second view, here a map. No click is needed. Moving to the next row moves the highlight, and leaving the list switches it off. It also works the other way: pointing at a pin lights up its row.

## When to use

When the same items appear in two views side by side, such as places in a list and on a map. Also for a list of parts next to a drawing of them.

## When not to use

When the two views are not visible at the same time, because the match lights up out of sight. Not as the only way to find an item on a phone, where there is no hover.

## Numbers

Tuned by eye. The sources state no numbers. The highlight has no duration: both views change at once.

| Constant | Value | Controls |
|---|---|---|
| `PIN_SCALE` | 1.25 | Size of the lit pin compared with the others |

## Reduced motion

The lit pin changes colour and gets an outline but does not grow. The change is instant either way.
