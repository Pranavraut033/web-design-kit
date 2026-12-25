---
id: jump-back-button
name: Jump-back button
also_called: jump-to-latest button, floating arrow button
tier: standard
sources: https://linear.app/changelog/2026-11-12-bring-your-own-key, https://telegram.org/blog/replies-mentions-stickers, https://blog.duolingo.com/new-duolingo-home-screen-design/
component: button
behaviour: scroll, tap
motion: fade, slide
driver: state-transition
platform: any
status: draft
---

## What it does

A chat stays on its newest message while the reader is at the bottom. Scrolling up stops that, so new messages no longer move the text being read. A round arrow button then appears in the corner and counts what has arrived. One press scrolls back to the newest message, the button goes away and the chat follows along again. Scrolling back down by hand does the same.

## When to use

For a chat or a live log, where the newest line is the place people return to. Also for a long path or timeline with one current step.

## When not to use

Not on a short page, where scrolling back takes no effort. Not as a button that is always on screen, because then it says nothing about where the reader is.

## Numbers

All values are tuned by eye. No source listed above states a distance or time. One chat library, not listed above, uses 150 px by default; the demo uses less because its chat box is only 260 px tall.

| Constant | Value | Controls |
|---|---|---|
| `AWAY_PX` | 60 | Distance from the bottom at which following stops and the button appears |
| `JUMP_MS` | 400 | Time of the scroll back to the newest message |
| `MESSAGE_MS` | 2500 | Time between simulated messages |
| `START_MESSAGES` | 10 | Messages in the chat at the start |
| `MAX_MESSAGES` | 40 | Older messages are removed above this number, only while following |
| `MAX_COUNT` | 99 | Unread count at which the simulated messages wait |
| `--show-ms` | 200ms | Fade and slide of the button as it appears |
| `--hide-ms` | 150ms | Fade and slide of the button as it goes |
| `--slide-px` | 12px | Distance the button slides |

## Reduced motion

The jump back is instant and new messages appear without scrolling. The button appears and goes without sliding or fading.
