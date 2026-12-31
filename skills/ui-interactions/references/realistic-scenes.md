# 3D that looks real and moves well

Read this before the first line of a 3D scene. Checked against three.js 0.188 (December 2026) and tried in the scenes of
`scenes.md`. "Start" marks a number to begin from, set by eye. Pin the exact version: names and light change between releases.

Elsewhere: when to use it and how to ask, `marketing-website`'s `references/big-motion.md`; a scene behind a page of words,
`look-outside`'s `references/stage-layout.md`; loading budget and installing, `marketing-website`'s `tech-guardrails.md` and
`engineering.md`.

## 1. The order that works

1. Find a photo of the real thing in the light you want, or describe one exactly: where the light comes from, the darkest spot,
   the shape of the highlight.
2. **One object, plain grey.** Light, shadow, contact and edges until the screenshot could be a photo of a plaster model.
3. Materials. 4. Movement. 5. Effects, if anything is still missing. Usually nothing is.

Look at your own screenshots at every step and name the one thing that gives it away. Fix that, then look again.

## 2. Light

- **Something to reflect.** Set `scene.environment`, or gloss and metal look dead. Build a small room in code (a bright window
  with bars, dark gaps, a dim wall) and pass it through `PMREMGenerator.fromScene`. `RoomEnvironment` is the quick stand-in.
- **One main light** that casts the shadow, from the same side as the window in the reflection. Start: `DirectionalLight` 2 to 4,
  environment 0.3 to 0.6. Extra fill light flattens shape; in 0.188 it adds reflections as well, so keep it very low.
- **Shadows fit the object.** Shrink the shadow camera to the scene and set its near and far; the default box is far too large.
  `normalBias` is in metres: start near 0 and raise it only until the stripes go. Sharp at contact, softer further away.
- **Contact.** A small soft dark patch where things touch. Without it everything floats. For a still object draw it once.
- **Tone and exposure.** The default is no tone mapping. Neutral stays closest to a given colour under white, even light; AgX and
  ACES give mood and lose some colour. Nothing guarantees an exact brand colour: do not promise it.
- **Lens.** Start: `setFocalLength` 50 to 85 for objects, 24 to 35 for rooms. Set `camera.aspect` first, call it again on every
  resize, and step back on narrow screens until the object fits.

## 3. Shape and surface

- **No razor edges.** Round every edge a little: 1 to 3% of the shortest side. `RoundedBoxGeometry`'s default is 10 cm.
- **Uneven shine.** Vary roughness with one large and one fine noise, plus or minus 0.05 to 0.15. Perfectly even gloss is plastic.
- **Metal is 0 or 1.** No pure black or white colours. Colour textures are `SRGBColorSpace`, all others are not.
- **True size:** one unit is one metre. Physics, shadows and texture scale all depend on it.
- **Small differences** between repeated things: a degree or two of turn, a little colour. Use a fixed random seed.
- **Glass** shows only what is inside the 3D scene, never the page behind the canvas, and costs an extra pass.
- Start, roughness: polished metal 0.05 to 0.15, glaze 0.1 to 0.25, brushed metal 0.25 to 0.4, painted wood 0.5 to 0.7, raw wood
  0.6 to 0.8.
- **Leave out what code cannot make:** faces, animals, plants, draped cloth, food. Use a photo, film or a proper model.

## 4. Movement

- **Smallest tool:** a hand-written spring, pendulum or drag for things that follow, hang or drift. A physics engine only when
  things collide and stack: Rapier, from the site's own files (not three's add-on, which loads it from another company's server).
- **Floaty?** Check the size first, then the damping. A one-metre drop takes 0.45 s. Bounce is low: wood 0.05 to 0.2.
- **A longer string swings slower.** Heavier things are not slower; they answer less to a push and keep going longer.
- **Loose parts are late.** The big part first, the small one after, and settling last.
- **Rubbing stops things, air only slows them.** Use both, and let everything come to a real rest.
- **Fixed step, drawn between the last two states,** or it stutters. Cap a long frame at 0.1 s. Follow with `MathUtils.damp`, never a
  fixed `lerp`. `Timer` replaces `Clock` and needs `update()` every frame.

## 5. Smooth

- **Fewer pixels first:** cap the ratio at 1.5, lower it when frames are slow, try again after a rest.
- **Ready before shown:** set the lights, `await compileAsync`, draw one hidden frame, fade in. With a composer, compile through it.
- **Keep the edges smooth.** Effects drawn through a composer lose the edge smoothing unless its target has `samples: 4`.
- Freeze shadows that do not change (`shadowMap.autoUpdate = false`). Draw repeated shapes as instances.
- Draw nothing when it is at rest, off screen or in a hidden tab.

## 6. Check

1. Side by side with the photo, same size, then both in grey: darkest spot, shadow edge, highlight shape.
2. Hide the contact patch. If nothing changes it was too weak.
3. Crop each material: can someone name it?
4. Read recorded frames of a start, a release and a stop (`auditor`'s `record.mjs`). Same path at 30 and 120 frames a second.
5. Reduced motion, no WebGL, keyboard, 390 and 320 px, words over the brightest and the darkest spot.
6. A desktop browser proves nothing about a phone. Without a real one, write "not tested on a phone".

## 7. What gave the first eight away

Found by someone who had not built them. Look for these in yours.

- **A bright line under a resting object,** so it hovers: the shadow is cast from the wrong side of the shape. Set the material's
  `shadowSide` to the side facing the light.
- **Fine teeth on soft shadows** when many pictures are averaged: three's own shadow softening repeats the same noise in each one.
  Switch it off and let the averaging soften them.
- **A crisp line round a glossy thing** where table meets wall in the mirror room. End the mirrored table sooner and fade it out.
- **A cloud like cotton wool:** made of a few dozen soft balls. No tuning saves it; the owner saw it at once. Use very many grains, each
  almost invisible (100,000 on the graphics chip), carried by swirls of many sizes. Thick only where grains overlap, so you see through it.
- **Dust like snow:** round dots of one size, spread evenly, drifting in step. Make most hardly visible and a few bright, let them gather
  and leave gaps, let some flash as they turn, and give the air swirls down to a few centimetres.
- **A pink or green tint in a thick cloud:** grains too faint for a half-float picture. Draw fewer, each at least 0.0025 strong.
- **Wood like corduroy:** evenly spaced lines. Mix wide and narrow rings, different boards, wear, and shine from the window.
- **Round things that roll for half a minute.** Slow turning and travel together once they touch something.
- **Blocks sinking into the table:** Rapier's contacts are soft by default. Raise `contact_natural_frequency` and measure it.
- **A push that is stronger on a slow screen:** take the hand's speed from the event times, not from the frame.
- **An empty box** while it loads or without WebGL: save a still of the finished scene and show that.
- **One hard pull and everything vanishes:** two shapes crossing exactly gave a direction of zero, then a division by zero, and the bad
  number spread to all of them. Always give a real direction, put a thing back at rest if its numbers go bad, and test hundreds of hard pulls.
- **Two things slide through each other.** Let things whose outlines meet always knock sideways.
- **A held thing trails behind the hand** as if on elastic. Turn it until the held spot lies in line with the pointer.
- **Crawling dots along thin metal edges while it moves:** the rounded edge is narrower than a pixel. Spread the shine where the surface
  turns quickly inside one pixel.
- **A pane of glass lying in the water:** a mirrored post with razor edges. Water outdoors is never quite flat: blur the mirror image more
  the further away the thing is, and don't let it end in the middle of the water.
- **A quick tap that does nothing:** it began and ended between two pictures. Let every touch last at least 60 ms in the scene.
- **Furniture that floats** when it stands out of the sun: legs need a thin dark contact line and a small soft shade in dull light too.
- **A black picture after a jump from bright to dark:** the slow eye lagged too far. Limit how far it may lag.
- **A flicker when dragging through time:** a short event, here a cloud, flashes past. Show such events only while time runs by itself.
- **A show that ends in the dark:** end it where it started, in the good light.
- **The visitor's own Pause** forgotten when a setting changes. Their choice wins.
- **A hard edge of light on a dull table** where two things change places in its shine: only the nearest one was mirrored. Mix in everything
  that stands in the way, each by how much it covers.
- **A shiny part that turns to cardboard** when it leans to the visitor: now it mirrors only the plain table. Lean it less.
- **Metal that changes its look when the hand stops:** the moving and the finished picture work out the light in different ways. Use one way.
- **Parts that pass through each other,** or a pot that slides up its thread. Tie turning to climbing, keep the true order, and measure the
  overlap over the whole way.
- **The chosen thing is hidden behind another:** turn it into view, by the shorter way.
- **A picture that appears as a hole first,** because grains leave before the new ones come. Let the last one on each place wait for the next.
- **Heaps that stand like walls** or rise over the edge of the tray. Dry sand lies at 30 to 35 degrees: pour a heap and measure it.
- **A few grains stuck in the old picture,** in 6 of 300 changes. Looking would not have found it: repeat a change hundreds of times and count.

**Nothing moves around it?** Light the room once: average 40 to 200 slightly shifted pictures (sun, lens, edges), keep the result and draw
only what moves on top. That gave the most realism for the least work per frame.
