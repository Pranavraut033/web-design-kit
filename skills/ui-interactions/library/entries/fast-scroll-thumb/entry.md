---
id: fast-scroll-thumb
name: Fast-scroll thumb with letter bubble
also_called: fast scroller
tier: standard
sources: unverified
component: scrollbar
behaviour: drag
motion: follow
driver: gesture-tracked
platform: android
status: draft
---

## What it does

A scroll thumb appears at the edge of a long list. Dragging it jumps through the whole list. A bubble beside it shows the letter of the rows level with the thumb.

## When to use

Long sorted lists: contacts, songs, files. The bubble only helps if the list is sorted by something short to read, like a letter or a month.

## When not to use

Short lists, or lists with no order. Feeds that load more as you go, because the thumb has no stable end.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HIDE_MS` | 1500 | Idle time before the thumb fades out |
| `TRACK_PAD_PX` | 4 | Gap above and below the thumb track |
| `KEY_STEP_RATIO` | 0.05 | Share of the list moved per arrow key press |
| `LETTERS` | 23 letters | Sections in the demo list |

## Reduced motion

The thumb and bubble appear and disappear at once, with no fade or scale. The thumb still follows the finger.
