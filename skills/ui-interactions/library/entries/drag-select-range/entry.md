---
id: drag-select-range
name: Drag to select a range
also_called: none
tier: standard
sources: https://www.airbnb.com/help/article/447, https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/editing-items-in-your-project, https://www.notion.com/help/manage-your-calendars-and-events
component: calendar
behaviour: drag
motion: fill
driver: gesture-tracked
platform: any
status: draft
---

## What it does

Pressing a day and dragging to another selects every day between them, in date order. The fill grows and shrinks live as the pointer moves, forwards or backwards. Moving down one row adds a whole week. Letting go keeps the block selected, ready for an action such as "Mark busy". A new press starts a new range. On touch, a short hold comes first, so a normal swipe still scrolls the page.

## When to use

For picking a block of neighbouring days or cells to change together, such as the nights a room is not free, or the days of a trip.

## When not to use

Not for days that are far apart or not next to each other; let people tap them one by one. Not when the range runs over several months; two date fields are easier.

## Numbers

The sources ask for a tap and hold on touch but give no time. All values are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `DAY_COUNT` | 31 | Days in the month shown |
| `BLANK_COUNT` | 2 | Empty cells before day 1 |
| `HOLD_MS` | 350 | How long a touch must hold before a swipe selects |
| `HOLD_SLOP_PX` | 8 | How far a touch may move during the hold before it counts as a scroll |

The fill of a day fades in over 80 ms, set in the style.

## Reduced motion

Days change colour at once, without the short fade. The selection still follows the pointer.
