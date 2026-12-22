---
id: stacked-toasts
name: Stacked toasts
also_called: toast stack
tier: standard
sources: unverified
component: toast
behaviour: hover
motion: stack, expand
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

New toasts pile on top of older ones, which peek out behind, smaller. Pointing at the pile spreads it into a list and stops the timers. Leaving folds it back and the timers go on.

## When to use

When several short notices can arrive close together and none of them needs an answer.

## When not to use

Not for errors or anything that must be read or acted on, because toasts disappear. For one notice at a time, a single toast is enough.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `TOAST_MS` | 5000 | Time a toast stays |
| `MOVE_MS` | 350 | Time to enter, restack and leave |
| `TOAST_HEIGHT_PX` | 56 | Height of each toast |
| `PEEK_PX` | 10 | How much each older toast peeks out |
| `SCALE_STEP_RATIO` | 0.05 | How much smaller each older toast is |
| `GAP_PX` | 8 | Space between toasts when spread |
| `VISIBLE_COUNT` | 3 | Toasts seen in the closed pile |
| `MAX_TOASTS` | 5 | Toasts kept before the oldest is dropped |
| `SEED_MS` | 250 | Delay between the three toasts shown at start |

## Reduced motion

Toasts fade in and out. They change place at once, with no sliding or scaling animation.
