---
id: search-scope
name: Scoped search
also_called: tab to search, keyword mode, nested items, sub-page
tier: standard
sources: https://vercel.com/geist/command-menu, https://docs.github.com/en/get-started/accessibility/github-command-palette, https://github.com/pacocoursey/cmdk
component: command palette
behaviour: typing, key press
motion: slide
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Choosing an item in a search menu narrows the search to what is inside that item. The field empties, and the current place is named above it and in its placeholder. Backspace deletes text as usual. In an empty field it goes back one level, and the earlier search text is still there. At the top level it does nothing. Escape closes the menu.

## When to use

For a command menu with more items than fit in one flat list, such as trips that each hold bookings and lists. One source suggests sub-pages from roughly 30 items.

## When not to use

For a short list, where one flat search is quicker. Not when people do not know which group holds the thing they want; search everything at once instead.

## Numbers

All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `SLIDE_MS` | 200 | Time for the new list to slide in |
| `SLIDE_PX` | 24 | How far the list slides, from the right going in and from the left going back |
| `FADE_MS` | 100 | Fade used instead of the slide with reduced motion |

## Reduced motion

The list does not slide. The new list fades in within 100 ms.
