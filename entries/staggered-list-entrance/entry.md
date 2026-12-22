---
id: staggered-list-entrance
name: Staggered list entrance
also_called: choreography: staggering, cascade
tier: official
sources: https://fluent2.microsoft.design/motion
component: list
behaviour: none
motion: slide, fade
driver: state-transition
platform: any
status: draft
---

## What it does

The rows of a list enter one after another. Each rises a little and fades in, a short moment after the row above it.

## When to use

When a short list or a set of cards first appears, to lead the eye from top to bottom.

## When not to use

Long lists, lists that reload often, or rows added by scrolling. The delay adds up and people end up waiting.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `ENTER_MS` | 300 | Time for one row to enter |
| `STAGGER_MS` | 60 | Delay between one row and the next |
| `RISE_PX` | 24 | Distance each row travels up |
| `FADE_MS` | 150 | Fade used under reduced motion |
| `EASE` | `cubic-bezier(0.2, 0, 0, 1)` | Easing of each row |

## Reduced motion

All rows fade in together over 150 ms. There is no travel and no stagger.
