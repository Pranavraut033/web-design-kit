---
id: hover-row-actions
name: Hover actions
also_called: hover-revealed actions
tier: standard
sources: https://www.nngroup.com/articles/contextual-menus-guidelines/, https://linear.app/changelog/2021-08-19-github-secret-scanning, https://slack.com/help/articles/206870317-Use-emoji-reactions
component: list row
behaviour: hover
motion: fade
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

A row shows only its content until the pointer is on it. Then its own small buttons fade in at the right end. They act on that row only, and they go when the pointer leaves. Their space is always reserved, so the text does not move.

The buttons also show when keyboard focus is in the row. On a touch screen, which has no hover, they show all the time.

## When to use

In long lists where every row has the same few actions, such as an inbox or a to-do list. Showing the buttons on every row at once would make the list hard to read.

## When not to use

Not for the main action of a screen, because people may never find it. Not in an app used mostly by touch, where a menu button or a swipe is a better fit.

## Numbers

No source gives numbers for this. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `--fade-ms` | 120 ms | Fade of the buttons, in and out |
| `--action-px` | 44 px | Width and height of each button, and the row height |
| `SNOOZE_MS` | 4000 | How long a snoozed row stays away before it returns |

## Reduced motion

The buttons appear and disappear at once, with no fade.
