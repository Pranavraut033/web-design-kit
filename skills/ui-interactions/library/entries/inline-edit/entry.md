---
id: inline-edit
name: Inline editing
also_called: edit in place, edit-in-place
tier: standard
sources: https://linear.app/changelog/2022-06-09-inline-editing, https://primer.style/product/scenario-patterns/edit/, https://24ways.org/2005/edit-in-place-with-ajax/
component: text
behaviour: tap
motion: swap
driver: state-transition
platform: any
status: draft
---

## What it does

Clicking a text turns it into a field in the same spot, with the same font and size and the cursor in it. Enter saves a single line. In a longer text Enter starts a new line and the Save button saves. Leaving the field also saves. Escape or Cancel brings back the last saved text. Then the field becomes plain text again. If a save fails, the field stays open with what was typed; the demo shows this with an empty title and Enter or Save. Leaving the field with an empty title puts the old title back.

## When to use

For one value that people change now and then while reading it, such as the title of a task or the name of a list.

## When not to use

For several values that must be checked and saved together, such as an address; use a form. Not for text where an accidental change does harm, such as a bank account number.

## Numbers

Starting value tuned by eye. The sources give no numbers.

| Constant | Value | Controls |
|---|---|---|
| `HOVER_MS` | 140 | Fade of the background that hints the text can be edited |

## Reduced motion

The hover background changes at once. The swap between text and field is instant in both cases.
