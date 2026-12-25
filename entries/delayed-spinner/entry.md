---
id: delayed-spinner
name: Delayed loading indicator
also_called: spinner delay, spin delay, showDelay and minHideDelay, minimum-duration spinner
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/ProgressIndicator.md, https://www.figma.com/blog/little-big-updates-dispatches-from-quality-week/, https://gestalt.pinterest.systems/v1/web/spinner/
component: indicator
behaviour: none
motion: fade
driver: state-transition
platform: android
status: draft
---

## What it does

Starting a load also starts a short hidden wait. If the content arrives before the wait ends, it simply appears and no spinner is drawn. If the wait ends first, a spinner appears where the content will be and stays until the content arrives. Every new load starts the wait again, and cancelling a load clears it. The demo draws the hidden wait as a bar so that the difference can be seen.

## When to use

For loads that are often fast but sometimes slow, such as opening a recipe or switching a tab. Fast loads then feel instant, without a flash.

## When not to use

Not for work that is always slow, such as exporting a video; show progress at once. Not inside a button that was just pressed, where the person needs an answer straight away.

## Numbers

`WAIT_MS` is the default wait in the third source above. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `WAIT_MS` | 300 | Hidden wait before a spinner may appear |
| `FAST_MS` | 200 | Length of the simulated fast load |
| `SLOW_MS` | 2000 | Length of the simulated slow load |
| `FADE_MS` | 120 | Fade-in of the spinner, after the wait |

## Reduced motion

The spinner appears without a fade. It stops turning and slowly dims and brightens, because it still has to show that work is going on. The wait and its bar stay the same.
