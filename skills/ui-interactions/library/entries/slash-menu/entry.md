---
id: slash-menu
name: Slash command menu
also_called: slash commands, slash menu, suggestion menu, mention drop-down
tier: standard
sources: https://www.notion.com/help/writing-and-editing-basics, https://www.notion.com/help/keyboard-shortcuts, https://www.notion.com/help/guides/using-slash-commands
component: menu
behaviour: typing
motion: fade, filter
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Typing / anywhere in the text opens a list of block types at the caret. Each further letter narrows the list, and Backspace widens it again. Up, Down and Enter choose, and so does a click or tap. The typed / and letters go away. An empty line changes to the chosen type; a line with text gets the new block below it. Escape closes the list and leaves the slash as plain text.

## When to use

In a text editor with many block types, such as notes or a wiki page, where people want to keep their hands on the keyboard. The same list works for naming a person or picking an emoji with another trigger character.

## When not to use

In a short plain text field, such as a search box or a comment with no formatting. Not as the only way to insert something, because nothing on the screen shows that the slash works; keep a visible button too.

## Numbers

Starting values tuned by eye. The sources give no numbers.

| Constant | Value | Controls |
|---|---|---|
| `FADE_MS` | 120 | Fade in of the menu; it closes at once |
| `MENU_GAP_PX` | 4 | Space between the line of text and the menu |
| `EDGE_PX` | 16 | How far the menu may reach into the padding of the stage before it opens upwards |

Menu rows are 34 px high, less than the usual 44 px, so that the whole list fits beside any line.

## Reduced motion

The menu appears at once, without the fade. Filtering is instant in both cases.
