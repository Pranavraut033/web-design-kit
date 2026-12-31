---
id: typewriter
name: Typewriter
also_called: typing text
tier: award
sources: unverified
component: heading
behaviour: none
motion: type
driver: self-playing
platform: web
status: draft
---

## What it does

Text appears one character at a time behind a caret. It pauses, deletes itself and types the next phrase.

## When to use

To rotate a few short phrases in one headline slot, or to show that text is being written live.

## When not to use

Not for text the user must read to go on, or for long passages. Slow typing makes people wait. A looping heading also distracts from the content near it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `TYPE_MS` | 75 | Time per typed character |
| `DELETE_MS` | 35 | Time per deleted character |
| `PAUSE_MS` | 1600 | How long a finished phrase stays |
| `GAP_MS` | 400 | Empty pause before the next phrase |
| `BLINK_MS` | 1000 | One on and off cycle of the caret |
| `PHRASES` | 3 phrases | The text that is typed |

## Reduced motion

The first phrase is shown in full with a steady caret. Nothing types, deletes or blinks.
