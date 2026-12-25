---
id: type-to-confirm
name: Type to confirm
also_called: typed confirmation, strong confirmation, delete with additional confirmation, destructive confirmation input, type-the-name delete confirm
tier: standard
sources: https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository, https://vercel.com/geist/modal, https://vercel.com/geist/destructive-confirmation-input
component: dialog
behaviour: typing
motion: unlock
driver: state-transition
platform: web
status: draft
---

## What it does

A dialog says what will be lost and shows a name to type. The delete button stays off until the typed text is exactly the same, capitals included. It turns red the moment the text matches and goes off again if one letter changes. Enter does nothing before the text matches. Cancel or Escape closes the dialog with nothing deleted, and the next time the box is empty.

## When to use

For deleting something large that cannot be brought back, such as a whole project or a trip with all its notes. Typing the name makes people check that they picked the right one.

## When not to use

For small or frequent deletions, such as one to-do item; delete it at once and offer undo. Not when the name is very long or hard to type; ask for a short word instead.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--in-ms` | 200ms | Time for the dialog and the dimming to appear |
| `--out-ms` | 150ms | Time for them to go |
| `--rise-px` | 8px | How far the dialog moves up as it appears |
| `--unlock-ms` | 150ms | Time for the delete button to change colour and its lock to open |
| `--shackle-px` | 3px | How far the top of the lock lifts |
| `NAME` | Lisbon-Spring | The text that has to be typed |

## Reduced motion

The dialog fades in and out in 100 ms without moving. The lock opens at once. The button still changes colour, because that shows it can be pressed.
