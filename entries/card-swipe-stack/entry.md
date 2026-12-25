---
id: card-swipe-stack
name: Card swipe stack
also_called: swipeable cards, card stack, swipe to dismiss cards
tier: standard
sources: unverified
popularised: Tinder=https://www.cnbc.com/2017/01/06/how-a-tinder-founder-came-up-with-swiping-and-changed-dating-forever.html
component: card
behaviour: swipe
motion: spring
driver: gesture-tracked
platform: any
status: draft
---

## What it does

The top card of a stack follows the finger and tilts. Thrown far or fast enough it flies away and the cards behind step forward. Otherwise it springs back.

## When to use

For judging items one at a time with a yes or no answer, such as suggestions, photos or flash cards.

## When not to use

When people need to compare items, go back freely or see the whole list. Not for choices that are hard to undo.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `VISIBLE_COUNT` | 3 | Cards showing in the stack |
| `SCALE_STEP_RATIO` | 0.05 | How much smaller each card behind is |
| `OFFSET_STEP_PX` | 10 | How much lower each card behind sits |
| `MAX_ROTATE_DEG` | 15 | Tilt at one card width |
| `THRESHOLD_PX` | 110 | Sideways distance that throws the card |
| `FLICK_PX_PER_MS` | 0.6 | Sideways speed that throws the card |
| `MIN_EXIT_PX_PER_MS` | 1 | Slowest a thrown card leaves |
| `THROW_PX_PER_MS` | 1.2 | Speed of a throw from the buttons |
| `VELOCITY_WINDOW_MS` | 80 | Movement history used for release speed |
| `STIFFNESS` | 300 | Return spring strength |
| `DAMPING` | 20 | Return spring damping |
| `FADE_MS` | 150 | Fade with reduced motion |

## Reduced motion

A thrown card fades out where it is instead of flying, and a card let go early returns at once.
