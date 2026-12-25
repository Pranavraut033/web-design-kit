---
id: glass-lensing
name: Glass that bends what is behind it
also_called: Liquid Glass lensing and materialize
tier: official
sources: https://developer.apple.com/videos/play/wwdc2025/219/
originated: Apple=https://developer.apple.com/videos/play/wwdc2025/219/
component: bar, panel
behaviour: tap, drag
motion: refract
driver: state-transition
platform: any
status: draft
---

## What it does

A glass surface bends the content behind it, most strongly at its edges. It appears by increasing the bend from nothing, and leaves by flattening out, instead of cross-fading.

## When to use

On platforms that already use this material, for floating bars and panels over rich content.

## When not to use

Not behind long text that must stay easy to read, and not on top of another glass surface. Do not rebuild it if the system material already does it.

## Numbers

Starting values tuned by eye. None is taken from a platform source unless its row says so.

| Constant | Value | Controls |
|---|---|---|
| `SCENE_W_PX` | 240 | Width of the picture |
| `SCENE_H_PX` | 260 | Height of the picture |
| `PANEL_W_PX` | 180 | Width of the glass panel |
| `PANEL_H_PX` | 84 | Height of the glass panel |
| `RADIUS_PX` | 30 | Corner radius of the panel |
| `RIM_PX` | 22 | Width of the edge band that bends |
| `BEND_PX` | 10 | Largest shift of the content at the edge |
| `MAGNIFY_RATIO` | 0.08 | Slight zoom across the panel |
| `APPEAR_MS` | 450 | Time for the bend to build up |
| `HIDE_MS` | 300 | Time for the bend to flatten |
| `FADE_MS` | 150 | Fade time under reduced motion |

## Reduced motion

The panel does not build up its bend. It fades in or out fully formed in 150 ms.
