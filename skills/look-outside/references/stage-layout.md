# Laying a page out in a scene

Read this when a page and a 3D or drawn scene share the screen, before you place anything. It comes from one real build:
this kit's home page, a dark stage with fifteen lamps on a cable, in plain WebGL2 without a library. One page is one page:
take the methods, not the numbers and not the lamps.

## 1. The page leads, the scene follows

The scene is one fixed canvas behind the page (`position: fixed; z-index: -1; pointer-events: none`). Words, buttons and
links are ordinary HTML in ordinary order on top. Nothing readable is drawn into the canvas.

- **Measure the page, then place the scene.** Read where the headline, the gap and the buttons are, and turn those pixels
  into points in the scene. Objects then fill the gaps the words leave, at every width. Fixed 3D positions fit only the
  window they were tuned in.
- You need two small functions: *page to scene* (a pixel and a distance give a point) and *scene to page* (a point gives a
  pixel). Everything that must line up goes through them.
- **Let words and objects share one curve.** If names hang from a cable, work the curve out once, in pixels. The HTML names
  and the drawn lamps both read it, so they cannot drift apart.
- Measure again when fonts have loaded, when a section changes height and when the window changes, not on every frame.
- Size the canvas in `lvh`, or a phone's address bar redraws it each time it comes and goes.

## 2. One camera stop per section

Write the page as a list of stops, each tied to the measured top of a section: angle, distance, height, how far the
picture is slid sideways or up, and what the objects do there. Between stops, blend with a slow start and end.

- **Slide the picture, not the words.** Moving it inside the frame clears room for the text of that section.
- One idea per stop: pieces apart, pieces together, lamps on. The scroll then tells the story in order.
- Give the phone its own list of stops and its own arrangement, not a smaller copy: fifteen lamps on one cable became three
  cables of five.
- **A long section needs several stops,** for example one at each new group. With one stop for a whole gallery the scene
  became wallpaper.
- A stretch where the scene stands still while names light up needs a tall section with a sticky inside. Keep it short:
  every screen of it is scrolling the visitor has to do.

## 3. Break the grid with rules, not with chance

Free placing without rules looks broken; equal columns look stiff. These rules sat between the two, for many cards of
different height:

- widths from a short list of uneven shares, now and then one large one alone and one small one slipped in as a third;
- tops of neighbours never level, and never the same step twice: 56 px plus 0 to 80 px, different for each card. With exactly
  56 px every time, three cards read as a staircase;
- **the side edges are uneven too.** Leave the outer cards spare width so they follow the swing. With uneven widths alone, 97
  of 219 cards still shared two straight edges and it still felt like a grid. Count how many share an edge: it is now at most 4;
- the whole group swings slowly from side to side, two sines of different length;
- a least width that every card still works at, and one column below about 760 px;
- the next group starts beside the end of the last one, so there is no empty band;
- **what has been seen keeps its place.** After filtering or a change of height, hold still the card in use, or the first
  one on screen, and correct the scroll. Turn off `overflow-anchor` if you do this yourself,
  and then try every change that adds or removes much: clearing an empty search threw people to the end of the page.

`left` and `top` say where a thing lies. `transform` says only how it travels. Keep the two apart, and test clicks and hover
against where it lies, or a card slips away from the hand as it turns flat.

## 4. Useful means flat and still

Depth belongs to coming and going. In the middle of the screen a card lies flat, unturned and sharp. It also comes flat when
the pointer or the keyboard focus is on it, wherever it is, but never while a finger or mouse button is down on it. A press
inside an embedded frame counts too, and the page does not hear of it by itself. Leave the outermost few pixels of a tilted
card out of this, or it flickers.

Keep the flat zone small. When it was wide, only the screen's edges showed any curve and the page felt rigid again.

Something invisible or too faint to read must not catch clicks: unlit names took clicks meant for the buttons under them.

Going away, darken a card before you make it see-through. Otherwise the lights behind shine through its words like stains.

## 5. Words in the light

- Tell the scene where the words are, as soft boxes, and let it **hold down strong light there and leave weak light
  alone**, so there is no patch to see. A soft dark shade in CSS does only the last bit.
- **What has just lit up or changed is the loudest thing on screen at that moment,** and it is where the eye already is. A big
  still heading above a small changing name is the wrong way round, and people miss the change. Show someone one frame and
  ask what just changed.
- **Cards should look as if they are in the same place as the scene.** On that dark stage flat web cards looked pasted on, so
  they get thickness and an edge the lamps catch. A flat, bright or drawn scene may need something else, or nothing.
- **No solid bar over the scene.** Let a header stand on the scene with a soft shade in its own dark, and check its links on
  real pixels while content passes under it.
- Big headings can follow the scene's line, word by word. Keep each heading one text for a screen reader.

## 6. Four pages, not one

Build and look at each:

1. **Full.** The canvas starts after the first paint, so words never wait for it. It fades in over a plain background of the
   same darkness.
2. **No scene:** no WebGL, a lost context, a failed shader, or a machine far too slow. The page changes its layout as well,
   with shorter empty stretches and a flat drawing instead. When it happens halfway, keep what is on screen in place.
3. **Reduced motion:** no clock. One finished picture for each place on the page. React when the setting changes while the
   page is open, and draw the still picture again after a change of window size.
4. **No script, high contrast, print:** an ordinary page with every word on it.

## 7. Keep it cheap

- Full rate while something moves, half after two quiet seconds, nothing when hidden or behind a full-screen dialog.
- On a slow machine make the picture coarser, not the page slower. Watch 50 frames, go to 0.8 of the size, and undo the step
  when it gains less than 8 percent. **Try again after a rest.** A laptop in Low Power Mode shows only 30 pictures a second;
  that was first taken for a weak machine, and the scene froze for good. Frames over 200 ms get the page without the scene.
- Do all reading of positions before any writing of styles.
- Cap the pixel ratio (1.5 there, and 1.2 in practice on dense screens). Draw haze and reflections at a third of the size.
- Read `../../marketing-website/references/tech-guardrails.md` before adding a 3D library.

## 8. Before you show it

Take a picture at every stop, at desktop, laptop height, 390 px and 320 px. At each: is every word readable, does an object
cover a word or sit half out of the frame by accident, and does it still look composed with the scene off? Then scroll with
`--track` on what moves most, and click things while they turn.

**Then review ordinary use, not only the picture.** After the chosen sketch was carried over, three reviews found 19 faults,
5 of them serious, and most were in plain use: searching, clicking in tilted cards, a 30-picture screen. A sketch does not
show those. If you keep the sketches, keep a saved copy of the page beside them: they break when the live page changes.

## What that build measured

Headless Chrome on a MacBook with M1 Pro, local server, 28 December 2026, before the gallery moved to its own page.

| | |
|---|---|
| Script | 79 KB, 29 KB compressed, no library |
| Frame time | median 16.7 ms, longest 33.4 ms |
| Opening, once, on an earlier version | first content 156 ms, layout shift 0, one long task of 454 ms |
| Lowest contrast found on the lit scene, samples only | headings 6.0, names 6.4, install text 8.3 (4.5 with another method earlier) |

Not measured: words on a card while the fog darkens it. Not checked: real phones, Safari, Firefox, a trackpad, a screen
reader, a weak graphics chip.

**Not known yet:** whether visitors like such a page better or find things as fast. A page people work in all day should not
be one.
