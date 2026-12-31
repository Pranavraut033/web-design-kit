---
id: index-scrubber
name: A to Z index scrubber
also_called: index, section index
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/lists-and-tables
originated: Apple=https://patents.google.com/patent/EP2107447B1/en
component: list
behaviour: drag, tap
motion: jump
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

A column of letters sits at the right edge of a list. Tapping a letter jumps to that section. Sliding along the column jumps through sections as the finger moves.

## When to use

Long lists sorted by name, with many sections, such as contacts or artists.

## When not to use

Short lists. Lists not sorted by letter. Rows that have their own controls at the right edge, which the index would cover.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ALPHABET` | A to Z | Letters shown in the index |
| `LETTERS` | 23 letters | Sections that have names. A missing letter jumps to the next section |

## Reduced motion

The list already jumps with no scrolling animation. The pulse on the chosen letter is removed.
