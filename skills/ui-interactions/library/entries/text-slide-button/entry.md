---
id: text-slide-button
name: Text slide button
also_called: text swap hover, rolling text button, slide-up label
tier: award
sources: unverified
component: button
behaviour: hover
motion: slide
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

On hover or keyboard focus the label slides up out of the button while an identical copy slides in from below. It can move as one piece or letter by letter.

## When to use

For a few prominent buttons or menu links on a marketing or portfolio site, where a bit of character helps.

## When not to use

On busy product screens or long lists of links, where repeated movement distracts. Avoid the letter version for long labels or scripts whose letters join.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `--slide-ms` | 350ms | Time for the label to slide, with `cubic-bezier(0.2, 0, 0, 1)` |
| `--stagger-ms` | 18ms | Extra delay for each following letter |
| `--press-ms` | 140ms | Time to shrink on press |
| `--press-scale` | 0.97 | Shrink while pressed |

## Reduced motion

Nothing slides or shrinks. The label changes colour on hover and focus instead.
