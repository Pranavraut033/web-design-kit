---
name: ui-interactions
description: Pick and build UI interactions and microinteractions by name from the owner's collection of 219+ entries, each with a plain description, numbers and a working HTML demo (ripple, press scale, hold to confirm, rubber-band and stretch overscroll, pull to refresh, swipe actions, bottom sheet detents, shared element and zoom transitions, skeleton shimmer, squash-and-stretch toggle, magnetic button, text effects, iOS, Android/Material and Awwwards-style web). Use whenever the user asks to add motion, animation, feedback, a gesture, a transition, a hover or press effect, a loading state or "make it feel native / alive / less flat", half-remembers an interaction ("the button that fills while you hold", "the scroll that stretches"), asks what an interaction is called, or wants a demo of one, in any stack (CSS/JS, React, SwiftUI, Compose, Flutter). Not for choosing colours, type or brand (brand-first-design), and not for component structure, tokens or Tailwind clean-up (ui-builder).
metadata:
  author: Pranav Raut
---

# UI interactions

A gateway to the owner's interaction collection. The collection gives every interaction one agreed
name, says when to use it and when not to, lists its numbers, and ships a demo that actually
runs. Your job is to pick the right one, read its entry, and build it properly in the project's
own stack.

**Collection root:** the repository this skill sits in, two folders above this file (follow the
symlink if the skill was linked into a skills folder). If there is no `entries/` folder there,
the skill was installed on its own: read entries and demos from
`https://raw.githubusercontent.com/Pranavraut033/web-design-kit/main/entries/<id>/entry.md`
(and `demo.html`), or work from `references/` here alone.

| What | Where |
|---|---|
| Every built interaction, one row each | `references/catalogue.md` (this skill) |
| Ten motion rules and starting numbers | `references/rules.md` (this skill) |
| One entry: description, when to use, numbers, reduced-motion version | `<root>/entries/<id>/entry.md` |
| Its working demo, one HTML file | `<root>/entries/<id>/demo.html` |
| Names not built yet (about 150 of the 370 rows, most with a source) | `<root>/research/master-list.md` |
| Known gaps in a demo | `<root>/research/open-items.md` |

## 1. Work out what is being asked

- **A named interaction** ("add pull to refresh"): go to step 2 with that name.
- **A description** ("the toggle that bulges"): search the `also called` and `what it does`
  columns of the catalogue. Offer the one or two closest names and say which you would use.
- **A vague wish** ("make this screen feel better"): read `references/rules.md`, look at the
  screen, and propose a short list, at most three to five interactions, each tied to a specific
  element. Feedback on the main action and the waiting states come first. Do not decorate.
- **"What is it called?"**: answer with the name, the also-called names and the origin. Offer
  the demo.
- **A mockup, Claude Design or Stitch** ("draw it first", "use Stitch"): that is not motion. Skip steps
  2 to 5 and use the first line of "Working with the other design skills" below.

If nothing in the catalogue fits, grep `master-list.md`. A row there gives the agreed name and a
source, but no entry and no demo yet: say that plainly. Never invent a name and present it as
standard.

## 2. Pick, with the platform in mind

Grep the catalogue; read the whole file only for a broad request. Then choose by:

- **Platform first.** On iOS prefer entries whose origin is Apple, on Android those from Android
  or Material 3. Do not put an iOS-only behaviour (rubber-band overscroll, swipe back) on Android
  or the reverse (stretch overscroll, predictive back) unless the user asks for it.
- **Tier.** `official` is documented by a platform, `standard` is common practice, `award` is
  the kind of effect seen on sites featured on Awwwards. Use `award` entries for marketing and
  portfolio pages, rarely inside a working app. `product` is known mainly from shipped products.
  The `started by` column names the product or platform that introduced it or made it popular; when the user says "like
  in Notion", search it. Build the behaviour in the project's own look, never the brand's.
- **Driver.** `gesture-tracked` things follow the finger 1:1 and need springs and velocity;
  `state-transition` things play between two states; `scrubbed` follows scroll; `self-playing`
  runs on its own. This tells you how much code the interaction really needs.

## 3. Read the entry before writing code

Read `entries/<id>/entry.md` in full: it is short. It holds what the interaction does, when to
use it, **when not to**, the numbers, and the reduced-motion version. Then read `demo.html` for
the mechanics: thresholds, the spring step, pointer handling, edge cases such as release velocity
and grabbing mid-animation.

Check `research/open-items.md` for that id, so you do not copy a known gap.

Entries are marked `status: draft` until the owner has judged how they feel. The numbers are
starting values tuned by eye unless a row cites a source. Say so when the user asks whether a
value is "the official one".

## 4. Build it in the project's stack

**Use the platform's own version when it exists.** The demo shows the behaviour; it is not the
implementation to ship on a platform that already has one.

| Stack | Do this |
|---|---|
| SwiftUI / UIKit | Native API first: `.swipeActions`, `.refreshable`, `.sheet` with `presentationDetents`, `matchedGeometryEffect`, `.navigationTransition(.zoom)`, `sensoryFeedback`. Springs with `.spring` / `.snappy` / `.bouncy`, not timed curves, for anything dragged. |
| Jetpack Compose / Android | Native first: ripple is the default indication, stretch overscroll is built in, `PullToRefreshBox`, `ModalBottomSheet`, `SharedTransitionLayout`, predictive back. `spring()` specs for gestures. |
| Web, Material look | The real component from Material Web (`@material/web`) where one exists. |
| Web, React with Motion or GSAP already installed | Use that library's springs, layout and gesture tools. Port the entry's numbers. |
| Web, anything else | Port the demo's plain CSS and JS. Prefer CSS transitions, `@starting-style`, view transitions and scroll-driven animations where they cover it; `requestAnimationFrame` springs only for dragged things. |

Do not add an animation library just for one effect. Do not paste a demo file into a product:
port the mechanism and the numbers, and use the project's tokens, components and naming.

## 5. Check before calling it done

Every interaction you add must pass these. They are the reasons the demos feel right.

- Feedback starts within about 100 ms of the press.
- Dragged things track the finger 1:1, can be grabbed again mid-animation without a jump, and
  hand their release speed to the spring.
- Buttons fire on release, cancel when the pointer slides off, and have a hit area of at least
  44 px.
- `prefers-reduced-motion` (or the platform setting) gets the entry's calmer version, usually a
  short fade.
- The control still works from the keyboard and with a screen reader where the real control does.
- It does not animate an action the user repeats all day or starts from the keyboard.
- Timed things take their stated time even when frames drop; springs stay stable.

Then run the app and try it: press, release early, drag slowly, flick, reverse mid-way. Report
what you could not try (for example a real phone).

## Showing a demo to the user

- Serve the collection root with any static file server (for example
  `python3 -m http.server 8733` run in the root). Then `http://localhost:8733/#<id>` opens the
  showcase at that sheet, and `http://localhost:8733/entries/<id>/demo.html` opens the demo
  alone.
- Most demos also open straight from the file `<root>/entries/<id>/demo.html`. The few Material
  ones need the server, because they load `vendor/material-web.js` as a module.

## Working with the other design skills

These are separate skills and may not be installed. If its files are nowhere to be found, skip that line.

- **Mockups before code, Claude Design or Google Stitch:** that is `design-mockups`. Call it with the
  Skill tool if the session lists it; otherwise read `../design-mockups/SKILL.md` and follow it as if it
  had been called. Open it only when asked for. It finds Google's own Stitch guide by itself, so
  there is no separate `/stitch` to install.
- **No visual direction yet** (new product, no palette or type): run `brand-first-design` first.
  Motion comes after the look.
- **Messy components, tokens or Tailwind classes:** that is `ui-builder`. Do its token and
  component steps first, then add interactions to the finished components, so each effect lives
  in one place.
- This skill does not change colours, type or layout.

## Adding to the collection

Only when the user asks. Follow `<root>/SPEC.md`, add the row to `research/master-list.md`, run
`python3 tools/check_entries.py <id>`, then `python3 tools/build_index.py` and
`python3 tools/build_skill.py` so the showcase page and this skill's catalogue
pick it up.
