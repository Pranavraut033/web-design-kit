---
id: split-text-reveal
name: Split-text reveal
also_called: SplitText, masked line reveal
tier: award
sources: https://gsap.com/docs/v3/Plugins/SplitText/
component: heading
behaviour: none
motion: slide, stagger
driver: self-playing
platform: web
status: draft
---

## What it does

A heading is split into lines. Each line slides up from behind a mask, one after another.

## When to use

For a short headline on a landing page, a chapter opener or a slide. It gives the reader an order to read in.

## When not to use

Not for body text or for anything the user needs at once. Do not replay it each time the page is revisited. Split text must still read as one sentence to a screen reader.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `RISE_MS` | 800 | Time for one line to slide into place |
| `STAGGER_MS` | 110 | Delay between one line and the next |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

No slide and no stagger. The whole heading fades in over `FADE_MS`.
