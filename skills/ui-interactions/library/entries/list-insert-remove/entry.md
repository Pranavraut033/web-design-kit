---
id: list-insert-remove
name: List insert and remove
also_called: add and delete theme transition
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/develop/motion/xaml-animation
component: list
behaviour: tap
motion: expand, collapse
driver: state-transition
platform: any
status: draft
---

## What it does

Adding an item opens a space and the new row fades into it. Removing an item fades the row out, then the rows below move up to close the gap.

## When to use

Lists the user edits: to-do items, a cart, recipients, filters. The movement shows where the new item went and which one left.

## When not to use

When many rows change at once, such as a refresh or a new search. Swap the content or fade it instead.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `INSERT_MS` | 300 | Time to add a row |
| `REMOVE_MS` | 250 | Time to remove a row |
| `FADE_SPLIT_RATIO` | 0.4 | Share of the time spent fading. The size change gets the rest |
| `FADE_MS` | 150 | Fade in used under reduced motion |
| `MAX_ROWS` | 5 | Most rows the demo holds |
| `EASE` | `cubic-bezier(0.2, 0, 0, 1)` | Easing of the size change. The fade is linear |
| `NAMES` | 8 names | Text used for new rows |

## Reduced motion

Rows move at once with no sliding. A new row fades in over 150 ms. A removed row disappears.
