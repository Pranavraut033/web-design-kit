---
id: animated-state-icon
name: Icon that follows its state
also_called: animated icon, Lottie or Rive icon, state-reflecting sidebar icon
tier: official
sources: https://learn.microsoft.com/en-us/windows/apps/design/motion
component: icon
behaviour: hover, tap
motion: keyframes
driver: state-transition
platform: any
status: draft
---

## What it does

A small vector icon plays a short move that matches the control's new state. The bell swings when turned on and gets a slash when muted. The lock's shackle drops shut. The sync arrows turn while syncing, then become a check.

## When to use

On toggles and status buttons where the change should be noticed and understood: mute, lock, sync, favourite, settings.

## When not to use

When many icons would move at once, or for decoration with no state behind it. Do not rely on the move alone; the resting icon must show the state too.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SWING_MS` | 700 | Bell swing length |
| `SWING_DEG` | 22 | First bell swing angle |
| `LOCK_MS` | 320 | Shackle open or close |
| `SLASH_MS` | 220 | Slash and check drawing on |
| `HOVER_DEG` | 30 | Gear turn on hover |
| `SPIN_MS` | 600 | Gear spin after a tap |
| `SYNC_MS` | 1800 | How long the fake sync lasts |
| `SYNC_TURN_MS` | 900 | One turn of the sync arrows |
| `DONE_MS` | 1200 | How long the check stays |

## Reduced motion

Each icon switches straight to its new resting shape. Nothing swings, spins or draws. Sync still shows the arrows, then the check.
