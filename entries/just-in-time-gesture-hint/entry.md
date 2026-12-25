---
id: just-in-time-gesture-hint
name: Just-in-time hint
also_called: trainer hint, shortcut trainer, contextual gesture tip
tier: standard
sources: https://linear.app/changelog/2023-05-11-issue-drafts, https://brianlovin.com/app-dissection/instagram-ios, https://github.com/halirutan/IntelliJ-Key-Promoter-X
component: hint
behaviour: tap
motion: fade
driver: state-transition
platform: any
status: draft
---

## What it does

You do something the slow way or the wrong way, and a small hint names the exact key or gesture for that same action. Click a button that has a shortcut: the action happens as normal and the hint shows the key. Tap a button that needs a hold: nothing is recorded and the hint says to press and hold. The hint fades by itself and comes back the next time. Using the key or the hold shows no hint.

## When to use

For shortcuts in a tool people use all day, such as moving through a task list. Also for a button that only works when held, where a tap would otherwise seem broken.

## When not to use

Not for actions people do once a month, because they will not remember the key. Not on hover or on page load; that is an ordinary tooltip or a tour. Never make people close the hint before they can go on, and always give them a way to turn hints off.

## Numbers

All values are tuned by eye. No source listed above gives a display time.

| Constant | Value | Controls |
|---|---|---|
| `HINT_MS` | 4000 | How long the hint stays; each new click starts it again, and it waits while pointed at or focused |
| `FADE_IN_MS` | 180 | Fade in |
| `FADE_OUT_MS` | 150 | Fade out |
| `HOLD_MS` | 300 | How long Record must be held before it starts; anything shorter is a tap |

## Reduced motion

The hint appears and disappears at once, without the fade. It stays on screen for the same time.
