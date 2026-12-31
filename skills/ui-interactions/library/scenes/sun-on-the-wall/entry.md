---
id: sun-on-the-wall
name: Sun crossing a wall
also_called: window light, moving sunlight, time of day, light patch, day cycle
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), sun position and window light calculated for every pixel, light thrown round the room worked out live from a table made on opening, no physics engine
weight: about 468 KB gzip, almost all of it three.js, and one still of 38 KB
status: draft
---

## What it does

A nearly empty room with one chair, a peg rail and a window on the right. Drag sideways across the wall and the sun moves through the day: its light comes in over the floor, folds up the skirting, climbs the chair and leaves by the far corner, thin and orange. The room answers. It brightens when the sun lands on the floor, cools when a small cloud passes while the day plays, and goes dark after sunset. A clock shows the time and a line says where the sun is. Let go and it runs on a little and stops. "Play the day" goes from first light to dusk in 34 seconds, and hurries through the part of the morning when the sun is behind the visitor. The slider and the arrow keys do the same job as the hand.

The day is 28 October 2026, at 50 degrees north and 15 degrees east, on winter time. The window faces five degrees east of south; the page rounds that to "south". Sunrise 6:42, sunset 16:44. The sun reaches the chair at 11:15 and leaves it at 13:44.

## When to use

Where light is a reason to choose the place or the thing: a house or room to rent, an architect, a window maker, blinds, paint. As the opening picture of a page, once, with few words over it. For a real room, put in its own latitude, date, window size and direction, or the promise is false.

## When not to use

Not behind long text, prices or forms. Not where the page must show something in the first second. Not more than one on a page. Not as proof of how much sun a real home gets: the roofs, the tree and the clouds here are made up.

## Numbers

Real: the place, the date, the size of the sun and the formulas for its path. The room is invented, in real metres. Everything marked "eye" was set by looking. The numbers stand in `scene.js` unless a file is named.

| Constant | Value | Controls |
|---|---|---|
| `PLACE` in `sun.js` | 50 N, 15 E, UTC+1, 28 October 2026 | Where and when |
| `FACES` in `sun.js` | 175 degrees | Direction the window looks |
| `SUN_HALF` in `light.js` | 0.00465 | Half-width of the sun in radians. This is what softens the edges |
| `thin` in `sun.js` | 0.155, 0.2, 0.3 | Red, green and blue lost in one thickness of air. Eye, within what clear air with light haze does |
| `SKY` in `sun.js` | 0.0004 to 12.6 thousand lux | Light of the sky by height of the sun. Rounded typical values |
| `FROM` / `TO` / `START` | 6.4 / 17 / 13.3 h | First and last moment, and the one it opens on. Eye |
| `DAY_S` | 34 s | Length of "Play the day". It runs on past dusk into the next morning and stops at the hour it began with. Eye |
| `QUICK` | 5 | How much faster the clock runs in the morning, until the sun first shows on the floor in this window. Eye |
| `HOURS_PER_WIDTH` | 7 | Hours for a drag across the whole picture. Eye |
| `KEY_H` | 10 min | One arrow key; Page Up and Page Down move an hour. Eye |
| `COAST_S` / `COAST_MAX` | 0.35 s / 1.5 hours a second | How soon it stops after letting go, and the fastest run-on. Eye |
| `HAND_S` | 0.05 s | Stretch of the hand's way that its speed is taken from. Eye |
| `STEP` | 1/120 s | Fixed step of the movement; the drawing blends between two |
| `EYE_S` | 0.35 s | How fast the eye gets used to the light. At 0.7 the evening of a played day went nearly black. Eye |
| `LATE_DARK` / `LATE_BRIGHT` | 0.35 / 0.7 | Furthest the eye may lag, as an exponent: never darker than 0.70 times or brighter than twice what the hour should have. Without it a hard drag to the evening went black for a second. Eye |
| `EYE_PART` | 0.77 | How far it gets used to it. At 1, dusk would be as bright as noon. Eye |
| `KEY` | 0.17 | Brightness the eye aims for. Eye |
| `FEET` | 0.82 m | Side of the square under the chair that has its own map of soft light, one point every 1.5 mm |
| `RAYS` | 1024 | Directions each point of the room looks in, once, on opening |
| `LOOKS` | 512 | Points on the window used for the light of the sky |
| `STILLS` | 16 | Pictures averaged once the room is at rest |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**The sun.** Its place comes from the short formula of the Astronomical Almanac, with the bending of low light by the air. Its strength and colour come from how much air the light crosses, so noon is nearly white and the evening is orange without a filter over the picture.

**The patch of light.** There is no picture of a window laid on the wall. Every pixel looks back at the sun through the inner edge of the thick wall, the bars and the outer edge, and works out how much of the sun's disc it can see. So the patch is cut by the sides of the wall, folds at the skirting, and has edges of different softness: the nearer the bar, the sharper. Old glass bends it a little. Roofs across the street take it away from one side. A tree with thin late leaves lays blurred, moving spots in it from a quarter to three: every leaf is small and faint by itself, and the round spots of sun are what is left between many. While a cloud passes, the sun counts as up to 3.7 times wider, so the edges go soft as the light goes weak. The window itself is built, not painted on: the sides of the wall, the sash and the bars catch the sun as well.

**The room.** On opening, about 30,000 points in the room each look in 1,024 directions and remember what they see. After that, light is passed round five times for every picture, with the colour of what it touched. That is why the floor warms the lower wall and a cloud changes the whole room at once. The light of the sky comes in through the window on its own, bluer than the sun, and stays when the sun is gone.

**Surface.** All made in code. The plaster has long uneven strokes of the trowel that show only when light runs along it, a nail, and a paler square where a picture hung. The boards are worn, stained, of different browns and not quite level. The chair and the pegs have shadows that are sharp where they touch and softer further off. Out of the sun the feet still stand on the boards: the light of the sky and the room is worked out much finer there, and a thin dark line and a small soft shade sit round each foot (their strength is by eye). The floor shines dully and at a slant.

**The eye.** The picture gets used to the light, but slowly and not all the way. Bright sun leaves the rest of the room dark, and dusk is really darker than noon. It never lags so far that the picture goes black.

**The hand.** Speed comes from the times of the pointer events, so a slow screen does not throw harder. Moving a finger up or down scrolls the page and leaves the sun alone.

## Simpler version

Eight to twelve finished stills of one room, an hour apart, faded into each other by the slider. No library. The edge of the light then fades from place to place and does not travel, so use many stills or keep the steps apart. A single still with the light calculated once is better than a moving parallelogram.

## Reduced motion

Nothing moves by itself. The room stands finished at 13:18. The slider, the keys and a drag still change the time, at once and with no run-on. "Play the day" stays available for anyone who wants it. The scene follows the setting if it changes while the page is open, and never starts by itself because of it.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished room at 13:18. They stand there while the real one is being lit, and stay when there is no WebGL, a lost context or no script. The controls are then hidden and one sentence says it is a still; with no script only the title is left. Make them again after changing the room.

## What it costs

| | |
|---|---|
| Files, gzip | page 3 KB, scene 34 KB in five files, three.js 433 KB in two files; one still of 38 KB |
| Live drawing | 32 to 34 draw calls and 87,000 to 112,000 triangles in the measured pictures, leaves included |
| One picture, everything worked out again | 10.4 ms at 1440 x 900, 5.1 ms in a phone-sized window (best of four runs) |
| Frame gaps, 1440 x 900, playing the whole day | median 16.7 ms, 95 in 100 within 33.4 ms, longest 100 ms |
| Frame gaps, 1440 x 900, dragging, while being recorded | median 17 to 24 ms, 95 in 100 within 17 to 47 ms, longest 122 ms |
| Frame gaps, phone-sized window on the same Mac | median 16.7 ms, 95 in 100 within 16.8 ms, longest 83.4 ms |
| Before the live scene is shown | about 2 to 6 s here; the still is there meanwhile |
| Graphics memory | the table alone takes about 80 MB at 1440 x 900 and 58 MB on a small screen |
| Coming to rest | about 2.7 s after a key; about 6 s after two in the afternoon, while the leaves calm down |
| At rest, scrolled away, hidden | draws nothing (the hidden tab was simulated) |

Measured in headless Chrome on a MacBook with M1 Pro from a local server, pixel ratio 1.5, 28 December 2026, while many other jobs were running, so the figures are noisy and on the slow side. The opening and the memory are the real price.

## Not checked

Real phones, Safari, Firefox, screens faster than 60 pictures a second, a weak graphics chip, and a screen reader. No photo of a real room was laid beside it, and the brightness of the room was not compared with a light meter or another program; only the sun's place, the edges of the patch and their softness were checked by calculation. On a tall phone the last sun is cut by the right edge of the picture. In a low, wide window (a phone on its side) only date and latitude are shown, not the times of sunrise and of the chair. For about four seconds of the played day a wide window shows no sun, only its glow. The plaster shows faint repeating strokes in some dim hours, and the back of the chair throws a soft grey shade on the wall in the late morning that can look like a stain.
