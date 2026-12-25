---
id: alignment-snap
name: Alignment guides with snapping
also_called: snap to objects, alignment guides, snap-dragging, gravity, alignment haptics
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/playing-haptics, https://help.figma.com/hc/en-us/articles/360039956914-Adjust-alignment-rotation-position-and-dimensions, https://support.apple.com/guide/keynote/tan738df74cb/mac
component: canvas object
behaviour: drag
motion: snap, vibration
driver: gesture-tracked
platform: desktop
status: draft
---

## What it does

A dragged object follows the pointer. When one of its edges or its centre comes close to an edge or centre of another object, it jumps the last few pixels into line and a guide appears along the alignment. Small movements do not shift it. Pull further and it lets go and is under the pointer again. Both directions can snap at once, which gives two guides. Holding Control turns snapping off for the moment.

## When to use

When people place objects by hand and want them in line, such as slides, posters or floor plans.

## When not to use

Not where the exact free position matters more than order, such as drawing by hand or placing a pin on a map. Not for reordering a list, where items only have fixed places.

## Numbers

All values are tuned by eye. No source gives a snap distance.

| Constant | Value | Controls |
|---|---|---|
| `SNAP_PX` | 4 | How close a line must be before the object jumps onto it, and how far you pull to break free |
| `NUDGE_PX` | 1 | Distance one arrow key press moves the object |
| `NUDGE_BIG_PX` | 10 | The same with Shift held |
| `KEY_GUIDE_MS` | 1200 | How long a guide stays after an arrow key press |
| `TICK_MS` | 8 | Length of the vibration on a snap, on devices that have one |

## Reduced motion

The guides and the snap stay, because they carry the information and the jump is instant. The vibration is left out.
