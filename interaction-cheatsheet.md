# UI interaction cheatsheet (slim handoff)

For a session doing UI work. Pick interactions by name from the lists, follow the rules, start from the default numbers and tune by eye. The numbers are common starting points, not measured values from any platform. Fuller notes: `research/`.

## Rules

1. **Every action gets feedback** within about 100 ms (pressed state, ripple, sound or haptic).
2. **Animate only with a purpose:** to show where something came from, where it went, or that work is happening.
3. **Never animate frequent or keyboard-started actions** (menus from shortcuts, tab switches, command bars). Open instantly.
4. **Motion starts from its origin:** a menu grows out of its button, a sheet from its edge, a screen from the tapped card.
5. **Springs for anything a finger drags; easing curves for everything else.** Springs can be interrupted and keep the finger's speed.
6. **Ease-out for things entering or leaving. Ease-in-out for things moving on screen. Never linear, never ease-in for entrances.**
7. **Buttons fire on release, cancel if the pointer leaves, and have a hit area larger than they look** (at least 44 px).
8. **Size the effect to the event:** a like gets a small pop, a finished streak gets the big celebration.
9. **Waiting:** show the change immediately and save in the background; show a skeleton, not a blank; hold a spinner long enough to be seen.
10. **Respect `prefers-reduced-motion`:** swap movement for a short fade.

## Default numbers

| Thing | Start with |
|---|---|
| Hover and press transitions | 120 to 180 ms, ease-out |
| Enter and exit (menus, tooltips, toasts) | 180 to 250 ms in, about 150 ms out |
| Large surfaces (sheets, page transitions) | 300 to 450 ms, or a spring |
| Ease-out curve | `cubic-bezier(0.2, 0, 0, 1)` |
| Overshoot curve (playful pop) | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Spring, snappy | stiffness 400, damping 30 |
| Spring, bouncy | stiffness 300, damping 15 |
| Press scale | 0.96 to 0.98 |
| Stagger between list items | 30 to 50 ms, cap the total near 300 ms |
| Tooltip delay | 500 to 1000 ms for the first, none for neighbours while one is open |
| Hold to confirm | 1 to 1.5 s fill, quick reset on early release |
| Spinner minimum | Don't show before 200 ms; once shown, keep at least 500 ms |
| Rubber-band pull | `offset = (1 - 1 / (pull * 0.55 / size + 1)) * size` |
| Stretch overscroll | scale the content up to about 1.3 from the pulled edge, ease back in 350 ms |

## Interactions by need

**Press feedback:** ripple; press scale; press-down button; hold to confirm; tap burst (like); tilt on press.

**Controls:** jelly toggle (squash and stretch); sliding-pill segmented control; animated tab underline; checkmark draw; icon morph (hamburger to X); slider value bubble; stepper number roll; floating label input; shake on error; send button that swaps to a quick reaction when empty.

**Scroll:** stretch overscroll (Android); rubber-banding (iOS); pull to refresh; scroll snap; collapsing large title; hide-on-scroll bar; stretchy header image; parallax; scroll-triggered reveal; scroll progress bar; snap carousel with dots.

**Gestures:** swipe actions on a row; swipe to dismiss; card swipe stack; interactive swipe back; drag to reorder; pull down to dismiss; slide to confirm; pinch and double-tap zoom. Show a peek (a visible sliver) for any hidden swipe.

**Menus and overlays:** origin-anchored dropdown with dim scrim; safe triangle for submenus; delayed tooltip; popover scaling from its trigger; bottom sheet with snap points; stacked toasts; command bar; accordion.

**Screen transitions:** shared element (card grows into the next screen); icon-to-app zoom; shared axis slide; fade through; view transitions on the web.

**Loading:** skeleton shimmer; blur-up image; progress button; stepped progress; bar that speeds up near the end; backward-moving stripes; narrated steps; word-by-word text reveal; shimmer status text; optimistic update with retry on failure.

**Success and delight:** checkmark draw; confetti; number ticker; count-up; streak celebration; hit stop (brief freeze on a big moment); screen shake (sparingly).

**Lists and layout:** staggered entrance; item insert and remove; layout animation (items glide to new positions); deferred reordering (ticked items regroup only on reopen).

**Hover (desktop):** text-slide button; magnetic button; 3D tilt card; spotlight that follows the cursor; shimmer stroke; name tag on avatar; hover preview card; search icon expanding into a field.

**Text:** caret that blinks only when idle; fixed-width digits for changing numbers (`font-variant-numeric: tabular-nums`); typing indicator; read-receipt ticks.

## How to ask for one

Name it with three parts: component + behaviour + motion. For example: "toggle, on drag, spring with squash and stretch" or "list, on overscroll, rubber-band".
