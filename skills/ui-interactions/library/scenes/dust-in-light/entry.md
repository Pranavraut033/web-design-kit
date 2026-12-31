---
id: dust-in-light
name: Dust in a beam of light
also_called: dust motes, sunbeam particles, light shafts, god rays
kind: scene
technique: three.js 0.188.0 (WebGLRenderer), room averaged from many pictures once, about 260,000 to 520,000 grains moved on the graphics chip, no physics engine
weight: about 455 KB gzip, almost all of it three.js, and one still of 36 or 55 KB
status: draft
---

## What it does

Low morning sun comes through a tall window onto a baker's bench. Flour dust hangs in the light and disappears where the window bars throw their shadow. Move a pointer or a finger through the light and the air goes with it: specks shoot off, curl round and take a few seconds to calm down. Tap the flour, or press "Clap the flour", and flour bursts off the heap in uneven fingers, tears into curls, and hangs as a thin veil for about ten seconds.

## When to use

For a place or product where light and calm are part of the story: a bakery, a workshop, a museum, a room to rent. As the opening picture of a page, once, with few words over it.

## When not to use

Not behind long text, prices or forms. Not where the page must show something in the first second. Not more than one on a page. Not for a clean, dust-free promise: to some people dust means dirt.

## Numbers

All tuned by eye, except the sizes, which are in real metres. They stand in `scene.js`, most of them at the top.

| Constant | Value | Controls |
|---|---|---|
| `SAMPLES` | 192 | Pictures averaged into the finished room |
| `FIRST_LOOK` | 72 | How many of them must be ready before the scene is shown |
| `WIDE` | 512, small screens 256 | Grains in a row. On a small screen half as many, each counting double |
| `DUST_ROWS` / `BANK_ROWS` / `BANKS` | 128 / 224 / 4 | 65,000 specks in the shaft; 115,000 grains of flour in a clap; four claps in the air at once |
| `GRAIN` | 5.4e-7 m2 | How much one grain hides. Raise it for a thicker cloud; past twice this it turns to cotton |
| `swirls` | 12, from 36 to 2 cm | Sizes of rolling air. Small ones are weaker and quicker |
| in `airPass`: `sp`, `el` | 0.12 to 1.9 m/s, 7 to 77 degrees | Speed and angle of the flour leaving the heap; most of it slow and low |
| in `airPass`: `sink` | 0.006 to 0.056 m/s, lumps 1.5 | How fast flour comes down |
| `STEP` | 1/60 s | Fixed step of the air; the drawing blends between two steps |
| `DRIFT_M_S` | 0.016 | Speed of the still air, metres a second |
| `STIR_M` | 0.024 | One push for every so much of the hand's way |
| `PUSH_RADIUS_M` | 0.07 | Width of the push behind the hand |
| `PUSH_MAX_M_S` | 1 | Fastest push |
| `PUSH_CALM_S` | 0.6 | Time for a push to fall to about a third |
| `lag` | 0.03 to 0.15 s | How late each speck follows the air |
| `LENS_M` | 0.017 | Lens opening: how soon things go out of focus |
| `SUN_SPREAD` | 0.0065 | Half-width of the sun in radians. The real sun is about 0.0047 |
| `SUN` | 1, -0.56, 0.4 | Direction of the light, for shadows, haze and dust alike |
| `MAX_RATIO` | 1.5 | Highest pixel ratio |

## How it is made real

**Light.** The room stands still, so it is lit once, properly, and kept. 192 pictures are averaged. In each one the sun sits at a slightly different point of its disc, the sky light at another point outside the window, the light thrown back by the bench at another sunlit spot, and the camera at another point of its lens. The grid of the shadow map shifts a little each time as well, and three.js's own shadow softening is switched off: its noise is the same in every picture and left fine teeth on the edges. Averaged, that gives shadows that are sharp at the foot of a thing and soft further off, dark joins, light on the undersides, blur away from the focus and smooth edges, with ordinary three.js lights and materials.

**Surface.** Every texture is made in code: boards with rings, pores, knife cuts and stains, flour rubbed in around the heap and under the pin, glaze with specks and a bare clay foot. Shine is uneven everywhere. The boards are separate, none quite level with the next, and each has its own brown. The side of a thing that faces the sun casts its shadow (`shadowSide`); with the usual setting a bright line ran along the foot of the rolling pin and it seemed to float.

**Dust.** One small sum works out where the sun gets through the panes. The haze, the specks and the flour all use it, so the shadows of the bars line up in the air and on the bench. A speck outside the light is not drawn. Most specks can hardly be seen, a few are bright: that uneven spread is what makes it dust and not snow. They gather in streaks and leave gaps. Some are flat flakes that flash for a moment as they turn, a few are short threads. Specks near the lens are wide and pale, fast ones stretch to a short soft smear.

**The flour.** The first version drew the cloud from 54 soft balls. It looked like cotton wool, and the owner said so. Now it is only grains, each almost invisible. Where many lie behind each other the cloud is thick, at the edges it is single grains, and the bench shows through. Folds and curls are not drawn: they appear because the air pulls the grains into sheets. The cloud is also drawn as the sun sees it, which gives the shade on its far side and on the bench.

**Movement.** One air moves everything: slow waves, twelve sizes of swirl, and pushes. A push is a small rolling ring: forward in the middle, back round the outside. A hand and a clap both make pushes. The flour leaves the heap fast, is stopped by the air within about a fifth of a second, is torn by swirls that die down in a few seconds, and then only drifts and sinks. Small lumps fly up and fall straight back. How hard a hand pushes comes from the times of the pointer events, so a slow screen does not push harder.

## Simpler version

A photo or one finished still of the room, with about 200 small dots on a 2D canvas, clipped to the shape of the shaft and moved by a few slow waves. No library. The specks no longer pass behind things and the puff is left out.

## Reduced motion

Nothing moves. The finished picture stands with its dust in the air. "Clap the flour" shows the cloud at once, and the same button, now "Let it settle", clears it at once. Play stays available for anyone who wants the movement. The scene follows the setting if it changes while the page is open, but a visitor's own Pause stays.

## Without WebGL or script

`still-wide.webp` and `still-tall.webp` are pictures of the finished room. They stand there while the real one is lit, and stay when there is no WebGL, a lost context or no script. Make them again after changing the room.

## What it costs

| | |
|---|---|
| Files, gzip | page 2 KB, scene 21 KB, three.js 431 KB in two files, rounded box 2 KB; stills 55 KB wide or 36 KB tall |
| Live drawing | 2 draw calls, 4 while flour is in the air, plus one pass that moves all grains |
| Frame gaps, 1440 x 900, dense screen | median 16.7 ms at rest and in a clap; over one clap and then five quick ones 95 in 100 within 50 ms, longest 83 ms, and the picture gets coarser (pixel ratio 1.2) |
| Frame gaps, phone-sized window on the same Mac | median 16.7 ms, 95 in 100 within 16.7 ms |
| Change of window size | longest gap 16.8 to 50 ms in three runs; the old picture is cropped, not stretched, until the new one is ready |
| Before the live scene is shown | 1.6 to 5.2 s here; the still is there meanwhile |

Measured in headless Chrome on a MacBook with M1 Pro from a local server, 1440 x 900 at pixel ratio 1.5, 28 December 2026, while many other jobs were running, so the opening times are on the slow side. The opening is the real price: the graphics chip works hard for a moment, and again after every change of size.

## Not checked

Real phones, Safari, Firefox, screens faster than 60 pictures a second, a weak graphics chip, and a screen reader. The step that lowers the pixel ratio on slow machines was written but not seen working. That a stir is as strong at 30 pictures a second as at 60 follows from the code and was not measured. The flour heap does not change shape when it is tapped, and no flour is left on the bench where the cloud came down. The opening time and the change of window size were measured with the first version of the flour.
