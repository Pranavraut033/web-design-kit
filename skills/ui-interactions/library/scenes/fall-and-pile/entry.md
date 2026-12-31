---
id: fall-and-pile
name: Things that fall and pile up
also_called: physics pile, falling blocks, tumbling objects
kind: scene
technique: three.js 0.188 (WebGL), Rapier 0.21 physics, own light and lens passes
weight: about 2.1 MB compressed, of which 1.65 MB is the physics engine, loaded after the table is on screen
status: draft
---

## What it does

A handful of wooden toy blocks drops onto a table in low afternoon sun. They knock against each other, tumble and come to rest in a pile. Pick up any block with the mouse or a finger, carry it, put it on top, throw it, or push it through the pile. Buttons tip out more, knock the table, clear it with a long strip of wood, pause, and turn on quiet wooden knocks (off at first).

## When to use

When a product is a set of real, solid things that people like to handle: toys, stones, sweets, parts of a kit, fruit. When touching it says more than a photo. Swap the blocks for the real objects at their true size and weight.

## When not to use

Not behind text people have to read, and not on a page people work in all day. Not for one object that only turns, which needs no physics engine. Not for soft things such as cloth or dough. If nobody will touch it, use a photo or a short film.

## Numbers

Sizes, density and gravity are meant to be real ones: 3 to 8 cm, 700 kg per cubic metre, 9.81. Everything else here is tuned by eye.

| Constant | Value | Controls |
|---|---|---|
| `MAX_BLOCKS` | 60, phone 35 | Most blocks at once; the oldest that carry nothing are lifted out at the top |
| `FIRST` / `HANDFUL` | 34 / 14, phone 24 / 9 | Blocks in the opening drop and in each later one |
| `DENSITY` | 700 kg/m3 | Weight, so also how a block answers the hand |
| `FRICTION` | 0.52 | Grip between wood and wood |
| `BOUNCE` | 0.05 | How far a block jumps back |
| `ROLL_DRAG` | 14 rad/s2 | Slows a round block that touches something, its turning and its travel together. Slower than 3 cm/s for 0.3 s, it stops |
| `CONTACT_HZ` | 75 | How hard wood is. At the engine's own 30, slabs under a pile sank 1 to 3 mm into the table |
| `STEP` | 1/120 s | Fixed physics step; drawing blends the last two |
| `HAND_STIFF` / `HAND_DAMP` | 60 N/m / 0.9 | The spring between hand and block |
| `HAND_MAX` | 9 N | Strongest pull of the hand |
| `CLEARANCE` | 3.4 cm | Height at which a block is carried over what lies below |
| `THROW_MAX` | 3.2 m/s | Fastest throw |
| `NUDGE_M`, `NUDGE_HZ`, `NUDGE_FADE` | 22 mm, 3.8, 0.2 s | The knock against the table |
| `NUDGE_UP` / `NUDGE_UP_S` | 5 mm / 0.08 s | The hop that comes with it. A pile of 24 to 60 turns over about 1 to 10 blocks |
| `BATTEN` | 136 x 5 x 1.2 cm | The strip that clears the table. What tumbles over it is fetched on the way back |
| `SWEEP_START` / `SWEEP_MAX` | 0.32 / 1.05 m/s | Its speed when it meets the first block, and later |
| `SHUTTER` / `SMEAR_MAX` | 1/120 s / 24 px | How much a moving block smears, and the most it may |
| `SETTLE_FRAMES` | 40 | Pictures averaged into the final still |
| `PIXEL_CAP` | 1.5 | Highest pixel ratio |
| `R` | 1.9 mm | Rounding of every edge |

## How it is made real

**Light.** One sun, low from the left, comes through a window that is not in the picture. You see its bars, soft because they are far away, and the blur of a tree. Block shadows are sharp where a block touches and softer further off. A small room made in code, with bright panes and dark walls, gives the wood something to mirror. Sunlit surfaces pass their colour on, so a red block tints the wood beside it, and gaps between blocks go dark. The last millimetres before two things touch get their own dark line.

**Surface.** The grain runs through each block like real timber: stripes on the sides, rings on the ends. Beech has its small dark flecks. The paint is slightly uneven, chalky and pale near the edges. Corners are chipped to bare wood, many edges are not. The table has years of wide and narrow growth, boards of different tone, short scratches, dents, a little dust and a soft shine from the window. No two blocks are alike. All of it is calculated, no image files.

**Movement.** True size and true gravity, so a fall is as quick as in life. Heavy blocks follow the hand later than light ones. Letting go keeps the speed the hand gave. Fast blocks smear as in a photo. Things have a visible cause: the strip that clears the table is held by somebody just outside the picture. In 100 test rounds everything lay still within 5 s.

**The still.** Once nothing moves, 40 slightly shifted pictures are averaged. The sun is shifted a little too, so shadow edges lose their steps. Then drawing stops.

## Simpler version

Without a physics engine: film or render one drop, and let the page play it once. Without 3D: a photo of the pile. For a smaller version of this scene, fix the camera, leave out dragging, and store one simulated fall as positions over time, which saves the 1.65 MB.

## Reduced motion

A finished still pile, with no fall and no smear. The buttons work and show the result at once. A dragged block follows the hand and lands without a fall. Pause is switched off because nothing plays. The page reacts if the setting changes while it is open. Without WebGL 2, or if the graphics context is lost, there is `still-wide.webp` or `still-tall.webp`, a picture of a finished pile, and a sentence. Without script the same picture stands there. Make them again after changing the scene.

## What it costs

| | |
|---|---|
| This folder | 24 KB gzip |
| three.js, not minified | 431 KB gzip |
| Rapier | 1,653 KB gzip |
| Draw calls | 21 at rest, about 31 while blocks move |
| Triangles | about 37,000 with 32 blocks, 74,000 with 60 |
| Time between pictures, 1440 x 900, normal screen | median 16.7 ms, 95 in 100 within 16.8, longest 50 |
| Same, dense screen | median 16.7 ms, 95 in 100 within 33.4, longest 117. It drops to 0.8 or 0.64 of the pixels while blocks move and is sharp again at rest |
| 390 x 844, dense screen | median 16.7 ms, 95 in 100 within 16.8, longest 33 |

Measured in headless Chrome on the maker's Mac while it was also doing other work, over the opening drop, two more handfuls, a knock and a clearing. The phone line is a phone-sized window on that Mac, not a phone.

## Not checked

- Nobody has listened to the knocks.
- No real phone, no Safari, no Firefox, no screen reader.
- Frame time on a quiet machine.
- A physics engine that fails to download, and a tab that is really hidden (only imitated).
- The shadow of a fast block is not smeared, only the block is.
- On a phone, one to three blocks of 35 can still come to rest at or past the side of the picture.
- Pixel-ratio changes on a truly slow graphics chip.
