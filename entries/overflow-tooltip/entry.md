---
id: overflow-tooltip
name: Truncation tooltip
also_called: in-place tooltip
tier: standard
sources: https://learn.microsoft.com/en-us/windows/win32/controls/implement-in-place-tooltips, https://linear.app/changelog/openai-help, https://www.raycast.com/changelog/macos/2-15
component: label
behaviour: hover
motion: fade
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Pointing at a label that is cut off shows its full text. Pointing at a label that fits shows nothing. The full text sits exactly over the label in the same font, so it looks as if the label continues past its edge.

The label is measured each time, so the result is still right after the column gets wider or narrower. Keyboard focus shows the full text too, and Escape hides it.

## When to use

In narrow columns with text of unknown length, such as file names in a sidebar or titles in a table.

## When not to use

Not when the end of the text is needed to choose correctly; let the label wrap onto a second line. Not as a place for extra help, because it must only repeat the label.

## Numbers

No source gives numbers for this. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--fade-ms` | 100 ms | Fade of the tooltip, in and out |
| `--row-px` | 44 px | Height of a row and least height of the tooltip |
| `COLUMN_PERCENT` | 60 | Column width at the start. The slider goes from 40 to 100 |

## Reduced motion

The tooltip appears and disappears at once, with no fade.
