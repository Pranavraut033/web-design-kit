---
id: icon-bounce
name: Icon bounce
also_called: bounce symbol effect, tab bar icon bounce
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
component: icon
behaviour: tap
motion: bounce
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping an icon makes it grow past its size and settle back with a small wobble. It confirms that the tap was received.

## When to use

For occasional actions that change a state, such as favouriting or switching a tab.

## When not to use

Not for buttons pressed many times in a row, or on several icons at once. The motion must not be the only sign of the new state.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `KICK_PER_S` | 7 | Starting growth speed, in scale units per second |
| `STIFFNESS` | 300 | Spring pull back to normal size |
| `DAMPING` | 12 | How fast the wobble dies |
| `STEP_S` | 0.004 | Largest spring sub-step |

## Reduced motion

The icon does not move. Its colour and fill still change.
