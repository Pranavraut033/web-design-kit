---
id: light-dismiss-popover
name: Light dismiss
also_called: click outside to close, dismiss on outside click, popover
tier: official
sources: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using, https://gestalt.pinterest.systems/v1/web/overlaypanel/, https://vercel.com/geist/modal
component: popover
behaviour: tap, key press
motion: fade
driver: state-transition
platform: web
status: draft
---

## What it does

A button opens a small panel and focus moves to the first control in it. Clicks inside the panel do not close it. A click anywhere outside, Escape, the close button or the opening button closes it, and focus goes back to the opening button. Opening another panel closes the first.

## When to use

For small panels that lose nothing when they close, such as a filter, a sort menu or a date picker. People can look, change one thing and carry on.

## When not to use

For a form with unsaved text, unless it asks before closing. Not for a decision that must be made, such as confirming a deletion; use a dialog that stays until someone answers.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--in-ms` | 200ms | Time for the panel to appear |
| `--out-ms` | 150ms | Time for the panel to go, however it is closed |
| `--closed-scale` | 0.96 | Size the panel grows from and shrinks to |

## Reduced motion

The panel does not change size. It fades in and out in 100 ms.
