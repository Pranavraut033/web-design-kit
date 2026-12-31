---
id: picture-of-grains
name: A picture made of sand
also_called: particle image, dots that form a picture, sand painting, image dissolve, particle morph, grain mosaic
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), every grain a small cut stone drawn on the graphics chip, own sand physics on the processor, no physics engine
weight: about 480 KB gzip, almost all of it three.js, and one still of 304 or 167 KB
status: draft
---

## What it does

Coloured sand lies in a shallow tray in low light from the left and shows a dark jug on a table. From a distance it is a picture, close up it is single grains. Draw a finger through it: the sand is pushed aside, piles up in banks and leaves the tray nearly bare. A quick stroke throws grains ahead. A tap knocks the tray: it jolts, the grains hop everywhere and the picture blurs a little. "Bring it back" makes the tray tremble until the picture is there again. "Make it a pan" sends the same grains to other places, and they show a copper pan.

## When to use

When a picture should be touched and changed: a maker, a museum, a craft, a material, a shop with one strong product shape. As the opening picture of a page. Put in your own picture: one clear thing on a plain ground.

## When not to use

Not for a picture that must be seen exactly: faces, small print, logos, a product people have to judge. Not behind text. Not more than one on a page. Fine detail is lost, because nothing can be smaller than a grain.

## Numbers

Millimetres and seconds. All set by eye, except where the table says otherwise. They stand at the top of `sand.js`, `picture.js`, `look.js` and `scene.js`.

| Constant | Value | Controls |
|---|---|---|
| `count` | 240,000 wide, 165,000 tall | Number of grains. It never changes while the page is open |
| `SIZE` / `SPREAD` | 0.64 / 0.3, from 0.28 to 1.5 | Middle size of a grain, and how unequal they are |
| `CELL` | 0.7 | One stack of grains for every 0.7 mm. Close to the size of a grain; much larger makes steps |
| `SLIP` | 41 degrees for one step | When a grain runs down. A whole heap then lies at about 32 degrees, which was measured, see below |
| `RUB_TRAY` / `RUB_SAND` | 0.5 / 1.3 | Dry friction on the tray and on other sand |
| `BOUNCE` | 0.2 | What is left of a fall when a grain hits the tray |
| `TIP_FLAT` / `TIP_ROUND` | 4.6 / 6 | Shape of the fingertip |
| `LEFT_BEHIND` | 5% | Lowest grains that slip through under the finger |
| `PUSH` / `MOUND` | 0.25 / 17 degrees | How much of a shove goes the way of the hand, and how flat the sand lies while it is pushed. Larger numbers build a wall in front of the finger |
| `THROW_FROM` | 260 mm/s | A slower hand throws nothing |
| `FULL_MM` / `FULL_SLIP` | 7 mm / 0.12 | Sand standing higher than this runs flat, so a corner fills up and stays below the 8 mm edge |
| `HOLD_ON` | 0.93 | How firmly the last grain on a place waits until the next has come. Without it the new picture shows as a hole first |
| `LAG_S` | 0.05 s | The sand follows the hand piece by piece. Further behind than this, it catches up |
| `KNOCK_MM` / `KNOCK_FAR` | 70 / 0.4 | A tap: how wide its strongest part is, and how much of it reaches the whole tray |
| `KNOCK_UP` / `KNOCK_SIDE` / `KNOCK_OUT` | 420 / 90 / 14 mm/s | Speed upwards, to any side, and away from the tap. A large last number would blow a bare hole |
| `JOLT_MM` / `JOLT_S` | 0.6 / 0.055 s | How far the tray itself jumps at a knock, and how soon that dies away |
| `HOP_MM` / `HOP_S` / `WAIT_S` | 1 to 5.5 / 0.022 to 0.052 / 0.1 | One hop on the trembling tray, and the longest rest before the next. The height follows from the time and gravity: 0.6 to 3.3 mm |
| `FRONT_S` / `RAGGED_S` | 3.4 / 0.9 s | The trembling takes hold of the sand from where the hand last was to the far side in this time, and not evenly |
| `TREMBLE` / `TRAY_MM` | 0.2 / 0.28 | While the tray shakes: how much the grains at home jump on the spot, and how far the tray moves |
| `ENOUGH` | 0.06% | The tray stops when all but this share are home. The last few stay as strays |
| `SANDS` | nine colours | The box of sands. A grain keeps its colour for ever |
| `STRAYS` / `EDGE_MM` | 1.2% / 13 | Grains lying about, and how slowly the picture thins out |
| `SUN` | 21 degrees above the bench | Direction of the light. Lower makes longer shadows |
| `SUN_SPREAD` | 0.006 | Half-width of the sun in radians. The real sun is about 0.0047 |
| `AVERAGE` | 64 | Pictures averaged once everything lies still |
| `STEP` | 1/120 s | Fixed step |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**A grain is a stone.** Each one is cut by eleven flat faces, has its own size, proportions, tone and turn, and lies on one of its two broad sides. The page works out for every pixel which face it meets. No mesh and no picture of a dot is needed, so 240,000 of them cost two draw calls. About one in five is clear and glossy and gives a glint when a face happens to catch the light.

**Light.** The same stones are drawn a second time as the sun sees them. So each grain throws its own small shadow on its neighbours and on the tray, and banks throw long ones. What stands higher close by also takes away light from the sky, which gives the dark gaps between grains. When all is still, 64 pictures with slightly shifted sun and edges are averaged, then drawing stops. While something moves, every spot that did not change keeps the finished still. A single quick picture is harder than the average, and the tone curve would turn that into a different brightness, so its light is spread a little first (`SOFT` in `look.js`).

**The picture is a mixture.** There are nine sands. Each place gets the grain that comes nearest to the colour wanted there, and what it is off by is passed to the neighbours, so brown and grey grains together make a shade that is in no single grain. All pictures share one supply. A sand that would run out becomes dearer until there is enough. All layers follow the picture, because a finger brings up what lies below: under the dark jug the sand is dark too. For that, the pictures must need about the same sands. So the pan hangs in front of dark panelling, and each part lies only as deep as its own sands last.

**Movement.** A grain is either lying in a stack or in the air. When it sets off, its whole journey is worked out once: a throw is a true arc, a slide loses speed evenly until it stops. The graphics chip only follows the journey. So only grains that change cost anything, and none can be lost. The path of the hand is kept with the times of the pointer events and walked one piece for each step. So a slow screen does not throw harder, and events that come seldom do not leave holes with bridges between them. Pushed sand runs down the slope of what already lies in front of the finger, to the front and to the sides.

**The way home.** The tray trembles, and you see it tremble. The sand comes loose from one side to the other, and the grains hop, as on a plate that is shaken. Each hop goes roughly towards the grain's place, never straight. Grains of one colour are as good as each other, so each place is filled from close by, and those with a short way arrive first. Grains on top go first and free the ones below. A real tray would not know the picture: that is the one thing here that is not physics.

## Your own picture

`__scene.show(image)` takes an image, a canvas or a bitmap, mixes new sand for it and lays it out. For a picture that belongs to the page, add it to `PICTURES` in `scene.js`; a wide one gets a second, taller cut there, or a phone cuts its sides off. Transparent parts stay bare tray. `jug.webp` and `pan.webp` were cut from the stills of the scenes "Turn the object" and "Things that hang and swing"; the dark panelling behind the pan was painted in. Pictures that share a tray work best when they have about as much light and dark as each other.

## Checked against the real thing

| | |
|---|---|
| Poured heap of 40,000 grains | lies at 31 degrees, still after 1.2 s. Dry sand is about 30 to 35 |
| Slow stroke | 1.4 mm of sand becomes banks of 3.1 mm, 0.02 mm is left in the middle; the last grain stops 0.07 s after the hand |
| While the finger moves, 67 to 1500 mm/s, a pointer event every 8 or 33 ms | no stack higher than 6.5 mm; 0.02 to 0.03 mm left in the lane on average, 0.3 mm at the worst spot |
| Forty strokes into one corner | highest stack 7.8 mm; the edge is 8 mm. 26 rough ones by mouse gave 8.2, level with the edge to the eye |
| 300 instant changes of picture | no grain left in the old one. Before the last square was made to hold the whole tray, 6 of 300 went wrong |
| Tap | about 81,000 grains jump, the highest 10.3 mm, still after 0.3 s |
| Eight taps on one spot in the dark jug | 0.3% of the tray bare there, no pale grain on top |
| Shadow of the tray's edge | 18.6 mm long, 18.1 by the angle of the sun |
| Picture brought back or changed | 7 to 14 s; 97% of the surface has the colour it should have |
| Brightness of the pale sand when the shaking stops | changes by about 1% (checked on the pan) |
| Still and live tray | corners agree within 1 pixel at six window sizes |
| 60 rough strokes and taps, some during the trembling | every grain still there, none twice, none outside the tray, no colour changed |

`node sand.test.mjs` repeats all but the shadow, the tray's edge, the brightness and the corners. It takes about a minute and a half.

## Simpler version

Two photos of real sand pictures and a slow fade between them. Or one still with a stroke that uncovers a photo of the bare tray along the finger. No library. The banks, the thrown grains and the mixing are gone.

## Reduced motion

Nothing moves. The finished picture lies there. A stroke, a tap and both buttons work and show at once where the sand ends up. Play stays available. The scene follows the setting if it changes while the page is open, but a visitor's own Pause stays.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished tray. They stand there while the live one is prepared, and stay when there is no WebGL, a lost context or no script. Make them again after changing the scene, and put what `__scene.look().trayBox()` says into `--w`, `--h`, `--x` and `--y` in the page, or the tray will jump when the live one takes over. They are large for their size, because sand is all fine detail.

## Hand and keyboard

Mouse: press and draw, or click. Finger: draw starting sideways, or tap; up and down scrolls the page and leaves the sand alone. Keyboard: the first Tab stop is a ring on the sand. Arrow keys draw it along, Enter knocks.

## What it costs

| | |
|---|---|
| Own files, gzip | 31 KB: page 2.9, scene 4.8, sand 8.8, picture 3.6, light and stones 11.1. Source pictures 18 KB |
| three.js, gzip | 433 KB |
| Opening until the live tray shows | 1.7 s at 1440 x 900, 1.3 s at 390 x 844, two runs each. The still stands there meanwhile |
| Between pictures, 1440 x 900, three quick strokes | median 16.7 ms, 95 in 100 within 17 to 33, longest 50 |
| Between pictures, 1440 x 900, first 9 s of a change of picture | median 16.7 ms, 95 in 100 within 33, longest 67 |
| Between pictures, 1440 x 900, five taps | median 16.7 ms, 95 in 100 within 33, longest 67 |
| The same three in a 390 x 844 window on the same laptop | median 16.7 ms, 95 in 100 within 17, longest 50 |
| Movement, on the processor | 4 to 5 ms on average for each step while a picture changes, two steps for each picture. Planning who goes where takes up to 65 ms once, while the tray begins to tremble |
| At rest | nothing is drawn |

Measured in headless Chrome on a MacBook with M1 Pro from a local server at pixel ratio 1.5, 28 December 2026. Other jobs were running, so these numbers are noisy.

## Not checked

- Real phones, Safari, Firefox, a weak graphics chip, screens faster than 60 pictures a second, a screen reader, and memory.
- The same stroke at 30 and at 120 pictures a second in the browser. In the test, events 8 and 33 ms apart gave the same furrow.
- Drawing stopped when the scene was scrolled away, and when the page was told it was hidden. A real hidden tab was not tried.
- The step that lowers the pixel ratio was seen working with an earlier, heavier version, not with this one.
- Grains do not touch each other one by one. They lie in stacks 0.7 mm apart, so neighbours can overlap a little, and a pushed grain does not roll round another.
- A stroke that starts in the pale part carries pale grains into the dark one, as a finger would.
- Text contrast was calculated from the pixels behind the words: 5.5:1 or more over the brightest one at five window sizes, 6.1:1 or more over the stills at four, 6.1:1 or more on the buttons in every state.
- There is no sound.
