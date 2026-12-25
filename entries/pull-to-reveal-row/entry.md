---
id: pull-to-reveal-row
name: Pull down to reveal a hidden row
also_called: none
tier: standard
sources: https://support.spotify.com/us/article/sort-and-filter/, https://telegram.org/blog/archive-and-new-design, https://slack.design/articles/re-designing-slack-on-mobile/
component: list
behaviour: drag
motion: pull, slide
driver: gesture-tracked
platform: android, ios
status: draft
---

## What it does

A list opens with its first item at the top. Pulling down from there uncovers a search row that was hidden above it. Let go past a short distance and the row stays open. Let go too early and it slides back out of sight. Scrolling the list up hides it again. Nothing is loaded or refreshed.

## When to use

For a tool people want now and then but not on every visit, such as a search field above a to-do list. Also for an archive row above a list of conversations.

## When not to use

Not for the main way to search or filter, because nothing on the screen shows that the row is there. Not on a list that already uses the same pull to refresh.

## Numbers

None of the sources states a number. All values are tuned by eye. The spring's stiffness and the rubber-band pull are the collection's defaults.

| Constant | Value | Controls |
|---|---|---|
| `ROW_PX` | 56 | Height of the hidden row |
| `REVEAL_PX` | 28 | Pull needed for the row to stay open on release |
| `HIDE_PX` | 14 | Scroll needed to hide the open row |
| `HIDE_FLICK_PX_PER_S` | 300 | Upward flick speed that hides the row at any distance |
| `SLOP_PX` | 4 | Movement before a press counts as a drag |
| `STRETCH_PX` | 120 | Size used by the rubber-band pull past an end |
| `KEY_STEP_PX` | 48 | Distance one arrow key press scrolls |
| `WHEEL_GAP_MS` | 140 | Pause that ends one wheel or trackpad gesture |
| `STIFFNESS_PER_S2` | 400 | Pull of the spring towards its rest position |
| `DAMPING_PER_S` | 40 | Damping of the spring, high enough not to wobble |
| `FRICTION_PER_S` | 4 | How fast a flick slows down |

## Reduced motion

The list still follows the finger. After release it goes straight to its rest position, with no spring and no coasting.
