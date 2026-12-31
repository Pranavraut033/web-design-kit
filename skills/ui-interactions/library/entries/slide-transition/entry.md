---
id: slide-transition
name: Push and slide transition
also_called: push, move, slide, activity slide
tier: official
sources: https://developer.apple.com/documentation/swiftui/transition, https://developer.android.com/develop/ui/views/animations/transitions/start-activity
component: screen, view
behaviour: tap
motion: slide
driver: state-transition
platform: any
status: draft
---

## What it does

A new view slides in from the right while the old one slides out to the left. Going back runs the same movement in reverse.

## When to use

Moving one level deeper in a hierarchy, such as from a list to an item. The direction tells people where they are and how to get back.

## When not to use

Not between sibling tabs that have no order, and not for a task that interrupts and then returns. Use a cover or a sheet for that.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SLIDE_MS` | 350 | Time for one push or pop |
| `FADE_MS` | 150 | Cross-fade time under reduced motion |

## Reduced motion

The screens do not move. The new screen cross-fades in.
