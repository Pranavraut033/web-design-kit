---
id: completion-easter-egg
name: Completion easter egg
also_called: empty inbox game
tier: standard
sources: unverified
component: empty state
behaviour: tap
motion: any
driver: state-transition
platform: any
status: draft
---

## What it does

When the last item is cleared, the empty screen holds a small surprise. Here a cat climbs out of the empty tray, blinks, and jumps with little stars when tapped.

## When to use

On lists that people want to empty: inbox, to-do list, review queue. It rewards finishing without getting in the way.

## When not to use

Where an empty list is bad news or an error, or where the list empties many times an hour. It must never block the next action.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ROW_MS` | 260 | Cleared row sliding out and closing up |
| `EGG_DELAY_MS` | 450 | Quiet beat on the empty state before the surprise |
| `RISE_MS` | 600 | Cat climbing out |
| `BLINK_EVERY_MS` | 2800 | Time between blinks |
| `JUMP_MS` | 500 | Cat jump on tap |
| `JUMP_PX` | 22 | Jump height |
| `STARS` | 7 | Stars thrown on tap |
| `STAR_PX` | 70 | How far the stars fly |

## Reduced motion

Cleared rows disappear at once. The cat is shown already out of the tray. Tapping it changes the message, with no jump or stars.
