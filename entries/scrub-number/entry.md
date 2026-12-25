---
id: scrub-number
name: Number scrubbing
also_called: scrubby sliders, scrubbing, value ladder
tier: standard
sources: https://help.figma.com/hc/en-us/articles/360039956914-Adjust-alignment-rotation-position-and-dimensions, https://www.manualsdir.com/manuals/753900/adobe-photoshop-cs3.html?page=29, https://planetphotoshop.com/?p=677
component: number field
behaviour: drag
motion: count
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Press on the label of a number field and drag sideways. The number goes up to the right and down to the left, and what it controls changes with it. While holding, move up to go faster or down to go slower. A notice names the current speed. Holding Alt or Option and dragging on the number does the same. The number can still be typed.

## When to use

For numbers that people tune by looking at the result, such as the width of a shape or the angle of a photo. It suits tools with many number fields and little space for sliders.

## When not to use

For numbers that people already know, such as a year of birth or an amount to pay. Not as the only way to change a value, because nothing on the label shows that it can be dragged.

## Numbers

Values are tuned by eye unless the row names a source.

| Constant | Value | Controls |
|---|---|---|
| `PX_PER_STEP` | 1 | Sideways travel in pixels for a change of 1 at normal speed |
| `SPEED_ZONE_PX` | 40 | Up or down travel from one speed to the next |
| `SPEEDS` rate | 2, 1, 0.5, 0.25 | The four speeds, from source 1 |
| `SPEEDS` arrowPx | 44, 34, 26, 20 | Width of the arrow in the notice at each speed |
| `START_SPEED` | 1 | Position in the list of the speed a drag starts with, which is 1x |
| `KEY_STEP` | 1 | Change for one arrow key press. Source 1 gives this for nudging layers |
| `KEY_STEP_SHIFT` | 10 | The same with Shift, also from source 1 |
| `WIDTH_MIN`, `WIDTH_MAX`, `WIDTH_START` | 10, 180, 120 | Limits and first value of the width |
| `HEIGHT_MIN`, `HEIGHT_MAX`, `HEIGHT_START` | 10, 130, 80 | Limits and first value of the height |
| Notice fade | 120 ms | How fast the speed notice appears and disappears, set in the CSS |

## Reduced motion

The notice appears and disappears without a fade. The number and the shape still follow the pointer, because that is the control itself.
