---
id: avatar-name-tag
name: Name tag on avatar hover
also_called: avatar tooltip
tier: standard
sources: unverified
component: avatar
behaviour: hover
motion: spring
driver: state-transition
platform: web, desktop
status: draft
---

## What it does

A name label springs up over the avatar. It leans a little towards the side of the avatar the pointer is on, and fades out when the pointer leaves.

## When to use

For stacked or small avatars where there is no room to print names, such as who is in a shared file.

## When not to use

When names matter at a glance; print them instead. Not for long details or buttons inside the label.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 300 | Spring pull of the label |
| `DAMPING` | 15 | Spring damping, low enough to overshoot |
| `RISE_PX` | 18 | Distance the label rises |
| `FROM_SCALE` | 0.5 | Size the label grows from |
| `MAX_TILT_DEG` | 14 | Lean at the edge of the avatar |
| `FADE_OUT_MS` | 140 | Exit fade time |

## Reduced motion

The label appears and disappears at once, with no rise, scale or lean.
