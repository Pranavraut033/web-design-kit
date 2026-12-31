---
id: drag-to-reorder
name: Drag to reorder
also_called: reshuffle animation, Reorder
tier: official
sources: https://developer.android.com/reference/androidx/recyclerview/widget/ItemTouchHelper, https://www.nngroup.com/articles/drag-drop/, https://motion.dev/docs/react-reorder
component: list
behaviour: drag
motion: slide
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A dragged row lifts and follows the finger. The other rows slide aside to show where it will land. On release it settles into that gap.

## When to use

When the order belongs to the person and matters: playlists, to-do lists, tabs, favourites. Show a grip so people know rows can move.

## When not to use

When the order is computed, such as by date or price. For very long lists, where "Move to top" or a number field is quicker. Always give a keyboard or menu way too.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `TITLES` | 5 titles | Rows in the demo |
| `PITCH_PX` | 54 | Distance from one row to the next |
| `SLOP_PX` | 4 | Movement before a drag starts |
| `LIFT_SCALE` | 1.04 | Size of the lifted row |
| `SHADOW_PX` | 18 | Shadow blur of the lifted row |
| `STIFFNESS` | 500 | Spring stiffness for moving aside and settling |
| `DAMPING` | 40 | Spring damping |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

The held row still follows the finger. The other rows jump to their new places and the drop is instant.
