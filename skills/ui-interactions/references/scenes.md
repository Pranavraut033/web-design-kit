# Large motion: the scene library

Eight so far. Each is a whole picture that moves, not a button effect. When a page should have one and how to ask the owner:
`marketing-website`'s `references/big-motion.md`. How to make your own look real: `realistic-scenes.md`.

`https://webdesignkit.pranavraut.dev/scenes/<id>/demo` is the scene (open it and use it). `library/scenes/<id>/entry.md`, in this skill's folder, holds every number, costs, and
what was not checked. The code is online beside the demo: load the page's source (`curl -L`), then the files it imports, such as
`https://webdesignkit.pranavraut.dev/scenes/<id>/scene.js`. If that address does not open, say so and work from `realistic-scenes.md`.

| id | What the visitor sees and does | Fits | Not for | Download | Lighter version |
|---|---|---|---|---|---|
| `dust-in-light` | Sun through a window, dust in the beam. A hand stirs it, a tap sends up a thin cloud of flour | A place: bakery, workshop, museum, a room to rent | Behind long text; "clean" products | 455 KB | One still, about 200 dots on a 2D canvas |
| `turn-the-object` | One thing you turn by hand. It has weight, coasts and stops. The finish can be changed | One product whose back or surface matters | Lists of products; exact colour matching | 450 KB | 36 photos or renders, swapped as the hand moves |
| `fall-and-pile` | Solid things fall, knock and pile up. Pick up, throw, clear away | Products people like to handle: toys, stones, parts | Work screens; one single object; soft things | 2.1 MB | A short film of one drop, played once |
| `hang-and-swing` | Things hang in a row on a wall in window light. Brush along them, pull one aside, let go: they knock and swing, each at its own pace | Real things on a wall: kitchen, workshop, tools, keys, bags on hooks | Cloth, chains, plants; one single object; long text | 473 KB | A photo of the row; or two or three cut-out pictures turning at the hook |
| `touch-the-water` | Clear water in an old stone trough. Tap for rings, draw a wake, hold and let go for a drop | Water, stone or calm as part of the story: garden, bath house, spring, skin care, hotel | Sea, rivers, splashes; pages that must be ready in the first second | 460 KB | One still, one ring drawn on a 2D canvas for each tap |
| `sun-on-the-wall` | Sun from a window crosses a room. Drag to change the hour, or play the whole day | Light as a reason to choose: a house to rent, an architect, windows, blinds, paint | Proof of how sunny a real home is, unless its own place and window are put in | 468 KB | Three to five stills of the same room, faded as the hour changes |
| `picture-of-grains` | A picture made of loose coloured sand in a tray. Draw through it, knock it; the same grains go back, or form a second picture | A maker, a craft, a museum, a material; one thing with a strong outline on a plain ground | Faces, logos, small print, anything people must judge exactly; behind text | 480 KB, plus a still of 170 to 300 KB | Two photos of sand pictures and a slow fade |
| `comes-apart` | A product you unscrew by hand. The parts lift off in their true order; tap one to read what it is for | Things that can be repaired or cleaned, where the parts are the reason to trust: tools, lamps, pens, pans | Things nobody opens; insides you would have to guess; more than about eight parts; text on top | 470 KB, plus a still of 35 KB | Two stills, shut and apart, faded by a switch, with the list of parts |

Nearest match for something else ("snow", "sparks", "smoke": `dust-in-light`; "a watch", "a bottle": `turn-the-object`; "coins",
"sweets", "letters that fall": `fall-and-pile`; "lamps", "signs", "medals", "bells": `hang-and-swing`; "a pond", "a bowl", "tea": `touch-the-water`; "blinds",
"seasons", "opening hours": `sun-on-the-wall`; "dots", "a picture that
dissolves", "beads": `picture-of-grains`; "exploded view", "what is inside", "how it is built": `comes-apart`). None fits: invent one with `realistic-scenes.md`.

## Using one

1. **Get the yes first** for the download size and for each library (three.js, and Rapier for things that pile up). Offer the lighter
   version in the same question.
2. **Change the subject, keep the method.** The bakery, the jug and the blocks are examples. Put in the owner's own object, light
   and place, or every site gets the same jug. Keep the light set-up, the fixed step, the pause and the fallbacks.
3. The demos load their libraries from `../lib/`. In a real project install the same pinned versions with its package manager; the bundler
   makes them smaller.
4. **Keep the safety parts:** a real picture before and without WebGL, reduced motion, keyboard, a finger that can still scroll, drawing
   nothing at rest or off screen.
5. One per page. Load it only when it is near the screen, after the words.
6. Tested only in desktop Chrome on a fast Mac. Try a real phone before publishing, or tell the owner that nobody has.
