---
id: cover-vertical
name: Cover from below
also_called: cover vertical
tier: official
sources: https://developer.apple.com/documentation/uikit/uiviewcontroller/transition
component: screen
behaviour: tap
motion: slide
driver: state-transition
platform: ios
status: draft
---

## What it does

A new screen slides up from the bottom edge and covers the current one. The current screen stays still. Closing slides the new screen back down.

## When to use

For a separate task that starts and ends on its own, such as writing a message or signing in. The person finishes or cancels before going back.

## When not to use

Not for going one level deeper in a list; use a push. Not for a small choice; a sheet or menu keeps the context visible.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `COVER_MS` | 420 | Time to slide up or down |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

The new screen does not move. It fades in and out.
