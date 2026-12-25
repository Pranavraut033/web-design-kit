---
id: placeholder-to-live
name: Placeholder crossfade
also_called: placeholder, SVG placeholder
tier: standard
sources: https://blog.github.com/engineering/engineering-principles/how-we-built-the-github-globe/, https://basement.studio/post/shipping-ship-behind-the-particle-shader-effect-for-vercels-conf
component: canvas
behaviour: none
motion: crossfade
driver: state-transition
platform: web
status: draft
---

## What it does

A light drawing of the subject is on the page from the first moment. The heavy live scene loads and draws its first frame out of sight. As soon as that frame is ready, the scene fades in over the drawing while both grow slightly, in the same place and at the same size. The scene then keeps moving and can be turned by hand. This happens once per page load. If the scene never loads, the drawing stays.

## When to use

For a heavy scene in a visible place, such as a 3D globe at the top of a page or a product model that takes seconds to load.

## When not to use

Not for a scene that is ready almost at once; the swap would only be a flicker. Not when the drawing cannot match the scene in shape, place and colour, because the change would show as a jump.

## Numbers

`SWAP_MS` and its `ease` curve come from the first source above. `SCALE_FROM` comes from earlier notes on the same page and was not confirmed again. The rest are tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `LOAD_MS` | 1800 | Simulated loading time |
| `SWAP_MS` | 600 | Length of the crossfade and the growth |
| `SCALE_FROM` | 0.8 | Size of the drawing before the swap; it grows to 1 |
| `SIZE_PX` | 220 | Width and height of the scene |
| `RADIUS_PX` | 106 | Radius of the globe, the same in the drawing and the scene |
| `DOT_PX` | 1.5 | Radius of one land dot |
| `DOT_COUNT` | 1500 | Points spread over the globe before the sea is left out |
| `IDLE_RAD_S` | 0.35 | Turning speed when left alone, in radians per second |
| `COAST_S` | 0.6 | How slowly a flick settles back to the idle speed, in seconds |
| `KEY_RAD` | 0.25 | Turn for one arrow key press, in radians |

## Reduced motion

The drawing starts at full size and the scene replaces it with a 150 ms fade and no growth. The globe does not turn by itself, but it can still be turned by dragging or with the arrow keys.
