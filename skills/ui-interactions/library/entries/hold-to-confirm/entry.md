---
id: hold-to-confirm
name: Hold to confirm
also_called: long-press fill, press and hold button, hold to delete
tier: standard
sources: unverified
component: button
behaviour: hold
motion: fill
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A button fills from one side while it is held. Letting go early drains the fill and nothing happens. Holding until it is full fires the action.

## When to use

For actions that are hard to undo and would otherwise need a confirmation dialog: delete, send money, end a call, power off. The hold is the confirmation, so there is no second step.

## When not to use

For anything frequent or easily undone; a plain tap plus an undo toast is faster. Not as the only way to do something, because holding is slow with a keyboard and hard for people with a tremor.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 1200 | Time to fill from empty |
| `DRAIN_MS` | 250 | Time to drain from full after an early release |
| `DONE_MS` | 1400 | How long the confirmed state shows before reset |
| `PRESS_SCALE` | 0.97 | Shrink while held |

## Reduced motion

The fill stays, because it is the progress indicator. The drain becomes instant and the press shrink is removed.
