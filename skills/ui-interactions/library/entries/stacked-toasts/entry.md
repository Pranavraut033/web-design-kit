---
id: stacked-toasts
name: Stacked toasts
also_called: toast stack, stacking notifications, notification stack
tier: standard
sources: unverified
popularised: Sonner=https://emilkowal.ski/ui/building-a-toast-component
component: toast
behaviour: hover, tap
motion: stack, expand
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

New toasts pile on top of older ones, which peek out behind, smaller. Pointing at the pile spreads it into a list and stops the timers. Leaving folds it back and the timers go on. They also stop while the tab is hidden. Each toast can be dismissed on its own, with its button or by swiping it right or down, and may carry one action such as Undo. While the pile is spread, a Clear all button removes every toast.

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
| `TOAST_HEIGHT_PX` | 56 | Least height of a toast; one with more text is taller |
| `MAX_LINES` | 3 | Most lines of text in a toast; the rest is cut |
| `PEEK_PX` | 10 | How much each older toast peeks out |
| `SCALE_STEP_RATIO` | 0.05 | How much smaller each older toast is |
| `GAP_PX` | 8 | Space between toasts when spread |
| `VISIBLE_COUNT` | 3 | Toasts seen in the closed pile |
| `MAX_TOASTS` | 4 | Toasts kept before the oldest is dropped |
| `CLEAR_HEIGHT_PX` | 36 | Height of the Clear all button |
| `CLEAR_STAGGER_MS` | 60 | Delay between toasts leaving on Clear all |
| `UNDONE_MS` | 900 | Time a toast says Undone before it leaves |
| `SEED_MS` | 250 | Delay between the three toasts shown at start |
| `SWIPE_START_PX` | 4 | Travel before a press counts as a swipe |
| `SWIPE_PX` | 45 | Swipe distance that dismisses a toast |
| `SWIPE_PX_PER_S` | 300 | Swipe speed that dismisses it at any distance |
| `VELOCITY_WINDOW_MS` | 80 | How much recent finger travel sets the release speed |
| `STIFFNESS` | 400 | Spring that returns a toast let go too early |
| `DAMPING` | 30 | Friction of that spring |
| `MAX_STEP_S` | 0.032 | Longest spring step, in seconds |

## Reduced motion

Toasts fade in and out. They change place at once, with no sliding or scaling animation. A swiped toast still follows the finger, then fades or returns at once. Clear all removes them together, not one after another.
