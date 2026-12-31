---
id: haptic-feedback-patterns
name: Haptic feedback patterns
also_called: impact, notification and sensory feedback; confirm and reject haptics
tier: official
sources: https://developer.android.com/reference/android/view/HapticFeedbackConstants, https://developer.apple.com/design/human-interface-guidelines/playing-haptics, https://developer.apple.com/documentation/swiftui/sensoryfeedback
component: any control
behaviour: tap, hold
motion: vibration
driver: state-transition
platform: android, ios
status: draft
---

## What it does

Short vibrations with different strength and rhythm stand for different things: light, medium and heavy impact, press and release, success, warning and error.

## When to use

To confirm something the user did or to mark an important result, together with a visible change. Use the same pattern for the same meaning everywhere.

## When not to use

Not on every tap or scroll step, and not as the only signal, because many devices have haptics off or none at all. Prefer the platform constants over custom patterns.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PATTERNS` | 18 to 60 ms pulses | Start, length and strength of each pulse; invented for this demo |
| `CHART_MS` | 400 | Time shown across the chart |
| `SHAKE_PX` | 7 | Phone movement at full strength |
| `SHAKE_HZ` | 28 | Shake speed |
| `TAIL_MS` | 50 | How long the shake and highlight die away |
| `PRESS_SCALE` | 0.96 | Button shrink while pressed |

## Reduced motion

The phone does not shake and the playhead is hidden. The bars of the pattern light up when each pulse plays.
