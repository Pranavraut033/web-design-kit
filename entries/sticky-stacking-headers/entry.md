---
id: sticky-stacking-headers
name: Sticky stacking headers
also_called: sticky section headers
tier: standard
sources: unverified
component: list
behaviour: scroll
motion: pin
driver: scrubbed
platform: any
status: draft
---

## What it does

Each section header sticks to the top of the list while its section scrolls under it. The next header pushes it out and takes its place.

## When to use

Long grouped lists: contacts by letter, messages by day, settings by group. It keeps the reader oriented.

## When not to use

Short lists, or groups of one or two rows. Tall headers that eat a large part of a small screen.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `PIN_TOLERANCE_PX` | 1 | How close to the top a header counts as pinned |
| `FLING_TAU_MS` | 325 | How long a mouse fling coasts before slowing to about a third of its speed |
| `VELOCITY_WINDOW_MS` | 80 | How much recent mouse movement sets the fling speed |

## Reduced motion

Pinning stays, because it moves only with the user's own scroll. The colour change of the pinned header is instant.
