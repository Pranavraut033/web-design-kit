---
id: shortcut-sheet
name: Keyboard shortcuts dialog
also_called: keyboard shortcuts list
tier: standard
sources: https://docs.stripe.com/dashboard/basics, https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts, https://support.google.com/mail/answer/6594?hl=en
component: dialog
behaviour: key press
motion: fade
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Pressing the question mark key opens a dialog that lists the shortcuts that work on this page. In a text field the key just types a question mark. Pressing it again, Escape, the close button or a click outside closes the dialog, and focus goes back to where it was. A visible button opens the same dialog.

## When to use

On a page people work in all day with several single-key shortcuts, such as a task list or an inbox. It lets them look up a key without leaving the page.

## When not to use

On a page with no shortcuts, or only the ones every browser has. Not as the only help on a touch screen, where there may be no keyboard.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--in-ms` | 200ms | Time for the dialog and the dimming to appear |
| `--out-ms` | 150ms | Time for them to go |
| `--rise-px` | 8px | How far the dialog moves up as it appears |

## Reduced motion

The dialog does not move. It fades in and out in 100 ms.
