---
id: spinner-in-button
name: Loading button
also_called: pending button, button loading state, built-in loading indicator
tier: standard
sources: https://docs.stripe.com/stripe-apps/patterns/loading, https://vercel.com/geist/button, https://primer.style/product/components/button/
component: button
behaviour: tap
motion: spin
driver: state-transition
platform: any
status: draft
---

## What it does

Pressing the button starts a task and shows a spinner inside the button at once. If the button has an icon, the spinner takes the icon's place and the label stays. If it has no icon, the spinner takes the middle in place of the label. The button keeps its size and its focus, and further presses do nothing. When the task ends the button returns to normal and can be used again. If the task failed, an error shows beside it. A started task cannot be cancelled from the button.

## When to use

For a press that starts a short task the person waits for, such as saving a form or uploading a file. It also stops the same thing being sent twice.

## When not to use

Not for long work that can go on in the background; use a toast or a progress bar. Not for actions that finish at once, such as switching a setting, where the spinner would only flash.

## Numbers

No source states a timing for buttons. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `WORK_MS` | 2200 | Length of the simulated task |
| `DONE_MS` | 2000 | How long the success word stays beside the button |
| `SPIN_MS` | 800 | Time for one turn of the spinner |
| `PRESS_SCALE` | 0.97 | Shrink while pressed |

## Reduced motion

The spinner stops turning and slowly dims and brightens, because it still has to show that work is going on. The press shrink is removed.
