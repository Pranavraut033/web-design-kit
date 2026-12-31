---
id: touch-the-water
name: Water that ripples
also_called: ripples, water rings, wake, water surface, caustics, light on the bottom of a pool
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), stone lit once by averaging many rays per point, water as about 38,000 standing waves added up on the graphics chip for each picture, no physics engine
weight: about 460 KB gzip, almost all of it three.js, and one still of 105 or 125 KB
status: draft
---

## What it does

An old granite trough stands in the sun, full of clear water. You look through the water at pebbles and silt, and the sky and a dark house lie mirrored on top. Tap, and fine rings run out, bounce off the stone and die away. Draw a finger along, and a wake spreads behind it while bright lines dance on the bottom. Hold, let go, and a drop falls. Now and then a drop gathers at the bronze spout and falls by itself.

## When to use

For a place or product where water, stone, calm or care is part of the story: a garden, a bath house, a spring, a skin care line, a hotel. As the opening picture of a page, once, with few words.

## When not to use

Not behind long text, prices or forms. Not where the page must be ready in the first second. Not more than one on a page. On a longer page leave stone or ground free beside the water: a finger that starts on the water draws in it, and only one that starts elsewhere scrolls. Not for sea, rivers or anything that flows, foams or splashes: this is still water that gets touched.

## Numbers

Water, sizes and speeds are real values. Rows marked "eye" were set by looking.

| Constant | Value | Controls |
|---|---|---|
| `LONG`, `SHORT` | 0.42, 0.24 m | Half the basin: 84 x 48 cm. Upright screens get one that points away, 48 x 71 cm |
| `DEPTH`, `RIM` | 12, 3.4 cm | Water depth, and stone above the water |
| `G`, `TENSION`, `NU` | 9.81, 7.28e-5, 1e-6 | Gravity, surface tension over density, viscosity of water at 20 degrees |
| `FILM` | 0.55, eye | How much of a skin of dust lies on the water. More kills short waves sooner |
| `WALL_LOSS` | 0.16 per second, eye | What stone and waterline take. Lower it and the water stays restless |
| `STEP` | 1/240 s | Fixed step |
| `SHUTTER` | 1/110 s, eye | Blurs ripples too quick for the eye |
| `FINGER_M`, `FINGER_N` | 6.2 mm, 0.0062 N, eye | Width and push of a fingertip |
| `REST_M`, `REST_PUSH` | 11 mm, 0.22, eye | A finger held still or drawn slower than about 10 cm/s fills its own dent, so only a wide, faint dimple is left. Without this it looks like a coffee bean lying in the water |
| `TOUCH_S` | 0.06 s | The shortest touch the water feels, so a very quick tap still makes its ring |
| `LAG` | 18 ms | The water follows the finger this much later, so that two touch events are always there to draw between |
| `SPEED_PUSH` | 1.3, eye | A quick finger pushes harder |
| `TAP_NS`, `TAP_M` | 5.5e-5 Ns, 3.4 mm, eye | The knock when a finger meets the water. Without it a tap gives one fat, rubbery ring |
| `HOVER` | 0.5, eye | A mouse passing over touches half as hard. Left lying still for 0.3 s it lets go, and the water can come to rest |
| `HOLD_MS` | 350, eye | Held this long, a finger lets a drop fall when it lifts |
| `DROP_M`, `SPLASH_M` | 2.3, 2.7 mm | Drop radius, and the hole it starts. Its push is its true weight times its true speed |
| `DRIP_S`, `BEAD_S` | 7 to 19 s, 2.6 s, eye | Time between drips, and how long a drop gathers |
| `CALM_SLOPE` | 0.0011, eye | Below this average steepness the last tremble is let go |
| `shortest` | 6.5 mm, small screens 7.5 | Shortest wave in the sum |
| `SUN` | 43 degrees high | Behind the trough, to the left |
| `SOAK` | 0.70, 0.42, 0.78 per metre, eye | What the water takes from red, green and blue |
| `uPost` | 48 cm, upright screens 88 | Height of the post. Its mirror image must run on under the near rim: if it ends in the water it looks like a pane of glass |
| `uCloud` | 3.7, 8.8; upright 7.7, 11.3, eye | Which piece of the clouds stands over the water. A bright cloud that ends at the mirrored post draws a hard line down the water |
| `SUNLIGHT` | 3.75, 3.32, 2.74, eye | Any stronger and the sunlit rim turns to white plaster |
| `FINE`, `PLAIN` | 72, 128 | Rays per point on dense and plain screens |
| `FIRST_LOOK`, `LOOK_AGAIN` | 14, 40 | Rays before the picture is shown, at the opening and after a change of size |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**Waves.** In real water, ripples of different length travel at different speeds. The slowest are 1.7 cm long and go 23 cm/s; shorter and longer ones are both quicker. A simple wave formula gives them all one speed, and that looks like jelly. Here the surface is a sum of standing waves that fit between the walls. Each turns at its own true pace, worked out exactly and not step by step, and fades at its own rate, shortest first. A Fourier transform adds them up for each picture. So a tap becomes a train of fine rings, waves bounce off the stone and pass through each other, and the water keeps its volume.

**What follows by itself.** A finger slower than 23 cm/s leaves almost no wake, a quicker one leaves a fan of ripples, as in life. Nobody wrote that rule.

**Light on the bottom.** The surface is a net of 179,000 knots. The sun's ray through each one is bent by the slope there and lands on the bottom. Where the net bunches up it is bright, where it spreads it is dark. The lines always match the ripples and lie a little to the side of them, because the sun stands low. Red and blue land 0.2 mm to either side of green.

**Looking in and looking at.** Each point of the water sends one ray down, bent by the slope, until it meets pebble, floor or wall, and one ray up to the stone and the sky. How much of each you see depends on the angle. Sun sparks appear only where a wave is tilted just right, so they are rare, tiny and gone at once. The mirrored stone gets softer with distance, 6 times more than the real stone does through the same lens (set by eye), because water outdoors is never quite flat. There is sky on both sides of the mirrored post. The thin sunlit side of the post is left out of the mirror, because it looked like a scratch.

**Stone.** Granite crystals of two to four millimetres in pale, grey, buff and black, under dirt, worn tops, crusts, pocks and knocked corners. The black crystals keep their full contrast under dirt and wear, so you can follow them over the edge from the top to the front. The unevenness is real shape, not a painted pattern, so it throws shadows. A dark damp band with a pale line of lime sits above the water, and the water climbs the stone for its last few millimetres.

**Lit once.** The stone stands still, so its light is found once: from every point, rays go to slightly different spots on the sun and the sky, and light thrown back by other stone is counted. The averages are kept, for the picture, for its mirror image and for the ground under water. The last grain goes by mixing neighbours of nearly the same brightness; crystals and edges stay sharp.

**Words.** There is no box behind them. They stand on stone in the shade, and only what is bright behind them is dimmed, with its crystals still showing. The still picture has a dark shade of its own, which stays until the live picture covers it.

## Simpler version

A photo of a basin from above, with a small height field on a 2D canvas (about 200 x 120 points) that shifts the photo's points and adds a little sky. No library. Use a short table of ring pictures made with the true speeds, not the plain wave formula. The moving light on the bottom is left out.

## Reduced motion

Nothing moves. The picture stands with one set of rings on the water. A tap shows finished rings at once, a stroke a finished wake. "Smooth the water" clears them and turns back into "Dip a finger". Play stays available. At the start the button therefore says "Smooth the water". The scene follows the setting if it changes while the page is open, but a visitor's own Pause stays.

## Keyboard

"Dip a finger" is the same finger: press Space or Enter for a ring, hold and let go for a drop, use the arrow keys to draw it along. The hint about the arrow keys appears when the button has keyboard focus.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished scene. They stand there while the stone is lit, and stay when there is no WebGL, a lost context, a shader that will not compile or no script. Make them again after changing the scene.

## What it costs

| | |
|---|---|
| Files, gzip | page 3 KB, four scripts 27 KB, three.js 431 KB in two files; stills 125 KB wide or 105 KB tall |
| Live drawing | 11 draw calls and 358,000 triangles, 92,000 on a small screen, the sums for the waves included; 1 draw call when only the view is drawn again |
| Frame gaps, 1440 x 900, quick strokes | median 16.7 ms, 95 in 100 within 16.7, longest 16.8; the run before had one single gap of 150 |
| Same, dense screen (ratio 1.5) | median 16.7 ms, 95 in 100 within 16.8, longest 33 |
| Phone-sized window on the same Mac | median 16.7 ms, 95 in 100 within 16.7, longest 16.8 |
| Before the live scene is shown | 1 to 2.5 s in the last runs, up to 6 s when the machine was busy; the still is there meanwhile |
| Until the stone is finished | 2 to 6 s phone-sized, 6 to 12 s at 1440 x 900, once 25 s on a dense screen when busy. Fine grain fades during this time |
| At rest | nothing is drawn, counted over 3 s, until a hand comes or the spout drips |

Measured in headless Chrome on the maker's Mac from a local server on 28 December 2026, while other jobs were running, so all times are noisy. In one busier run 95 in 100 gaps were within 50 ms and the longest was 100. The opening is the real price: the graphics chip works hard for several seconds, and again after every change of size.

## Checked against the real thing

| | Measured | By formula |
|---|---|---|
| Speed of a 1.2 cm wave | 23.8 cm/s | 23.8 |
| 1.73 cm, the slowest | 23.1 cm/s | 23.1 |
| 3 cm | 24.9 cm/s | 24.9 |
| 6 cm | 31.8 cm/s | 31.8 |
| 24 cm | 61.3 cm/s | 61.3 |

- The surface on the graphics chip differs from a sum worked out separately by at most 0.0002 mm in 0.28 mm.
- Fades to a third: 1.2 cm waves in 0.6 s, 3 cm in 2 s, 24 cm in 6 s. The film and wall values behind this were set by eye.
- Mean water level during a stroke moves by less than 0.01 thousandths of a millimetre.
- Steepness of the wake: 0.0006 at 21 cm/s, 0.044 at 26 cm/s.
- A stroke at 48 cm/s raises waves of at most 4 mm. A drop from the spout makes a hole 5 mm deep, then a rebound of 0.5 mm.
- The same stroke at 30 and at 60 pictures a second: average steepness within 3 percent.
- Touches of 0, 5, 10, 20 and 40 ms, ten of each: all made a ring. Strokes up, down, across and slanted at phone size all left a wake and did not scroll; a finger that started on stone or words did scroll. These were imitated touches.
- Words over the picture: at least 5.8 to 1, counted at the brightest point behind them, at six window sizes live; at least 9.6 to 1 at four sizes with the still picture. Buttons at least 7.5 to 1 in every state.

## Not checked

- Real phones, Safari, Firefox, screens faster than 60 pictures a second, a weak graphics chip, a screen reader.
- No photo of a real trough was put beside it. The look was judged by eye.
- The step that lowers the pixel ratio on slow machines was seen working once, in an early version.
- One finger on the water no longer scrolls the page. Whether that annoys people on a real phone was not tried.
- Where the drop from the spout lands, the water mirrors dark stone, so its ring there is faint. The light rings on the bottom show it better.
- Waves are treated as small. A real drop throws up a thin column of water and sometimes a second droplet; here the rebound is lower and there is no splash.
- Waves bounce off a plain rectangle, while the drawn stone is uneven and has rounded corners.
- The finger itself is not drawn, and the drop throws no shadow. A dimple held still is only a hint of a finger.
- The light on the walls under water is a simpler estimate than the light on the bottom.
