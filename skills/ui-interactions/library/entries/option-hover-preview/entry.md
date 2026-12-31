---
id: option-hover-preview
name: Live preview on hover
also_called: live preview, real-time preview, on-canvas preview
tier: standard
sources: https://patents.google.com/patent/US7827483B2/en, https://www.figma.com/blog/little-big-updates-behind-the-scenes/, https://help.figma.com/hc/en-us/articles/360040667874
originated: Corel=https://patents.google.com/patent/US7827483B2/en
component: menu
behaviour: hover
motion: swap
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

With a menu of options open, moving the pointer onto an option changes the real object on the page to that look. Moving to the next option changes it again, and the menu stays open. Moving off the menu puts the object back as it was.

Only a click keeps a look, and it closes the menu. Escape, Backspace or Delete cancels. Only a kept choice can be undone, because previews are not added to the undo steps. The arrow keys preview too, and Enter keeps. On touch, the first tap on an option previews it and a second tap keeps it.

## When to use

When the names of the options do not tell people what they will get, such as blend modes in a drawing app or fonts in a text editor.

## When not to use

Not when a change is slow to show or affects other people, such as a filter that takes seconds or a setting in a shared live document. Not for options that are clear from their name, such as a language list.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `PREVIEW_DELAY_MS` | 80 | Wait on an option before it previews, so that a quick sweep does not trigger every one. The patent in `sources` has this wait and lets the user set it, but gives no value. Tuned by eye |
| `--tint-ms` | 120 ms | Fade of the highlight on a menu option. Tuned by eye |

## Reduced motion

The look of the object always changes at once, so that stays the same. The highlight on the menu option no longer fades.
