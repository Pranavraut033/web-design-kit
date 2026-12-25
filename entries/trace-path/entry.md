---
id: trace-path
name: Guided tracing
also_called: letter tracing, character tracing
tier: standard
sources: https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_duolingo_method_2023.pdf, https://blog.duolingo.com/learning-other-writing-systems, https://blog.duolingo.com/learning-to-read-japanese-characters
component: path
behaviour: drag
motion: stroke fill
driver: gesture-tracked
platform: any
status: draft
---

## What it does

A whole character shows in pale grey. The current stroke has a dashed guide and a round arrow at its start. Pull the arrow along the guide and solid ink fills in behind it. Leave the path or go backwards and the ink waits. Lift early and the ink stays, so you can go on from the arrow. At the end of a stroke the next guide appears. After the last stroke the Check button becomes active.

## When to use

For teaching how to write a letter or character, where the order and direction of the strokes matter. Also for a simple drawing lesson that goes line by line.

## When not to use

Not for signatures or free drawing, where there is no right path. Not as a test of memory, because the guide gives the answer.

## Numbers

The sources state no numbers. Every value here is tuned by eye. Units are drawing units; the character is 200 wide and shows at 220 px.

| Constant | Value | Controls |
|---|---|---|
| `START_UNITS` | 28 | How close to the arrow a press must be |
| `PATH_UNITS` | 24 | How far the finger may stray from the path |
| `AHEAD_UNITS` | 10 | How far the ink may look ahead at each step, which stops shortcuts |
| `STEP_UNITS` | 3 | Step used to follow a fast finger |
| `SNAP_UNITS` | 8 | Distance from the end at which the stroke completes |
| `KEY_UNITS_S` | 90 | Speed of the ink while the arrow key is held |
| `--pulse-ms` | 260ms | Pulse of a finished stroke |
| `--nudge-ms` | 320ms | Pulse of the arrow after a press in the wrong place |

## Reduced motion

The ink still follows the finger, because it shows progress. The pulse of a finished stroke and the pulse of the arrow are removed.
