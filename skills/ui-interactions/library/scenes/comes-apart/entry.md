---
id: comes-apart
name: A product that comes apart
also_called: exploded view, product teardown, take it apart, disassembly, unscrewing, parts of a product
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), own movement code with a fixed step, lamps with soft shadows and mirrored neighbours worked out for every picture, no physics engine
weight: about 470 KB gzip, almost all of it three.js, and one still of about 35 KB
status: draft
---

## What it does

An old aluminium stovetop coffee maker on a worn kitchen table, with a window on the left. It opens taken apart: water chamber, funnel with ground coffee, rubber ring, filter plate, upper pot. Drag a part to the left and it goes together, piece by piece, and screws shut. Drag to the right and it unscrews: it sticks first, gives, climbs its thread, and after a little more than one turn it is free and lifts off. The plate, the ring and the funnel follow in the order they sit in, and hang still.

A slider does the same job, and so do the arrow keys. When it is apart, dragging beside it turns the whole thing; the button "Turn it round" does that in steps. Tap a part and it comes forward a little and leans to the visitor. One plain line says what it is for. The upper pot opens its lid as well, so the column inside can be seen. The same eight names and lines stand as text below the picture.

## When to use

Where the parts are the reason to buy or to trust: a tool that can be repaired, a pen, a lamp, a grinder, a pan. For spare parts and for care instructions. Once on a page, with few words beside it.

## When not to use

Not for a thing that nobody opens. Not with guessed insides: every part, its order and its thread must be true for the real product, or it is a lie with nice light. Not for more than about eight parts, not behind text, not in a list of products.

## Numbers

The thing is a common three-cup size, not one maker's model. From published sizes: height 160 mm, about 83 mm across the base, ring 50 x 65 x 4 mm. Published charts have a figure of 57 mm for this size without saying what it is; it is taken as the plate. No source was found for the thread, the walls and the length of the funnel. Those and everything marked "eye" were set by looking.

| Constant | Value | Controls |
|---|---|---|
| `PITCH` in `shapes.js` | 4 mm | How far one turn lifts the pot. Eye |
| `TURNS` in `shapes.js` | 1.2 | Turns until it is free. In the true shapes the ridges let go of each other after 1.11. Eye |
| `SHEET` in `shapes.js` | 0.8 mm | Thickness of funnel and plate. The cast walls are 3 to 4 mm. Eye |
| `FREE` in `move.js` | 0.5 | Half of the way is thread, half is lifting. Eye |
| `APART` in `move.js` | 77, 93, 105, 142 mm | How high funnel, ring, plate and pot hang. Unequal on purpose: each needs its own room. Eye |
| `LEAVES` in `move.js` | 24, 42, 30 mm | Height of the pot when ring and plate leave it, and when the funnel begins to follow. Eye |
| `TIGHT` / `TIGHT_OVER` | 42 / 0.02 | How hard it sticks when it is shut, and how soon that is over. The hand goes 4 percent of the way (about 80 px at 1440) before it gives. Only against opening. Eye |
| `THREAD_RUB` / `LIFT_RUB` / `AIR` | 7 / 1.6 / 3.2 | What slows it: in the thread, in the air. Eye |
| `QUICK` in `move.js` | 21 to 34 | How readily each part answers. The light ones are a hair sooner. Eye |
| `PACE` in `move.js` | 1.8 and 0.3; 1.45 and 0.24 | Fastest it can go, for a drag and for the slider: turns a second in the thread, metres a second when it is lifted. A quicker pull does not go faster; the pot catches up with where the hand went. Eye |
| `STEP` | 1/240 s | Fixed step of the movement; the drawing blends between two |
| `START` in `scene.js` | 1 | Opens apart. 0 opens it shut |
| `GRIP` | 1.15 | In the thread the front of the pot goes this much further than the hand. Unscrewing takes about 920 px at 1440 x 900, so two grips, as in life. Eye |
| `LIFT` / `LIFT_MAX` | 0.25 / 330 px | Width of a drag that lifts it all the way. Eye |
| `KEY` / `ROUND` | 4 percent / 45 degrees | One arrow key, one press of the button. Eye |
| `WIN` in `look.js` | 0.66 x 1.68 m, 0.85 m away | The window. It goes on 0.3 m below the table top, so that the hanging pot has something to mirror. Only what is above `roof` is bright sky, so the light comes from above and the hanging parts throw their shadow on the table that is in view. Eye |
| `EXPOSURE` / `FILL` | 3 / 0.22 | Brightness, and what the dim room gives back. Eye |
| `AVERAGE` | 64 | Pictures averaged once it is at rest |
| `HUSH` / `MELT` | 12 / 0.5 s | The average begins to come up through the last moving picture after so many, and takes so long. Eye |
| `PARTS` | 1 to 0.4 | Share of the width drawn while it moves; steps down on a slow machine |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**The parts.** All made in code, in millimetres, with real walls. The chamber is hollow. The plate has 127 holes. The thread is a real ridge on the chamber and a real groove in the pot, so what is seen between them is what lets go. The lid turns on its pin.

**The movement.** One number says how far it is apart, and the hand pulls that number like a spring. Turning and climbing are one thing while the ridges hold, so the pot never slides up through its thread. After that, each part follows by itself and may never pass the one above or below. Seats stop dead, without a bounce. Let go and it runs on for half a second to a second. There is no timed animation; the slider pulls the same way as a hand. No pull can spin the thread faster than a wrist could.

**The light.** The window is sixteen lamps, bright above the roofs over the road and dim below, the room nine more, and each has its own shadow. A shadow is sharp where a part nearly touches and wide where it hangs high, on the table and on the parts below. It is worked out again for every picture, so it follows.

**The metal.** It is not a picture of metal. Each point looks along its mirror direction, wider or narrower with the roughness of its surface. There it finds the window with its bars, the table with the shadow of the pot on it, the dark wall, or the next part, which mirrors in turn. Cast, turned and pressed surfaces have their own roughness and grain. The large facets were rubbed on a belt long ago: fine level lines, a shine drawn out up and down, and a dull film that takes colour out of what they mirror. Joints are dark because little light gets in, not because a line was painted there.

**Traces of use.** Dull patches and fine scratches, a foot browned by the flame, chalk in the chamber, dirt in the thread, a dried drip under the spout, and rings of coffee on the table. No name and no sign of any maker.

**Moving and resting.** While it moves the picture is drawn a little coarser. At rest, 64 pictures with slightly shifted lamps are averaged in about a second, and then the drawing stops. Both kinds of picture use the same sum for the metal. If they differ, a part that stands still changes its look each time the hand starts or stops, and everybody sees it.

**What went wrong first.** Everything a mirror sees must be blurred by the angle, not by the distance: the edge of the table was razor sharp in the lower facets and looked like a wet stain. And what a wide blur meets must not be lit at one single point, or the inside of the pot looks like marble. The table's dull shine must be mixed from everything that stands in its way: taking only the nearest thing drew a hard, straight edge of light where handle and pot changed places. And a shiny part that leans too far to the visitor mirrors only the table and turns to cardboard.

## Checked against the real thing

By calculation, not by looking (`node move.test.mjs`):

- Parts inside each other on the whole way, 0 to 1: 0.000 mm.
- Clear air when a part has come forward: 3.9 mm for the plate, 4.3 for the chamber, 5.3 for the ring, 9.3 or more for the rest.
- The handle and the valve turn into view by the shorter way when they are chosen from behind, from 70 starting angles each.
- 300 random, wild drags: the order of the parts always held, and it never went past its ends.
- Let go at 0.3 to 3 ways a second: still after 0.47 to 0.82 s.
- As fast as it goes, a drag: 1.80 turns a second, 0.30 m a second, 1.8 s for all of it. The slider: 1.45, 0.24 and 2.05 s.
- Home and the slider at its end always screw it quite tight, from anywhere.
- The same drag, drawn at every, every second and every third picture of the screen, ended at 0.348 each time.

Measured in the picture:

- 55 places on the chamber, which never moves, moving picture against 64 averaged ones: on average 1.2 of 255 apart, the worst 4.3.
- The hanging parts take up to 33 percent of the brightness from the table right of the chamber.

No photograph of a real one was laid beside it.

## Simpler version

Two finished stills, shut and apart, faded into each other by a switch, with the list of parts beside them. No library. Do not slide cut-out parts up and down over one background: the shadows and the mirrored neighbours stay behind, and that is what makes it look cheap.

## Reduced motion

It stands finished and apart. The drag, the slider and the keys still work, at once and with nothing running on. A chosen part is simply in front. The scene follows the setting if it changes while the page is open. Nothing on the page ever moves by itself, so there is no Pause button.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished scene. They stand there while the real one is being made, and stay when there is no WebGL, a lost context, no library or no script. The controls are then hidden and one sentence says it is a still; without script only the title is left, and the list of parts below. Make them again after changing the scene.

## Hand and keyboard

Moving a finger up or down scrolls the page and leaves the pot alone. The slider takes arrow keys, Home and End, and says in words where it is ("half a turn", "all apart"). Tab goes from the slider to the button and then through the eight parts from top to bottom; each comes forward and shows its line. Escape puts it back.

## What it costs

| | |
|---|---|
| Files, gzip | page 4 KB, scene 35 KB in four files, three.js 433 KB in two files; one still |
| Live drawing | 34 draw calls and 1.49 million triangles, most of them for the shadows of 25 lamps |
| One moving picture, 1440 x 900 at ratio 1.5 | 14.4 to 15.1 ms apart, 11.2 ms shut; with 62 percent of the width 10.5 and 7.4 ms. The same sum took 21 to 38 ms while the machine was busy |
| Frame gaps while it moves, 1440 x 900 at ratio 1.5 | median 16.7 ms, 95 in 100 within 17.3 to 26.3 ms, longest 63 ms, over five runs; one more run on a busy machine had a median of 21.6 and 31 ms |
| Before the live scene is shown | 0.52 to 0.55 s on three openings in a row; up to 2.1 s earlier, on a busier machine |
| At rest, scrolled away, hidden | draws nothing (the hidden tab was simulated) |

Measured in headless Chrome on a MacBook with M1 Pro from a local server, 28 December 2026, while other jobs were running, so the figures are noisy. The metal is the price: it leaves little to spare on this machine, and a weak one will get a coarser picture while it moves.

Text contrast, worst pixel behind the words, over five states at seven sizes from 320 x 640 to 1920 x 1080: 5.90 to 1.

## Not checked

Real phones, Safari, Firefox, screens faster than 60 pictures a second, a weak graphics chip, and a screen reader.

Known to be simpler than the real thing: the funnel has no perforated floor, because the coffee hides it. In the mirrored neighbours the spout and the valve are missing. The boards of the wall are plain. The bars of the window cannot be made out in the flat facets: they are dull, and a flat face shows only a few degrees of the room. A blurred, bent reflection of the parts below shows under the spout when it points at the visitor and the pot leans.

Assumed, not confirmed by the owner: that it opens apart, the colours, the typeface, the wording, and that a chosen part leans to the visitor.
