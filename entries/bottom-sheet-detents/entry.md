---
id: bottom-sheet-detents
name: Bottom sheet with detents
also_called: bottom sheet snap points, resizable sheet, draggable sheet
tier: official
sources: https://developer.apple.com/design/human-interface-guidelines/sheets, https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/BottomSheet.md, https://www.nngroup.com/articles/bottom-sheet/
component: sheet
behaviour: drag
motion: spring
driver: gesture-tracked
platform: ios, android
status: draft
---

## What it does

A panel slides up from the bottom and can be dragged between a few fixed heights: closed, half and nearly full. On release it springs to the height the flick was heading for.

## When to use

For extra content or actions that belong to the screen behind, where the person decides how much room it needs: map results, a music queue, filters.

## When not to use

For a short yes or no question, use a dialog. For long work such as a form with many fields, use a full page. On wide desktop screens a side panel usually fits better.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `MEDIUM_FRACTION` | 0.5 | Medium detent as a share of the frame height |
| `LARGE_FRACTION` | 0.92 | Large detent as a share of the frame height |
| `STIFFNESS` | 300 | Spring pull toward the detent |
| `DAMPING` | 30 | How fast the spring settles |
| `PROJECTION_MS` | 150 | How far ahead the release velocity is projected |
| `RUBBER_FACTOR` | 0.55 | Resistance when pulling above large |
| `SCRIM_MAX` | 0.4 | Darkest scrim opacity |
| `SLOP_PX` | 4 | Movement before a press counts as a drag |
| `STALE_MS` | 100 | Pause before release after which velocity counts as zero |
| `--frame-w-px` | 340px | Width of the phone frame |
| `--frame-h-px` | 520px | Height of the phone frame |
| `--fade-ms` | 150ms | Scrim fade under reduced motion |

## Reduced motion

The sheet jumps between detents with no spring, and the scrim fades in 150 ms. Dragging still follows the finger.
