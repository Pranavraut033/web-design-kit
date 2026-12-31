---
id: drag-and-drop-lift
name: Drag and drop with lift
also_called: drag image, drag shadow, ghost image, drag-into-bucket
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/drag-and-drop, https://developer.android.com/develop/ui/views/touch-and-input/drag-drop, https://learn.microsoft.com/en-us/windows/apps/develop/motion/xaml-animation, https://www.nngroup.com/articles/drag-drop/
component: card, file
behaviour: drag
motion: lift, follow
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Dragging an item raises a copy that follows the pointer, while the original fades. Places that can take it are outlined, and the one under the pointer lights up. A drop there moves it in. Anywhere else sends the copy home.

## When to use

For moving or copying things into places that are visible on the same screen: files into folders, cards into columns.

## When not to use

When the target is off screen or tiny, or on a small phone where a "Move to" menu is easier. Never as the only way; offer a menu or keyboard path.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SLOP_PX` | 4 | Movement before the item lifts |
| `LIFT_SCALE` | 1.1 | Size of the raised copy |
| `SHADOW_PX` | 24 | Shadow blur of the raised copy |
| `STIFFNESS` | 400 | Spring stiffness for lifting and flying home |
| `DAMPING` | 32 | Spring damping |
| `DROP_MS` | 220 | Time to sink into a folder |
| `DROP_SCALE` | 0.3 | Size of the copy when it has sunk in |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

The copy still follows the pointer. It does not grow, and returning home or dropping into a folder is instant.
