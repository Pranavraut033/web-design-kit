---
id: toast-state-change
name: Promise toast
also_called: pending toast, animated toast, loading notification, loading to success toast
tier: standard
sources: https://docs.stripe.com/stripe-apps/components/toast?app-sdk-version=9, https://developers.raycast.com/api-reference/feedback/toast, https://react-hot-toast.com/docs/toast
component: toast
behaviour: none
motion: morph
driver: state-transition
platform: any
status: draft
---

## What it does

Starting a task shows one toast with a spinner and a working message. It stays for as long as the work takes. When the work ends, the same toast changes in place: the spinner becomes a tick or a warning sign and the text changes. Only then does its countdown start. A failed task also gets a Retry button, which closes the toast and starts a new one. Each task has its own toast, so several can run and end in any order.

## When to use

For work that takes a few seconds and does not block the page, such as uploading a photo or exporting a file.

## When not to use

Not for work that ends almost at once; show only the result. Not when the person must wait for the result before going on; show the progress in the page instead.

## Numbers

`SUCCESS_MS` and `ERROR_MS` are the times that the first source above gives for a toast without and with an action. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `WORK_MIN_MS` | 1800 | Shortest simulated upload |
| `WORK_MAX_MS` | 5000 | Longest simulated upload |
| `SUCCESS_MS` | 4000 | How long the success message stays |
| `ERROR_MS` | 6000 | How long the failure message with Retry stays |
| `MOVE_MS` | 220 | Time to rise, move up the stack or fade out |
| `MORPH_MS` | 200 | Time for the icon, text and colour to change |
| `MAX_TOASTS` | 3 | Most toasts at once; a finished one makes room for a new one |
| `STEP_PX` | 60 | Distance between stacked toasts |

## Reduced motion

Toasts fade in 100 ms and do not slide. The spinner stops turning and slowly dims and brightens, because it still has to show that work is going on. The icon fades and the text changes at once.
