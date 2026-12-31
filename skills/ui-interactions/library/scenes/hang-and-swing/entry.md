---
id: hang-and-swing
name: Things that hang and swing
also_called: hanging utensils, pendulum row, swinging objects, kitchen rail
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), own light and metal shaders, own small pendulum physics, no physics engine
weight: about 473 KB gzip, almost all of it three.js, and one still of 48 or 31 KB
status: draft
---

## What it does

Seven kitchen things hang from an iron rail in low morning sun: a whisk, a ladle, a copper saucepan, a wooden spoon on a leather loop, a skimmer, a small steel pan and a copper cup. Brush along the row and each one answers in its own time: the cup quickly, the skimmer slowly, the heavy pan hardly at all. Pull one aside and it stays under your hand and pushes its neighbours over; let go, and it swings back into them and they pass the push on. Take hold of a swinging one and it stops. Tap one and it gets a knock. Their shadows go with them, sunlight falls through the holes of the skimmer, and after a while everything hangs truly still. Once, just after the page opens, a small draught runs along the row.

## When to use

For a place or product with real things on a wall: a kitchen, a workshop, tools, keys, jewellery, bags on hooks. As the opening picture of a page. Swap in the real things at their true size and weight.

## When not to use

Not behind long text or forms, and not on a page people work in all day. Not for things that bend, such as cloth, chains or plants. Not for one object alone, which is better turned in the hand. If nobody will touch it, use a photo.

## Numbers

Sizes are in real metres. Weight, balance and inertia are worked out from the drawn shapes and the usual density of each material. Everything else is set by eye. Those in capitals stand at the top of `swing.js` or `scene.js`.

| Constant | Value | Controls |
|---|---|---|
| Length below the hook | cup 16 cm to skimmer 40 cm | How slow each one swings |
| Weight | spoon 37 g to saucepan 1.4 kg | How much a hand or a neighbour moves it |
| `STEP` / `ROUNDS` | 1/480 s / 5 | Fixed physics step, the drawing blends the last two; and how often each knock is worked out again in a step, so that a push gets through the whole row |
| `GRIP` / `WIRE` | 0.62 / 2.2 mm | Dry friction at the hook. This is what really stops it |
| `DRY`, `air` | 0.004, from the shape | The small loss in every swing, and the drag of the air |
| `twist` | 3.5 to 7 mm | How strongly the hook holds each thing square |
| `TWIST_GRIP` / `TWIST_SLOW` | 0.9 mm / 2 cm | How soon twisting ends, and how unwilling narrow things are to spin |
| `BOUNCE` / `WALL_BOUNCE` | 0.22 / 0.15 | How far they spring apart, and off the wall |
| `HAND` / `HAND_MAX` | 1.5 / 2.2 N | Strength of a passing hand |
| `PULL` / `PULL_MAX` | 1200 N/m / 20 N | Firmness and strength of a hand that holds on. It gives way when the row is jammed |
| `KNOCK` | 0.13 N s, up to 2.4 times that | A tap; less on light things |
| `HOOK_Z` | 7.4 cm | Distance from the wall, so also how far the shadows move over |
| `SUN` | 0.8, -0.22, -0.5 | Direction of the light |
| `SPREAD` | 0.0075 | Half-width of the sun in radians. The real sun is about 0.0047 |
| `AVERAGE` / `FIRST_LOOK` | 64 / 20 | Pictures averaged once all is still, and before the scene is shown |
| `PARTS` | 1, 0.86, 0.72, 0.6, 0.5 | Share of the picture's width that is drawn while things move. Plain screens start at 1, sharper ones at 0.86 |
| `uEdge` | 0.5 | How much the shine is spread out on edges narrower than a pixel |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**Light.** One sun comes through a barred window in the left wall and meets the wall at about 31 degrees. It throws the slanting bars and one shadow map for the things. For each point the page looks how far away the thing in front is, and softens the shadow by that much: sharp near the wall, softer further off. The sky in the window and the light thrown back by the room are sixteen lamps, each with its own shadow, and give the soft darkness behind each thing.

**What the metal sees.** Copper and steel show their surroundings and little else, so the surroundings are right. The room (window with bars, pale ceiling, dresser, dark doorway, a second small window) is worked out once and kept. The wall behind is drawn again for every picture with its light and shadows, and the metal reflects that picture. So a shadow that moves on the wall also moves in the copper. Neighbours appear as simple solids. Inside the pans the light goes from side to side up to three times before it comes out. A few thousand rays are followed from the metal to the wall, where they leave a faint warm glow.

**Surface.** The bottom of the saucepan is turned, so its shine is a fan that stays with the light while the pan swings. Its side is lightly hammered. There are scratches, tarnish, heat stains, a tide line in the steel pan, rolled rims with real thickness, and rivets. The wall is brushed distemper with trowel marks, a crack, chips, and faint arcs where things have rubbed for years. All of it is calculated, no image files.

**Thin edges.** The rounded rims of the flat handles are narrower than a pixel. Drawn once, such a rim jumps between full sun and dark from dot to dot, like a badly cut-out picture. So wherever the surface turns quickly inside one pixel, its shine is spread out there. A moving picture then looks close to the averaged still.

**Movement.** Each thing is one rigid body held at the point where its hole sits on the hook. First it is hung up: the shape is turned until its weight is under the hook, which is why the pans lean. Then it can swing along the wall, tip away from it, and twist. The twist comes from knocks and from uneven weight, and the hook leans a little with the swing. Things whose outlines meet push each other apart with a low bounce, and each always stays on its own side of the next. Letting thin ones slip past in front was tried first: it looked as if they went through each other, and some got stuck behind a pan. A held thing can only go round its hook, so the hand turns it until the held spot lies on the line from the hook to the pointer. How hard a hand pushes comes from the times of the pointer events, so a slow screen does not push harder.

**The still.** When nothing moves, 64 pictures with slightly shifted sun, lamps and edges are averaged. Then drawing stops.

## Checked against the real thing

| | |
|---|---|
| Time of one full swing, first swing from 20 degrees | within 0.5% of the formula for all seven, 0.72 s (cup) to 1.17 s (skimmer) |
| Swings under 4 degrees, in the physics alone | a little longer than the formula, about 1 to 6%, most for the light whisk. Not compared with a real pan |
| Time to stop, let go alone from 20 degrees | cup 5 s, whisk 6 s, saucepan 16 s, skimmer 17 s; the whole row after a hard pull 15 s as a rule, 30 s at most |
| Left hanging out of true by dry friction | at most 0.6 degrees |
| 336 hard pulls in all directions, physics alone | none lost, none stuck. Outlines overlap by up to 11 mm for at most 0.04 s when the row is yanked at once; half of the pulls stay under 0.6 mm |
| 230 brushes at 0.3 to 8 m/s | none lost, deepest overlap 0.2 mm |
| 13 hard pulls in the browser | all seven things there and swinging free afterwards |
| A held spot against the pointer, 1.5 s after the hand stops | 1 to 5 px off when pulled along its arc. Further off only where the arc or a jammed row does not let it follow |
| Shadow of the rail against the sun's angle | 0.6 px off at 1440 x 900 |

`node swing.test.mjs` repeats the first row, one brush, 112 hard pulls and the true stop. It takes about 25 seconds. The largest twist after a tap is 22 degrees for the spoon, 19 for the skimmer, under 10 for the rest.

## Simpler version

A photo of each thing cut out on its own, turned with CSS around its hook, with a blurred dark copy behind it as the shadow. One damped spring for each, with its own period. No library. The shine no longer stays with the light, and the shadow no longer softens with distance.

## Reduced motion

Nothing moves by itself: no draught, no swing. "Brush along the row" shows the row caught in the middle of a swing, and the same button, now "Let them hang still", brings it back. A thing pulled aside follows the hand, its neighbours make room, and it hangs straight again when let go. Play stays available. The scene follows the setting if it changes while the page is open, but a visitor's own Pause stays.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished row. They stand there while the live one is prepared, and stay when there is no WebGL, a lost context or no script. Make them again after changing the scene.

## Hand and keyboard

Mouse: move across the row, drag a thing, or click it. Finger: stroke sideways, drag sideways, or tap; up and down scrolls the page. Keyboard: Tab goes to each thing in view, and its frame swings with it. Enter knocks it, left and right arrows choose the direction.

## What it costs

| | |
|---|---|
| Own files, gzip | 40 KB: page 2.5, scene 12.7, shapes 8.8, movement 5.8, light and surfaces 10.4 |
| three.js, gzip | 433 KB |
| Stills | 48 KB wide, 31 KB tall. Only one is needed |
| Opening until the live row shows | 1.5 to 1.7 s in three runs each, 1440 x 900 and 390 x 844. The still stands there meanwhile |
| Between pictures while moving, 1440 x 900 | median 16.7 ms in all three runs, 95th percentile 17, longest 20 |
| Between pictures while moving, 390 x 844 window on the same laptop | median 16.7 ms in all three runs, 95th percentile 17, longest 20 |
| Movement, on the processor | about 0.9 ms for each picture, all seven swinging and knocking |
| Work per moving picture | 25 draw calls, about 850,000 triangles, shadow copies included |
| At rest | nothing is drawn, after 64 averaged pictures |

While things move, sharp screens get 86% of the width, and it stayed there in these six runs. On a busier machine earlier the same day it fell to 72% and 50%, with a 95th percentile of up to 40 ms. Full size comes back when all is still.

Measured in headless Chrome on a MacBook with M1 Pro from a local server at pixel ratio 1.5, 28 December 2026. Other jobs were running all the time, so these numbers are noisy.

## Not checked

- Real phones, Safari, Firefox, a weak graphics chip, screens faster than 60 pictures a second, and a screen reader.
- Sizes and places of the page's words on a real phone, and memory. The wall picture is 4096 pixels wide on large screens and 2048 on small ones.
- The hand is a push on the thing, not a solid finger: a fast stroke does not wrap round an edge.
- Rough outlines stand in for the things when they knock: circles and rounded bars. The wires of the whisk do not bend, and a thing never jumps off its hook.
- Two things that swing at different distances from the wall still knock when their outlines meet, although a thin one could really slip by.
- Fast things are not smeared as in a photo.
- While things move, the soft shadows of the whisk's wires show very faintly as separate lines in the dark part of the wall. They melt together at rest.
- Neighbours are only simple shapes in the metal, and the hooks and the rail are missing there.
- Text contrast was calculated against the brightest pixel behind the words: 7.7:1 or more at six sizes during swings, 8.5:1 or more over the stills at seven sizes, 7.7:1 or more on the buttons in every state.
- There is no sound. Knocks made in code were not tried.
