---
id: keyboard-trackpad
name: Space bar trackpad
also_called: keyboard cursor control
tier: official
sources: https://support.apple.com/guide/iphone/select-edit-and-move-text-iph1a9cae52c/ios
component: keyboard
behaviour: hold, drag
motion: follow
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Holding the space bar blanks the key labels and turns the keyboard into a trackpad. Dragging moves a floating caret over the text, and a grey caret shows where it will land. Lifting drops the caret there.

## When to use

In any on-screen keyboard, to move the caret a few characters without aiming at the text.

## When not to use

As the only way to move the caret, because nothing on screen shows that the gesture exists.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 350 | Hold time on the space bar before trackpad mode |
| `DRAG_START_PX` | 12 | Drag distance that starts trackpad mode early |
| `GAIN` | 1.4 | Caret travel for each pixel of finger travel |
| `FADE_MS` | 150 | Fade of the key labels |
| `LINE_PX` | 24 | Line height, used for up and down |
| `MAX_CHARS` | 130 | Longest note the demo accepts |

## Reduced motion

The key labels vanish at once. The caret still follows the finger.
