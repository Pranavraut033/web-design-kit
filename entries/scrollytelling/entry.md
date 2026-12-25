---
id: scrollytelling
name: Scrollytelling
also_called: scroll story
tier: standard
sources: unverified
popularised: The New York Times=https://nightingaledvs.com/the-past-present-and-future-of-scrollytelling/
component: page
behaviour: scroll
motion: step
driver: scrubbed
platform: web
status: draft
---

## What it does

A graphic stays in place while text steps scroll past it. Each step changes the graphic to match, and scrolling back reverses the change.

## When to use

Explaining data or a process in order, where one picture changes and the words say why.

## When not to use

Reference pages people search or skim. When the steps do not share one graphic. When the story fits in a single chart.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STEP_MS` | 500 | Time the picture takes to change between steps |
| `TRIGGER_RATIO` | 0.7 | A step takes over when its top passes this height, as a share of the screen |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

The graphic changes at once, with no movement between states.
