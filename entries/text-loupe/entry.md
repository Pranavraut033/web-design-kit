---
id: text-loupe
name: Text magnifier
also_called: insertion point magnifier, loupe
tier: official
sources: https://support.apple.com/guide/iphone/select-edit-and-move-text-iph1a9cae52c/ios
originated: Apple=https://patents.google.com/patent/US8570278B2/en
component: text area
behaviour: hold, drag
motion: magnify
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Holding on text opens a small lens above the finger that shows the text under it, enlarged, with the caret. Dragging moves the caret and the lens together. Lifting the finger closes the lens and leaves the caret there.

## When to use

For placing a caret or a selection edge in small text, where the finger hides the spot.

## When not to use

On text that cannot be edited or selected. Do not build your own for a normal text field, because the system already has one.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 400 | Hold time before the lens opens |
| `TAP_SLOP_PX` | 10 | Movement allowed before the hold is cancelled |
| `LOUPE_SCALE` | 1.5 | Enlargement inside the lens |
| `LOUPE_GAP_PX` | 14 | Space between the line of text and the lens |
| `EDGE_PX` | 6 | Closest the lens gets to the frame edge |
| `STIFFNESS` | 400 | Spring that opens and closes the lens |
| `DAMPING` | 30 | Damping of that spring |
| `SUBSTEP_MS` | 4 | Largest spring step |
| `HIDDEN_SCALE` | 0.4 | Lens size at the start of the opening |

## Reduced motion

The lens appears and disappears at once, with no growing. It still follows the finger.
