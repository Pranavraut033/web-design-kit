---
id: margin-insert-button
name: Inline insert button
also_called: plus button, crosshair
tier: product
sources: https://www.tiny.cloud/blog/medium-editor/, https://techcrunch.com/2015/01/28/tumblr-takes-on-medium-with-upgrades-to-its-writing-interface-and-more, https://techcrunch.com/?p=1123643
popularised: Medium=https://techcrunch.com/2015/01/28/tumblr-takes-on-medium-with-upgrades-to-its-writing-interface-and-more
component: editor
behaviour: hover, typing
motion: rotate, slide
driver: state-transition
platform: desktop, web
status: draft
---

## What it does

Pressing Return makes a new empty line, and a plus in a circle appears beside it in the left margin. Pressing the plus opens a small row: photo, video, embed code and new part. Choosing one places it at that line and moves the caret to a new empty line below, where the plus shows again. Typing hides the plus; clearing the line brings it back. A second press, Escape or a click elsewhere closes the row. With a mouse, the plus also shows beside any empty line under the pointer.

The demo opens the row on a click. In an early version, hovering over the plus was enough.

## When to use

In an editor for long texts that sometimes need a picture or a video between two paragraphs, such as an article or a travel report.

## When not to use

In a short message box, where a fixed attach button is easier to find. Not on narrow screens with no margin beside the text; use a bar above the keyboard there.

## Numbers

Starting values tuned by eye. The sources give no numbers. The four choices follow the early version.

| Constant | Value | Controls |
|---|---|---|
| `SHOW_MS` | 140 | Fade in of the plus; it hides at once |
| `TURN_MS` | 200 | Turn of the plus into an x, and the slide of each choice |
| `STAGGER_MS` | 25 | Delay between one choice and the next |
| `SLIDE_PX` | -10 | Where each choice starts, to the left of its place |

## Reduced motion

The plus, the x and the row appear at once in their final place, without fade, turn or slide.
