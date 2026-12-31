---
id: wavy-progress
name: Wavy progress bar
also_called: wavy progress indicator
tier: official
sources: https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/ProgressIndicator.md
originated: Android=https://9to5google.com/2022/04/26/android-13-beta-1-squiggles-media-player/
component: progress bar
behaviour: none
motion: wave
driver: self-playing
platform: android
status: draft
---

## What it does

The filled part of the track is a wave that travels along. The unfilled part is a straight line with a small gap before it and a dot at the far end. The wave flattens near the start and the finish.

## When to use

For a wait that is long enough to watch, such as a download or an upload, in an app with an expressive style.

## When not to use

In dense tables or settings screens, where a moving line distracts. Not for very short or very thin bars, where the wave cannot be read.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `FILL_MS` | 7000 | Time to fill from empty |
| `HOLD_FULL_MS` | 1200 | Time the full bar shows before it restarts |
| `AMPLITUDE_PX` | 3.5 | Height of the wave from its middle |
| `WAVELENGTH_PX` | 32 | Length of one wave |
| `WAVE_PX_PER_S` | 32 | Speed at which the wave travels |
| `GAP_PX` | 8 | Gap between the wave and the unfilled line |
| `RAMP_RATIO` | 0.1 | Share of progress over which the wave grows or flattens |
| `WIDTH_PX` | 280 | Width of the drawing |
| `MID_PX` | 12 | Vertical centre of the line |
| `CAP_PX` | 2 | Room for the round line end |

## Reduced motion

The filled part is a straight, still line. The bar and the percentage still advance.
