---
id: live-cursors
name: Live cursors
also_called: multiplayer cursors, collaborative cursors, telepointers
tier: standard
sources: https://www.figma.com/blog/multiplayer-editing-in-figma/, https://linear.app/changelog/2023-12-06-editor-improvements, https://help.figma.com/hc/en-us/articles/1500006775761
component: canvas
behaviour: move
motion: follow
driver: gesture-tracked
platform: desktop, web
status: draft
---

## What it does

Other people in the same file show up as pointers with a colour and a name tag. Each one moves by itself while your own pointer stays free. What they select gets an outline in their colour, and what they drag moves on your screen too. When someone leaves, their pointer disappears.

## When to use

On a shared canvas or board where people work at the same moment, such as a floor plan or a planning board. It shows who is looking where, and people can point at things while they talk.

## When not to use

Not on a page that people mostly read alone, where moving pointers distract. Not when viewers expect to be private, such as a form or a survey.

## Numbers

All values are tuned by eye. One of the sources gives a limit of 200 cursors shown at once; the demo has two.

| Constant | Value | Controls |
|---|---|---|
| `SPEED_PX_S` | 260 | How fast a guest's pointer travels |
| `MOVE_MIN_MS` | 220 | Shortest time for any guest move |
| `BEND_PX` | 36 | Range of the sideways curve in a guest's path |
| `PAUSE_MIN_MS` | 350 | Shortest rest between guest moves |
| `PAUSE_MAX_MS` | 1500 | Longest rest between guest moves |
| `WAVE_PX` | 9 | Size of the wave a guest makes to point at something |
| `WAVE_COUNT` | 4 | Number of side-to-side moves in one wave |
| `NUDGE_PX` | 8 | Distance one arrow key press moves a card |

## Reduced motion

Guest pointers and the cards they drag jump to the new place instead of gliding, and guests do not wave. Your own drag still follows your pointer.
