---
id: drag-lock
name: Drag lock
also_called: trackpad dragging with drag lock
tier: official
sources: https://support.apple.com/guide/mac-help/change-pointer-control-settings-accessibility-unac899/mac
originated: Synaptics=https://patents.google.com/patent/US5543591A/en
component: any item
behaviour: drag
motion: follow
driver: gesture-tracked
platform: desktop
status: draft
---

## What it does

With drag lock on, a trackpad drag does not end when the finger lifts. The person can reposition the finger and keep dragging. A single tap drops the item.

## When to use

As a system setting on trackpads, for people who find it hard to keep a finger pressed, and for long drags across a large screen.

## When not to use

Do not build it into one app; follow the system setting. It surprises people who expect lifting to drop, so it should be a choice.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `GAIN` | 1.2 | Pointer travel per pixel of finger travel |
| `TAP_MS` | 220 | Longest press that counts as a tap |
| `TAP_SLOP_PX` | 6 | Most movement that counts as a tap |
| `DOUBLE_TAP_MS` | 400 | Longest wait between the tap and the next press |
| `KEY_STEP_PX` | 12 | Pointer step per arrow key |
| `SINK_MS` | 180 | Time for the file to shrink into the folder |

## Reduced motion

A file dropped into the folder disappears at once instead of shrinking into it. The rest follows the person directly.
