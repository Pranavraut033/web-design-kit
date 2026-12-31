---
id: selection-toolbar
name: Floating selection toolbar
also_called: floating toolbar, mini toolbar, inline sharing menu, editing menu
tier: standard
sources: https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/aa338198(v=office.12), https://webdesign.tutsplus.com/how-to-code-an-inline-sharing-menu--cms-26933t, https://github.com/yabwe/medium-editor
originated: Microsoft Office=https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/aa338198(v=office.12)
component: toolbar
behaviour: select text
motion: fade, slide
driver: state-transition
platform: any
status: draft
---

## What it does

Selecting text makes a small bar appear just above the selection, centred on it. Its buttons change the selected text. The selection and the bar stay, so styles can be stacked, and pressing a button again removes its style. A new selection moves the bar and updates its buttons. Clicking elsewhere or pressing Escape hides it. If there is no room above, the bar opens below. While the selected text is scrolled out of sight, the bar is hidden.

This is the later web form. In the first desktop version the bar showed faintly near the pointer, became clear as the pointer moved toward it, and went away on any key press.

## When to use

In a writing area where people style a few words at a time, such as an article or a shared note. In a reading view, for actions on a passage, such as highlight or comment.

## When not to use

In a short form field that holds plain text only. Not as the only place for styles that apply to a whole page, such as margins, because nothing is selected when people look for them.

## Numbers

Starting values tuned by eye unless the row names a source.

| Constant | Value | Controls |
|---|---|---|
| `SHOW_DELAY_MS` | 0 | Wait after the pointer is released; the default of the editor library in the third source |
| `SHOW_MS` | 140 | Fade and slide in; the bar hides at once |
| `SLIDE_PX` | 6 | Distance the bar slides up as it appears |
| `GAP_PX` | 10 | Space between the bar and the selection; the default offset of the editor library in the third source |
| `EDGE_PX` | 16 | How far the bar may reach into the padding of the stage |

## Reduced motion

The bar appears at once in its final place, without the fade or slide.
