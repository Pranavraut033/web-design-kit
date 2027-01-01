---
name: ui-interactions
description: Pick and build UI interactions (microinteractions) by name from the owner's collection of 219+ entries, each with numbers and a working demo (ripple, press scale, hold to confirm, rubber-band and stretch overscroll, pull to refresh, bottom sheet detents, skeleton shimmer, squash-and-stretch toggle, text effects, iOS, Android/Material, web), plus a library of large motion - whole scenes with real light (dust, sunlight, water, sand, a product that comes apart, falling things). Use whenever the user asks to add motion, animation, feedback, a gesture, a transition, a hover or press effect, a loading state, 3D, particles, physics, a gradient, grain, liquid metal, or "make it feel native / alive / less flat", half-remembers an interaction ("the button that fills while you hold"), asks what an interaction is called, or wants a demo, in any stack (CSS/JS, React, SwiftUI, Compose, Flutter). Not for choosing colours, type or brand (brand-first-design), and not for components, tokens or Tailwind clean-up (ui-builder).
metadata:
  author: Pranav Raut
---

# UI interactions

A gateway to the owner's interaction collection. The collection gives every interaction one agreed
name, says when to use it and when not to, lists its numbers, and ships a demo that actually
runs. Your job is to pick the right one, read its entry, and build it properly in the project's
own stack.

**The library** is the `library/` folder beside this file: the texts and numbers of every entry, scene and look.

**Is this copy complete?** Some skill sites leave files out. If `references/catalogue.md` or `library/entries/` is missing, tell the
user, and offer to install the full kit as the README at `https://github.com/Pranavraut033/web-design-kit` describes. Install only after
a yes. Without it, use the demos online and say that the entry's text and numbers were not available.

**Demos are online,** not in the plugin: `https://webdesignkit.pranavraut.dev`. Each is plain HTML, CSS and JS. To read its code, load the
page's source (`curl -L`), not a summary of it. No internet: build from the entry's numbers, and say that you did not see the demo.

| What | Where |
|---|---|
| Every built interaction, one row each | `references/catalogue.md` (this skill) |
| Ten motion rules and starting numbers | `references/rules.md` (this skill) |
| One entry: description, when to use, numbers, reduced-motion version | `library/entries/<id>/entry.md` |
| Its working demo, one HTML file | `https://webdesignkit.pranavraut.dev/entries/<id>/demo` |
| Names not built yet (about 150 of the 370 rows, most with a source) | `library/master-list.md` |
| Known gaps in a demo | `library/open-items.md` |
| **Large motion:** 3D, particles, physics (eight so far) | `references/scenes.md`, then `library/scenes/<id>/entry.md` |
| How to make a 3D scene look real | `references/realistic-scenes.md` |
| **Free libraries for a special look:** gradients, grain, print dots, liquid metal, hand-drawn lines | `references/creative-libraries.md`, with three demos |

**Start from the library, then feel free to invent.** Look here first. When you use a known effect, take its
behaviour and numbers from its entry instead of guessing them. You may also change an entry, join two, or make
something new when that suits the product better: no need to ask first. Something new passes the same checks in
step 5. When you report, say which effects came from an entry and which are your own.

## 1. Work out what is being asked

- **A named interaction** ("add pull to refresh"): go to step 2 with that name.
- **A description** ("the toggle that bulges"): search the `also called` and `what it does`
  columns of the catalogue. Offer the one or two closest names and say which you would use.
- **A check of what is there** ("scan", "audit", "what is missing on this page"): that is `auditor`. It sends you the effects it picked.
- **A vague wish** ("make this screen feel better"): read `references/rules.md`, look at the
  screen, and propose a short list, at most three to five interactions, each tied to a specific
  element. Feedback on the main action and the waiting states come first. Do not decorate.
- **Something large** ("3D", "particles", "dust", "things falling", "make the hero alive"): read `references/scenes.md`. Heavy
  ones need the owner's yes and a simpler version next to them.
- **A look** ("moving gradient", "grain", "liquid metal", "halftone", "make the background special"): read `references/creative-libraries.md`.
- **"What is it called?"**: answer with the name, the also-called names and the origin. Offer
  the demo.
- **A mockup, Claude Design or Stitch** ("draw it first", "use Stitch"): that is not motion. Skip steps
  2 to 5 and use the first line of "Working with the other design skills" below.

If nothing in the catalogue fits, grep `library/master-list.md`. A row there gives the agreed name and a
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

Read `library/entries/<id>/entry.md` in full: it is short. It holds what the interaction does, when to
use it, **when not to**, the numbers, and the reduced-motion version. Then read the demo's source for
the mechanics: thresholds, the spring step, pointer handling, edge cases such as release velocity
and grabbing mid-animation.

Check `library/open-items.md` for that id, so you do not copy a known gap.

Entries are marked `status: draft` until the owner has judged how they feel. The numbers are
starting values tuned by eye unless a row cites a source. Say so when the user asks whether a
value is "the official one".

## 4. Build it in the project's stack

**Use the platform's own version when it exists.** The demo shows the behaviour; it is not the
implementation to ship on a platform that already has one.

| Stack | Do this |
|---|---|
| SwiftUI / UIKit | Native API first: `.swipeActions`, `.refreshable`, `.sheet` with `presentationDetents`, `matchedGeometryEffect`, `.navigationTransition(.zoom(sourceID:in:))` with `.matchedTransitionSource(id:in:)` on the source (iOS 18, not on Mac), `sensoryFeedback` (iOS 17). Springs with `.spring` / `.snappy` / `.bouncy`, not timed curves, for anything dragged. |
| Jetpack Compose / Android | Native first: ripple is the default indication, stretch overscroll is built in, `PullToRefreshBox`, `ModalBottomSheet`, `SharedTransitionLayout`, predictive back. `spring()` specs for gestures. |
| UIKit / AppKit without SwiftUI | `UIView.animate(springDuration:bounce:)` (iOS 17); on a Mac `NSAnimationContext.runAnimationGroup`. Check `UIAccessibility.isReduceMotionEnabled`, or `accessibilityDisplayShouldReduceMotion` on `NSWorkspace`. |
| Android Views | `ObjectAnimator`, the transitions framework, `SpringAnimation` for dragged things. Animators obey the system's animation setting; check `ValueAnimator.areAnimatorsEnabled()` (Android 8+) for springs and movement you drive yourself. |
| Flutter | `AnimatedOpacity`, `TweenAnimationBuilder` and the other ready-made ones; `AnimationController` for gestures. On iPhone nothing calms down by itself: check `MediaQuery.reduceMotionOf` (from 3.50; before that `View.of(context).platformDispatcher.accessibilityFeatures.reduceMotion`). Android shortens controllers, except repeating ones. |
| React Native | Reanimated if installed (`withSpring`, `withTiming`): these follow the system setting, its CSS-style transitions may not. Otherwise `Animated` with `useNativeDriver`, `LayoutAnimation`, and your own `AccessibilityInfo.isReduceMotionEnabled()` check. |
| WinUI / WPF / .NET MAUI | The motion built into controls first. WinUI: page and connected animations, `UISettings.AnimationsEnabled`. WPF: `Storyboard`, `SystemParameters.ClientAreaAnimation`; when it is off, set the end value yourself. MAUI: `FadeToAsync`, `TranslateToAsync` (.NET 10 names); reduced motion is documented for Android only. |
| GTK / Qt Quick | libadwaita `AdwTimedAnimation`, `AdwSpringAnimation`: they jump to the end when the system's animations are off, but don't follow the separate reduced-motion setting (GTK 4.22): check `gtk-interface-reduced-motion` yourself. CSS: `prefers-reduced-motion` (GTK 4.20). Qt: `Transition` between states; `motionPreference` from 6.12. |
| Web, Material look | The real component from Material Web (`@material/web`) where one exists. |
| Web, React with Motion or GSAP already installed | Use that library's springs, layout and gesture tools. Port the entry's numbers. |
| Web, anything else | Port the demo's CSS and JS into the project's own language: typed, where it uses TypeScript. Prefer CSS transitions, `@starting-style`, view transitions and scroll-driven animations where they cover it; `requestAnimationFrame` springs only for dragged things. |

A small effect needs no library. For the page's main picture one is welcome, after the owner's yes: choose it with
`references/creative-libraries.md` and install the newest version, not one from memory. Do not paste a demo file into a product:
port the mechanism and the numbers, and use the project's tokens, components and naming.

## 5. Check before calling it done

Every interaction you add must pass these. They are the reasons the demos feel right.

- Feedback starts within about 100 ms of the press.
- Dragged things track the finger 1:1, can be grabbed again mid-animation without a jump, and
  hand their release speed to the spring.
- Buttons fire on release, cancel when the pointer slides off, and have a hit area of at least
  44 px (48 dp on Android). A gesture always has a visible control or key that does the same. Details per device are in
  `auditor`'s `references/`: `touch.md`, `keyboard-and-mouse.md`, `touch-and-mouse.md`, `mac-trackpad.md`.
- `prefers-reduced-motion` (or the platform setting) gets the entry's calmer version, usually a
  short fade.
- The control still works from the keyboard and with a screen reader where the real control does.
- It does not animate an action the user repeats all day or starts from the keyboard.
- Timed things take their stated time even when frames drop; springs stay stable.

Then run the app and try it: press, release early, drag slowly, flick, reverse mid-way. Report
what you could not try (for example a real phone).

## Showing a demo to the user

- Give the link: `https://webdesignkit.pranavraut.dev/entries/<id>/demo` opens the demo alone, `https://webdesignkit.pranavraut.dev/interactions#<id>` shows it in
  the gallery with its description.

## Working with the other design skills

These are separate skills and may not be installed. If its files are nowhere to be found, skip that line.

- **Mockups before code, Claude Design or Google Stitch:** that is `design-mockups`. Call it with the
  Skill tool if the session lists it; otherwise read `../design-mockups/SKILL.md` and follow it as if it
  had been called. Open it only when asked for. It finds Google's own Stitch guide by itself, so
  there is no separate `/stitch` to install.
- **No visual direction yet** (new product, no palette or type): run `brand-first-design` first.
  Motion comes after the look.
- **"Something creative, something nobody else has":** that is `look-outside`. It finds an idea in the real world and
  pitches live sketches first. Come back here for the ordinary effects around it.
- **"It feels stiff" about a screen that already works:** that is `auditor`. It uses the screen, finds what is
  wrong with how it responds, and links each fix to an entry here.
- **Messy components, tokens or Tailwind classes:** that is `ui-builder`. Do its token and
  component steps first, then add interactions to the finished components, so each effect lives
  in one place.
- This skill does not change colours, type or layout.

## Adding to the collection

Only when the user asks. The demo itself lives with the website, not here. Follow `library/SPEC.md`, add the row to `library/master-list.md`. Then, in the
repository of the kit, run `python3 scripts/check_entries.py <id>` and `node scripts/build_skill.ts` so this skill's
catalogue picks it up. The website reads the entries when it is built.
