---
id: count-up
name: Count-up
also_called: animated counter
tier: standard
sources: unverified
component: number
behaviour: scroll, none
motion: count
driver: self-playing
platform: web
status: draft
---

## What it does

When it comes into view, a number runs from zero to its final value. It starts fast and slows as it arrives.

## When to use

For a few headline figures on a landing page, a summary or a year-in-review screen, seen once.

## When not to use

For numbers people need to read or compare right away, such as prices and balances. Not on every visit to a screen used all day.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DURATION_MS` | 1600 | Time from zero to the final value |
| `EASE_POWER` | 3 | How strongly the count slows near the end |
| `VISIBLE_SHARE` | 0.5 | Share of the demo that must be on screen before it starts |

## Reduced motion

The final values show at once. Screen readers always get the final value.
