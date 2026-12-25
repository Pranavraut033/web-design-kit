---
id: hover-resize-handles
name: Image resize handles
also_called: side handles, resize guides
tier: standard
sources: https://linear.app/changelog/2023-09-28-resize-images, https://www.notion.com/help/images-files-and-media
component: image
behaviour: hover, drag
motion: fade, resize
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

At rest the picture is plain. Point at it and a slim handle fades in on its left and right edges. Drag either one away from the picture to make it bigger, or towards it to make it smaller. The width changes live, the height keeps the proportion, and the picture stays centred. It stops at the width of the text and at a smallest size. The size stays when you let go. On a touch screen, tap the picture to show the handles.

## When to use

For pictures inside a document or a long description, where the writer decides how much room each one gets. Also for other embedded blocks with a fixed shape, such as a video.

## When not to use

When the layout decides the picture size, as in a photo grid. Not when exact sizes matter, as in a print layout; give a number field there.

## Numbers

All values are tuned by eye. The sources state none.

| Constant | Value | Controls |
|---|---|---|
| `MIN_PX` | 110 | Smallest width of the picture. The largest is the width of the text |
| `START_SHARE` | 0.7 | Starting width as a share of the text width |
| `KEY_STEP_PX` | 10 | Width change for one arrow key press |
| `--fade-ms` | 140 | Time for the handles to fade in and out |
| `--grab-px` | 24 | Width of the area that can be grabbed at each edge; 44 on touch screens |

## Reduced motion

The handles appear and disappear at once. The picture only moves with the pointer or a key press, so resizing is the same.
