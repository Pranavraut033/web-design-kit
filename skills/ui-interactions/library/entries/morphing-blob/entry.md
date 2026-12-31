---
id: morphing-blob
name: Morphing blob
also_called: organic blob
tier: award
sources: unverified
component: shape
behaviour: none
motion: morph
driver: self-playing
platform: web
status: draft
---

## What it does

A soft round shape keeps changing its outline, slowly and without ever repeating in an obvious way.

## When to use

As a quiet living backdrop for a picture, a voice assistant orb or a landing page hero.

## When not to use

Next to text that needs attention, or where it could be read as a loading or recording signal when nothing is happening. Give a way to pause it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `POINTS` | 8 | Control points around the outline |
| `RADIUS_PX` | 96 | Average radius |
| `WOBBLE` | 0.13 | Largest change in radius, as a share |
| `PERIOD_MS` | 5200 | Main wobble cycle |
| `TURN_MS` | 40000 | One slow turn of the gradient |

## Reduced motion

One still blob shape is drawn. Nothing moves and the pause button is hidden.
