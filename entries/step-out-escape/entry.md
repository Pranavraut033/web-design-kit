---
id: step-out-escape
name: Layered Escape
also_called: none
tier: standard
sources: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/, https://manual.raycast.com/search-bar, https://www.notion.com/help/keyboard-shortcuts
component: panel
behaviour: key press
motion: fade
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Each press of Escape undoes one layer. With text in the field, the first press clears the text and the panel stays open, ready for typing. With the field empty, the press closes the panel. After that, Escape does nothing. Typing again adds the text layer back. The demo also has an Esc key on screen that says what the next press will do.

## When to use

For a launcher or search panel that opens over other work, where someone may want to correct a search without losing the panel. Also for a search field inside a dialog, so that clearing the field does not close the dialog.

## When not to use

For a panel with nothing to clear, such as a plain message; there one press should close it. Not with many hidden layers, because people cannot tell how many presses are left.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--in-ms` | 200ms | Time for the panel to appear |
| `--out-ms` | 150ms | Time for the panel to go |
| `--closed-scale` | 0.97 | Size the panel grows from and shrinks to |
| `MAX_RESULTS` | 4 | Most results shown at once |

## Reduced motion

The panel does not change size. It fades in and out in 100 ms. Clearing the text is instant in both cases.
