---
id: edit-mode-jiggle
name: Edit-mode jiggle
also_called: jiggle mode, jiggling app icons
tier: official
sources: https://support.apple.com/guide/iphone/move-apps-and-widgets-on-the-home-screen-iphd2fc8ce30/ios, https://www.nngroup.com/articles/microinteractions/
originated: Apple=https://tidbits.com/2008/01/25/everything-you-need-to-know-about-iphone-1-1-3/
component: icon grid
behaviour: hold, drag
motion: wiggle
driver: state-transition
platform: ios
status: draft
---

## What it does

A long press puts the icons into edit mode. They shake, show a remove button and can be dragged to new places. Others move aside. Done, or a tap on empty space, ends the mode.

## When to use

For a grid the person arranges themselves, where editing is rare: home screens, shortcut panels. The shaking makes the mode obvious.

## When not to use

In content that is read more than arranged, or where a long press already opens a menu without saying how to edit. Do not leave things shaking outside a clear edit mode.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `APPS` | 10 apps | Names, colours and icon drawings in the demo |
| `LONG_PRESS_MS` | 500 | Hold time that starts edit mode |
| `SLOP_PX` | 8 | Movement that cancels the long press |
| `COLS` | 4 | Icons per row |
| `COL_PX` | 52 | Column width |
| `ROW_PX` | 82 | Row height |
| `WIGGLE_DEG` | 2.2 | Tilt each way |
| `WIGGLE_MS` | 130 | Time of one swing |
| `HELD_SCALE` | 1.15 | Size of the dragged icon |
| `LIFT_MS` | 150 | Time for an icon to grow when lifted and shrink when dropped |
| `REMOVE_MS` | 180 | Time for a removed icon to vanish |
| `STIFFNESS` | 420 | Spring stiffness for icons moving aside |
| `DAMPING` | 34 | Spring damping |
| `STEP_S` | 0.004 | Longest spring sub-step, in seconds |

## Reduced motion

Icons do not shake. Edit mode shows a dashed outline and the remove buttons. Icons jump to their new places.
