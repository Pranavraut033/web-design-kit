---
id: pull-down-to-dismiss
name: Pull down to dismiss
also_called: swipe down to close
tier: official
sources: https://developer.apple.com/videos/play/wwdc2019/224/
component: sheet, photo
behaviour: drag
motion: follow, spring
driver: gesture-tracked
platform: ios
status: draft
---

## What it does

Pulling the surface down moves it with the finger and fades the dimming behind it. A long pull or a downward flick closes it. Releasing early springs it back.

## When to use

For temporary surfaces over other content: photo viewers, modal sheets, now-playing screens.

## When not to use

When closing would lose unsaved input. Keep a visible close button as well, because the gesture is hidden.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `DISMISS_FRACTION` | 0.35 | Share of the height that closes on release |
| `FLICK_PX_PER_MS` | 0.5 | Speed that decides by direction instead |
| `VELOCITY_WINDOW_MS` | 80 | Recent movement used to measure speed |
| `RUBBER_FACTOR` | 0.55 | Resistance when pulled upward |
| `SCRIM_MAX_RATIO` | 0.4 | Darkness behind the open surface |
| `UNDER_SCALE_RATIO` | 0.93 | Size of the screen behind while open |
| `SLOP_PX` | 4 | Movement before a press becomes a drag |
| `FADE_MS` | 150 | Fade used with reduced motion |
| `STIFFNESS` | 300 | Spring pull toward rest |
| `DAMPING` | 32 | Spring braking |
| `SUBSTEP_MS` | 4 | Largest spring time step |
| `MAX_FRAME_MS` | 64 | Most time one frame may advance the spring |

## Reduced motion

Opening and closing are a short fade, and the screen behind does not scale. A drag is still followed.
