---
id: hover-scale-tint
name: Hover highlight
also_called: wash, hover state, pointer hover effect
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/pointing-devices, https://github.com/pinterest/gestalt/blob/master/packages/gestalt/src/WashAnimated.css, https://raw.githubusercontent.com/pinterest/gestalt/master/packages/gestalt/src/WashAnimated.css
component: button, card
behaviour: hover
motion: scale, tint
driver: state-transition
platform: ios, web
status: draft
---

## What it does

An item has no background at rest. When the pointer enters, a faint wash of colour fades in behind it and grows a little past its edges. The wash stays while the pointer is there and goes at once when it leaves.

Only the wash grows. The item, its text and its neighbours do not move, and clicks go to the item as usual. Keyboard focus shows the same wash with a focus ring.

## When to use

For items that can be pressed but have no visible box, such as picture cards in a grid or plain text buttons in a toolbar. The wash shows which item the pointer is on and that it can be pressed.

## When not to use

Not on things that cannot be pressed, because the wash suggests that they can. Not where items sit closer together than the wash grows, because it would run under the next item.

## Numbers

| Constant | Value | Controls |
|---|---|---|
| `--grow-ms` | 200 ms | Time for the wash to appear and grow. From the stylesheet in `sources` |
| `--grow-ease` | `cubic-bezier(0.31, 1, 0.34, 1)` | Fast start, gentle finish. From the stylesheet in `sources` |
| `--grow-px` | 8 px | How far the wash goes past the item on every side. From the stylesheet in `sources` |
| `--wash-percent` | 6.4% | Strength of the wash. From the stylesheet in `sources`, which uses black; here it is the text colour, so that it also shows on dark |
| `TOUCH_LINGER_MS` | 300 | How long the wash stays after a finger lifts. Tuned by eye |

## Reduced motion

The wash appears at full size at once, with no growth and no fade.
