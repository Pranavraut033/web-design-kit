---
id: haptic-detent-ticks
name: Haptic detent ticks
also_called: selection haptic, picker tick, segment tick, Digital Crown haptic detents
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/playing-haptics, https://developer.apple.com/design/human-interface-guidelines/digital-crown, https://developer.android.com/reference/android/view/HapticFeedbackConstants
component: picker, dial
behaviour: drag, rotate
motion: vibration
driver: gesture-tracked
platform: android, ios
status: draft
---

## What it does

A dial or picker moves through fixed values. Each time the value passes a step, the device gives one light tick. The tick lets the person count steps without looking.

## When to use

For pickers, dials, rulers and segmented values where each step means something. Use the system selection feedback so it matches the rest of the phone.

## When not to use

Not on smooth values with no steps, or with very many tiny steps where the ticks turn into a buzz. Not as the only sign of a change, because many devices have no haptics or have them turned off.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STEPS` | 18 | Number of steps on the dial |
| `STEP_DEG` | 15 | Turn needed for one step, in degrees |
| `START_STEP` | 6 | Value at load |
| `STIFFNESS` | 500 | Spring that settles onto a step |
| `DAMPING` | 34 | Damping of that spring |
| `FLASH_MS` | 110 | Length of the tick flash |
| `TRAIL_MS` | 1200 | How long a tick stays in the strip |
| `BUMP_SCALE` | 0.04 | Ring growth on a tick |
| `VIBRATE_MS` | 8 | Buzz length where vibration is supported |
| `BAR_GAP_MS` | 40 | Least spacing between bars in the strip after a fast move |
| `DEAD_ZONE_PX` | 18 | Radius at the centre where a drag does not turn the dial |

## Reduced motion

The ring still flashes but does not grow. Tick bars appear side by side and fade in place instead of sliding. On release the dial jumps to the step.
