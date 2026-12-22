---
id: error-shake
name: Shake on error
also_called: invalid input shake
tier: standard
sources: unverified
component: text field
behaviour: submit
motion: shake
driver: state-transition
platform: any
status: draft
---

## What it does

When a wrong value is submitted, the field shakes sideways for a moment, turns to the error colour and shows a message.

## When to use

For a short entry that is simply wrong and can be typed again: a password, a PIN, a code.

## When not to use

Not as the only error signal, because the shake is gone in under a second and says nothing about what is wrong. Not for checking while the person is still typing, or for several fields at once.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SHAKE_MS` | 400 | Length of the shake |
| `SHAKE_PX` | 10 | Largest sideways offset; swings shrink to zero |
| `SHAKE_CYCLES` | 3 | Number of full swings |
| `GOOD_CODE` | SAVE20 | The value the demo accepts |

## Reduced motion

No shake. The error colour and message appear at once.
