---
id: reactive-mascot
name: Reactive mascot
also_called: character that follows input
tier: standard
sources: unverified
component: illustration
behaviour: typing, hover
motion: keyframes
driver: state-transition
platform: any
status: draft
---

## What it does

A drawn character watches what the user does. Its eyes follow the pointer and the text cursor. It covers its eyes for a password, hops on success and shakes its head on a mistake.

## When to use

On small, rare screens where a friendly moment helps: sign in, sign up, onboarding, an empty first run.

## When not to use

On screens people use all day, or for serious topics such as payments failing or health data. The character must never be the only way an error is shown.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `STIFFNESS` | 260 | Spring pulling eyes, head and hands |
| `DAMPING` | 22 | Spring damping |
| `MAX_PUPIL_PX` | 6 | Furthest a pupil moves from centre |
| `HEAD_SHIFT_PX` | 5 | Furthest the face slides toward the target |
| `LOOK_RANGE_PX` | 140 | Distance at which the pupils reach full travel |
| `HANDS_RISE_PX` | 62 | How far the hands travel to cover the eyes |
| `HOP_PX` | 16 | Height of the success hop |
| `SHAKE_DEG` | 9 | Widest tilt of the head shake |
| `REACT_MS` | 700 | Length of the hop or head shake |
| `BLINK_EVERY_MS` | 3600 | Time between blinks |
| `BLINK_MS` | 140 | Length of a blink |

## Reduced motion

The eyes still point at the field, but jump there with no spring. The hands appear and disappear with no travel. There is no hop or head shake; the mouth and the message carry the result.
