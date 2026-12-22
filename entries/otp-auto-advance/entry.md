---
id: otp-auto-advance
name: One-time code auto-advance
also_called: OTP input
tier: standard
sources: unverified
component: text field
behaviour: typing
motion: focus move
driver: state-transition
platform: any
status: draft
---

## What it does

A code is entered into a row of single-digit boxes. Each typed digit moves focus to the next box. Backspace on an empty box goes back. A pasted or autofilled code fills all boxes at once.

## When to use

For short codes of a fixed length sent by text or email, or shown by an authenticator app.

## When not to use

For codes of unknown length, passwords or long keys. A single field is simpler and works better with autofill and screen readers, so use boxes only if paste and Backspace are handled.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `POP_MS` | 140 | Length of the small pop on a filled box |
| `POP_SCALE` | 1.08 | Size at the top of the pop |
| `SAMPLE_CODE` | 482913 | Code used by the autofill button |

## Reduced motion

No pop. Digits appear and focus moves with no animation.
