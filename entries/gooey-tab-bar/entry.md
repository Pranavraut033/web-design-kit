---
id: gooey-tab-bar
name: Gooey tab bar
also_called: liquid tab bar
tier: standard
sources: unverified
component: tab bar
behaviour: tap
motion: merge
driver: state-transition
platform: any
status: draft
---

## What it does

Tapping a tab sends the selection blob towards the new tab while a smaller drop clings to the old one. The neck between them thins and snaps, then the drop follows and merges into the blob.

## When to use

In a playful app with three to five tabs, where the tab bar is part of the character of the product.

## When not to use

Not in dense or serious tools, or where the platform tab bar is expected. The blur filter costs frame time on weak devices.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `HEAD_STIFFNESS` | 260 | Spring pull of the leading circle |
| `HEAD_DAMPING` | 26 | Damping of the leading circle |
| `TAIL_STIFFNESS` | 300 | Spring pull of the trailing circle once it lets go |
| `TAIL_DAMPING` | 28 | Damping of the trailing circle |
| `TAIL_RELEASE_PX` | 10 | How close the leading circle gets to the new tab before the trailing one lets go |
| `RADIUS_PX` | 26 | Blob radius at rest |
| `HEAD_MIN_RADIUS_PX` | 22 | Leading circle radius at full stretch |
| `TAIL_MIN_RADIUS_PX` | 12 | Trailing circle radius at full stretch |
| `NECK_BREAK_PX` | 46 | Distance between the circles at which the neck snaps |
| `STEP_S` | 0.004 | Largest spring sub-step |

## Reduced motion

The blob jumps straight to the new tab with no stretch.
