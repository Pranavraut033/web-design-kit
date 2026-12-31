---
id: shake-to-undo
name: Shake to undo
also_called: motion undo
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/undo-and-redo
originated: Apple=https://daringfireball.net/2018/08/shake_to_undo
component: screen
behaviour: shake
motion: alert
driver: state-transition
platform: ios
status: draft
---

## What it does

Shaking the phone opens a small alert that names the last action and offers Undo or Cancel. After an undo, the next shake offers Redo, next to Undo if there is more to undo. Doing something new clears the redo.

## When to use

As an extra way to undo typing or a delete on a phone.

## When not to use

As the only way to undo, because it is hidden and hard or impossible for some people. Offer a visible Undo too.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SWING_PX` | 18 | Travel needed to count a change of direction |
| `REVERSALS` | 3 | Changes of direction that make a shake |
| `SHAKE_WINDOW_MS` | 800 | Time they must happen within |
| `MAX_DRAG_PX` | 26 | Farthest the drawn phone moves sideways |
| `WOBBLE_MS` | 500 | Length of the wobble from the Shake button |
| `WOBBLE_PX` | 14 | Width of that wobble |
| `WOBBLE_CYCLES` | 3 | Swings in that wobble |
| `STIFFNESS` | 400 | Spring that returns the phone after a drag |
| `DAMPING` | 22 | Damping of that spring |
| `SUBSTEP_MS` | 4 | Largest spring step |
| `ALERT_IN_MS` | 220 | Alert entry |
| `ALERT_OUT_MS` | 150 | Alert exit |
| `ALERT_FROM_SCALE` | 1.12 | Alert size at the start of the entry |
| `ROW_MS` | 220 | Time for a row to close or reopen |

## Reduced motion

The Shake button opens the alert at once with no wobble. The alert fades in and out in `ALERT_OUT_MS` without scaling. Rows close and reopen at once. A dragged phone snaps back.
