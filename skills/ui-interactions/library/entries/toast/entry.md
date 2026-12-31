---
id: toast
name: Toast with undo
also_called: snackbar, undo bar, undo snackbar, notice, flag, swipeable toast
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Snackbar.md, https://www.nngroup.com/articles/ui-elements-glossary/, https://atlassian.design/foundations/motion/applying-motion
component: toast
behaviour: none, swipe
motion: slide, fade
driver: state-transition
platform: any
status: draft
---

## What it does

An action happens at once, with no question first. A short message then rises from the bottom edge with an Undo button, and leaves by itself after a few seconds. Undo puts the item back in its old place and closes the message. Only one message shows at a time: a new one waits for the old one to drop away, and Undo reverses the latest action. The message can also be swiped away or closed. The countdown pauses while the message is hovered, focused or held.

## When to use

For quick actions that can be reversed, such as deleting a task or archiving a message. It replaces an "Are you sure?" dialog.

## When not to use

Not for actions that cannot be reversed, such as sending a payment; ask first. Not for errors that must be read or fixed, because the message leaves by itself.

## Numbers

`ACTION_MS` and `PLAIN_MS` come from a published toast guideline that is not among the sources above. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `ACTION_MS` | 6000 | How long a message with Undo stays |
| `PLAIN_MS` | 4000 | How long a message without a button stays |
| `IN_MS` | 220 | Time to rise into place |
| `OUT_MS` | 150 | Time to drop away |
| `DRAG_SLOP_PX` | 6 | Movement before a press counts as a swipe |
| `SWIPE_PX` | 80 | Distance that dismisses the message on release |
| `SWIPE_SPEED_PX_S` | 500 | Speed that dismisses it over a shorter distance |
| `STIFFNESS` | 400 | Spring strength after a swipe is released |
| `DAMPING` | 30 | Spring damping after a swipe is released |

## Reduced motion

The message fades in and out in 100 ms and does not slide. It still follows the finger during a swipe, then disappears or returns at once.
