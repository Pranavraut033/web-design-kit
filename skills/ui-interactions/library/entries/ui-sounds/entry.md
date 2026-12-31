---
id: ui-sounds
name: Interface sounds
also_called: sound feedback
tier: standard
sources: unverified
component: any control
behaviour: tap
motion: sound
driver: state-transition
platform: any
status: draft
---

## What it does

A short sound confirms an action. Each kind of result has its own shape: a tick for a tap, a rising pair for on, a falling pair for off, a chime for success, a low buzz for an error, a swish for delete.

## When to use

Where the user may not be looking, or where a moment matters: payment done, scan read, message sent, a game or kiosk.

## When not to use

For every small action in work software, or as the only signal. Always give a way to turn sound off and respect the device's silent setting.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `VOLUME` | 0.18 | Peak loudness of every sound |
| `ATTACK_MS` | 5 | Fade in, to avoid a click |
| `TICK_MS` | 35 | Length of the tap tick |
| `NOTE_MS` | 90 | Length of each toggle note |
| `CHIME_MS` | 450 | Ring of the last success note |
| `BUZZ_MS` | 220 | Length of the error buzz |
| `SWISH_MS` | 260 | Length of the delete swish |

## Reduced motion

Sound is not motion, so the sounds stay. The wave picture is not animated; the name of the last sound is written instead.
