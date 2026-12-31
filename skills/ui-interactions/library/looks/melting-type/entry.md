---
id: melting-type
name: Melting type
kind: look
technique: liquid metal from Paper Shaders on a letter drawn in the browser
library: "@paper-design/shaders, Apache-2.0, https://github.com/paper-design/shaders"
weight: 12 KB gzip of code; the font comes on top
status: draft
---

## What it does

A cast metal letter stands still. Press and hold: it takes heat and the metal starts to run. Let go and it slows and sets. "Keep it hot" does the same without holding. Four letters to choose from; a fresh one is still warm.

## When to use

A foundry, a jeweller, a type maker, a brand whose mark is one strong shape. As the main picture, once.

## When not to use

Whole words or thin logos: the effect needs broad strokes. Not where the mark must keep its exact brand colour. Not as decoration for a product that has nothing to do with metal; chrome letters are a fashion.

## Numbers

Tuned by eye, at the top of the script.

| Constant | Value | Controls |
|---|---|---|
| `HEAT_PER_S` / `COOL_PER_S` | 1.9 / 0.55 | Melts fast, sets slowly. Cooling speeds up towards the end |
| `SET_AT` | 0.04 | Below this it is solid and drawing stops |
| `RUN_SPEED` | 1.5 | Speed of the flow when fully hot |
| `FACE` | cold and hot values | Distortion .03 to .34, stripes 2.4 to 3.4, colour fringe .05 to .35 |

## Simpler version

The plain letter in one colour, or a still of the metal one.

## Reduced motion

Nothing flows. Holding, or "Keep it hot", swaps the picture for the hot one at once.

## Without WebGL or script

The plain letter in the same place. The controls and the sentence about pressing are gone.

## What it costs

60 pictures a second while hot, none once set. Measured in headless Chrome on a Mac, 31 December 2026.

## Not checked

Safari, Firefox, a real phone, a weak graphics chip, a screen reader. The words on the page about lead alloy are general knowledge, not checked against a source.
