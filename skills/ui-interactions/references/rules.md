# Motion rules and starting numbers

The numbers are common starting points tuned by eye, not measured values from any platform. An entry's own Numbers table wins over this page.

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
11. **Never hang clean-up on an animation's end** (`onfinish`, `finished`, `animationend`, `transitionend`): it does not fire while the browser tab is hidden, so the element stays behind. Remove it with a timer of the same length.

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
