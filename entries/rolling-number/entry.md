---
id: rolling-number
name: Rolling number
also_called: number ticker, odometer, numeric text transition, stepper number roll
tier: official
sources: https://developer.apple.com/documentation/swiftui/contenttransition, https://motion.dev/docs/react-animate-number
component: number
behaviour: tap
motion: roll
driver: state-transition
platform: any
status: draft
---

## What it does

When a number changes, only the digits that differ roll to their new value. They roll up when the number grows and down when it shrinks. A new digit column widens into place and an unused one closes.

## When to use

For a value the person is watching while it changes: a quantity stepper, a price total, a like count, a score, a timer.

## When not to use

For numbers that change many times a second, where the motion never settles. Also for long ID numbers or anything that must be read while it moves.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `START_VALUE` | 98 | Value at load |
| `ROLL_MS` | 450 | Time of one roll, eased out |
| `FADE_MS` | 150 | Fade used under reduced motion |
| `LINE_PX` | 72 | Height of one digit, the distance of one step |
| `MAX_VALUE` | 99999 | Upper limit of the demo |

## Reduced motion

No rolling. The new number appears at once with a short fade.
