---
id: progress-button
name: Progress button
also_called: loading button, button with progress
tier: standard
sources: unverified
component: button
behaviour: tap
motion: fill
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping the button starts a task, and the button itself becomes the progress bar. It fills from left to right, shows a percentage, says it is done, then resets.

## When to use

For a task that takes a few seconds, was started by that button and can report how far it has got: upload, export, install, sync.

## When not to use

For anything under about a second, where a progress bar only flickers. When progress cannot be measured, use a spinner instead. For long tasks the user will walk away from, show progress somewhere that stays visible.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `LOAD_MS` | 2400 | Length of the simulated task |
| `DONE_MS` | 1400 | How long "Uploaded" shows before reset |
| `EASE_POWER` | 1.8 | Unevenness of the fill: above 1 starts slow and finishes fast |

## Reduced motion

The fill and percentage stay, because they are the information. Nothing else animates; the hover border changes instantly.
