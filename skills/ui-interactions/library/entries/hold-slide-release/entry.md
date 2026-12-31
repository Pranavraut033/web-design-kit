---
id: hold-slide-release
name: Press, slide and release
also_called: hold and slide, long-press options, pop-up menu
tier: standard
sources: https://telegram.org/blog/group-calls-made-easy, https://manual.raycast.com/ios/keyboard, https://discmaster.textfiles.com/file/31918/Apple Developer Reference Library (December 1999) (Disk 2).iso/pc/technical publications/mac/higos8guide/thig-14.html?html=true
component: picker
behaviour: hold, drag
motion: highlight
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Holding a button opens a short list of options next to it. Without lifting, you slide onto an option and it lights up. Lifting picks the lit option and closes the list. Lifting anywhere else picks nothing. A short tap does the button's normal action and never opens the list. Every press starts again from nothing.

This demo uses the touch form, with a hold time. In older desktop menus the list opened as soon as the mouse button went down.

## When to use

A share button where a tap copies the link and a hold sends it straight to a recent person. A keyboard key that holds a few accented letters.

## When not to use

As the only way to reach an option, because nothing on screen shows that a hold does more. For long lists that need scrolling, because the finger is already busy.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 300 | Hold time before the options open. The fast setting in the keyboard manual, which also gives 450 as default and 250 as faster |
| `PRESS_SCALE` | 0.97 | Shrink of the button while pressed. Tuned by eye |
| `--open-ms` | 120ms | Fade and rise of the options. Tuned by eye |
| `--rise-px` | 6px | How far the options rise as they open. Tuned by eye |

## Reduced motion

The options appear at once, with no rise, and the button does not shrink. The highlight still follows the finger.
