---
id: streaming-text
name: Word-by-word text reveal
also_called: streaming text
tier: standard
sources: unverified
component: text block
behaviour: none
motion: fade
driver: self-playing
platform: any
status: draft
---

## What it does

An answer appears a word or a few words at a time, each group fading in.

## When to use

For generated answers that arrive in parts, so the reader can start before the end.

## When not to use

For text that is already complete, such as articles, errors or labels. A slow reveal only delays reading.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `START_DELAY_MS` | 500 | Wait before the first words |
| `CHUNK_MS` | 120 | Time between groups of words |
| `CHUNK_WORDS` | 2 | Words in each group |
| `FADE_MS` | 150 | Fade-in time of a group |
| `VISIBLE_SHARE` | 0.5 | Share of the demo that must be on screen before it starts |

## Reduced motion

The whole answer shows at once, with no fade. Screen readers get the answer once, when it is complete.
