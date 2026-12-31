---
id: turn-the-object
name: An object you turn
also_called: product turntable, 360 view, drag to rotate
kind: object in a room
technique: three.js 0.188.0, WebGL2, everything made in code, no physics engine
weight: about 450 KB compressed, nearly all of it the shared three.js files
status: draft
---

## What it does

A hand-thrown stoneware jug stands on an oak table beside a window. Drag it sideways and it turns with your hand, a little late, because it has weight. Let go and it keeps turning, slows as its foot rubs on the wood, and stops. The reflection of the window slides over the rings in the glaze and breaks up. Choose another glaze and it runs down from the rim to the foot.

On arrival the jug gets one push and comes to rest. Play turns it slowly until Pause.

## When to use

For one thing people would pick up in a shop: pottery, a lamp, a bottle, a tool. It earns its place when the back matters, or when the surface changes as it turns.

## When not to use

Not for a list of many products, and not where one good photograph says the same. Not for faces, plants, cloth or food: they cannot be built from simple shapes. The colours are close to real glazes but are not a match for one, so do not sell a colour with it.

## Numbers

Turning speeds, light and colours are tuned by eye. Sizes are real: the jug is 24 cm tall.

| Constant | Value | Controls |
|---|---|---|
| `RUB_RAD_S2` | 1.7 | Speed lost every second to rubbing. This is what makes it stop |
| `AIR_PER_S` | 0.35 | A small extra loss that grows with speed |
| `HAND_STIFFNESS` | 260 | How firmly the hand holds the jug |
| `HAND_DAMPING` | 27 | Keeps it from swinging past the hand |
| `KEY_TURN_DEG` | 15 | One press of an arrow key. Page Up and Page Down turn six times as far |
| `PLAY_RAD_S` | 0.45 | Steady turn after Play, one round in about 14 s |
| `OPENING_RAD_S` | 2.3 | The one push on arrival |
| `FLOW_S` | 1.4 | Time for a new glaze to reach the foot |
| `STEP_S` | 1/120 | Fixed step of the movement; the picture blends the last two steps |
| `MAX_RATIO` | 1.5 | Most screen pixels drawn per page pixel |
| `BLEND`, `BLEND_LOW` | 0.017, 0.026 | Clay smeared into the upper and the lower end of the handle, in metres |
| `RUNS` | 7 runs | Where the new glaze runs ahead: each has its own place, width (14 to 49 mm at the belly), length (1 to 6 cm) and moment |
| `SKY`, `AMB` | about 16 and 0.17 | Brightness of the window, and of everything the room throws back |
| `START_ANGLE` | 0.38 | Where the jug rests, in radians |

## How it is made real

**Light.** There is one window and nothing else worth calling a lamp. Each point works out how much of the window it sees, so light falls off across the wall and round the jug by itself. A small room with panes, sky and a line of trees is built once and used only for reflections. A lit doorway on the far side gives the dark edge a faint second glint.

**Shadow.** The jug is thrown on to the table from 64 points of the window and from 64 directions of the room, and the results are averaged. That makes the shadow sharp at the foot and soft further out, and the handle's shadow turns with it. A thin dark line where clay meets wood is added by hand.

**Surface.** The rings are one spiral, as fingers leave them, and no two are equal. The rim is not round. The glaze has a thickness: thin and lighter on ridges and lip, deep in grooves and at the handle. It ends unevenly above a bare clay foot. The gloss mirrors the table, with its grain and shadow, as well as the room. The mirrored table is cut shorter than the real one and fades out: a full table drew a hard line round the belly of the black jug. Body and handle are pushed on to one shared surface where they meet and take their shading from it, so there is no seam. Most boards have nearly straight grain, with wandering joints and a few knocked edges.

**Running glaze.** A thin, see-through film comes first and is thickest at the tips of a few separate runs. On the handle it follows the strap, not the height.

**Movement.** The hand pulls the jug through a spring, so it follows late. After letting go it keeps its speed, and rubbing takes the same amount every second.

**Lens.** The wall and the far and near wood are softer than the jug. There is a little grain and darkening at the corners, and no glow.

## Simpler version

If the light and the shape never change, photograph or render 36 views and swap them as the hand moves. It looks as real, and it needs no 3D. You lose the running glaze.

## Reduced motion

A finished still picture. Dragging and arrow keys turn the jug at once, with no coasting. A new glaze appears at once. Play is hidden. The page reacts if the setting changes while it is open.

Without WebGL2, or while the browser has taken the graphics away, a flat drawing of the jug takes its place, and the three glazes still colour it. When the browser gives the graphics back, the scene is built again at the same angle.

Without script, `still-wide.webp` or `still-tall.webp` shows the jug on its table. Make them again after changing the scene.

## What it costs

| | |
|---|---|
| Files, gzip | this page 21 KB, three.js 433 KB (shared by every scene) |
| Draw calls | 6 for each picture |
| Triangles | about 607,000 on a desktop, 503,000 on a phone-sized window. Two thirds are the shadow |
| Frame time while turning | median 16.7 ms, 95 in 100 within 16.8 ms, at 1440 x 900 and at 390 x 844, both at pixel ratio 1.5 |
| Measured on | headless Chrome on the owner's Mac, while it was busy with other work. The screen caps it at 60, so the real cost of one picture is not known |
| At rest | nothing is drawn |

One picture has only been seen to fit the 60 per second limit, not how much room is left.

## Not checked

A real phone, Safari, Firefox, a real screen reader, a weak graphics chip and a screen faster than 60 pictures a second. The frame rate follows the screen, so a 120 Hz screen draws twice as much. No potter has looked at the glazes.
