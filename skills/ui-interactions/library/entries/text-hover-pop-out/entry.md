---
id: text-hover-pop-out
name: Text hover pop-out
also_called: image pops out of a word
tier: standard
sources: unverified
component: text
behaviour: hover
motion: pop
driver: state-transition
platform: web
status: draft
---

## What it does

An image pops out of a word when it is pointed at. It overshoots a little, settles at a slight angle, and shrinks back when the pointer leaves.

## When to use

On portfolio, story or marketing pages where a picture adds colour to a word and nothing depends on seeing it.

## When not to use

In dense reading text, forms or tools. Not for information people need, since it is hidden until found.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `IN_MS` | 350 | Pop-out time |
| `OUT_MS` | 150 | Exit time |
| `FROM_SCALE` | 0.3 | Size the picture grows from |
| `RISE_PX` | 20 | Distance the picture travels out of the word |
| `TILT_DEG` | 6 | Final angle, opposite for each word |
| `EDGE_PX` | 8 | Closest the picture gets to the stage edge |

## Reduced motion

The picture fades in and out in 100 ms, with no movement or tilt.
