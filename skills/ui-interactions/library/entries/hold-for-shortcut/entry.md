---
id: hold-for-shortcut
name: Press-and-hold shortcut
also_called: press and hold
tier: standard
sources: https://brianlovin.com/app-dissection/instagram-ios, https://slack.com/help/articles/226410907-View-all-your-unread-messages
component: button
behaviour: tap, hold
motion: highlight
driver: state-transition
platform: any
status: draft
---

## What it does

One button does two related things. A tap does its normal job: here it opens the search page, and typing needs one more tap on the field. Holding the same button goes straight to the field, ready to type. The hold acts once, while the finger is still down, and letting go then does nothing more. Letting go early is a normal tap. Sliding off the button before the time is up cancels both. There is no menu.

## When to use

For a button people press many times a day that has one obvious next step: hold search to start typing, or hold "mark as read" to mark everything. The hold should lead further along the same path as the tap.

## When not to use

Not as the only way to reach something, because nothing on the screen shows that the hold exists. Not when there are several possible next steps; a menu on hold fits that better.

## Numbers

No source gives any numbers. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `HOLD_MS` | 500 | Press time before the shortcut acts, and the time the ring takes to fill |
| `PRESS_SCALE` | 0.9 | Shrink of the icon while pressed |

## Reduced motion

The icon does not shrink. The ring still fills, because it shows how long to hold. Pages change at once in both cases.
