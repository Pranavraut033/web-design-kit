# Open items per entry

Left by the Opus reviewers after their fixes. Most are minor.

## accordion
- The heading hover background may stay on after a tap on touch screens

## animated-state-icon
- Hover on the gear can stay on after a tap on touch screens

## aurora-background
- Pause button changes both its label and aria-pressed
- Patch rotation angles, end scale and opacity are not named constants

## avatar-name-tag
- A mouse press that never becomes a click leaves the pointer type stale, so the next Enter key press on that avatar does nothing.

## card-stack-modal
- No pull-down to dismiss, which the real iOS sheet has; the demo's first-line comment says so

## collapsing-header
- If the reduced-motion setting changes while the demo is open, the title only updates on the next scroll.

## command-palette
- 'Share note' and 'Export as PDF' only update the status line

## confetti
- Minor: the 150 ms still-scatter fade (CSS) and the 0.7 height share of the still scatter are literals, not named constants

## context-menu-preview
- On touch, the :hover highlight may stay on the last tapped menu item the next time the menu opens (not tested on a device)

## count-up
- Centred numbers shift slightly sideways as digits are added (minor).

## dock-magnification
- On stages narrower than about 340 px the grown row is scaled to fit, so the peak icon is smaller than MAX_PX.
- Lifting a pen that is still hovering collapses the magnification until it moves again.

## double-tap-like
- The double-tap gap is measured from release to release, so two slow presses can miss the 300 ms window (minor)

## drag-and-drop-lift
- Starting a mouse drag on a file already picked up by keyboard keeps the copy at its hover position, so it is offset from the pointer
- With reduced motion the drop is instant and focus moves on, so a fast second Enter picks up the next file

## drag-lock
- Pressing Space, or double tapping, when the pointer is not over the file gives no feedback
- pointercancel was only traced by hand in this and the other dragged demos, not run in a browser

## drag-to-reorder
- Holding Enter down auto-repeats and toggles pick up and drop
- A row still settling is caught only after 4 px of movement, not on the press itself

## edge-glow-overscroll
- Pressing during an impact flash freezes the glow at its current strength until the finger moves or lifts.

## edit-mode-jiggle
- The remove button hit area is 32 px, below the 44 px minimum in SPEC.md
- A dropped icon can pass under its neighbours while settling

## elastic-list
- No Home or End key
- Wheel input reported in lines rather than pixels (some Firefox setups) scrolls very little

## elastic-slider
- The 68px allowance is hand-derived from MAX_STRETCH_PX plus half the thumb (noted in a CSS comment); raising that constant means updating it

## error-shake
- Submitting the same wrong code twice sets the same message text, so a screen reader may not announce it the second time (not tested)

## fade-through
- Reversing within the first moments brings the old screen back without the small growth

## fast-scroll-thumb
- The bubble can show the next letter while the sticky header still shows the previous one, because the bubble follows the thumb's level

## glass-control-thumb
- The entry lists segmented control as a component, but the demo has none (stated in the ponytail comment)
- A switch drag is decided by position only, so a fast flick shorter than half the travel springs back
- The 3 px switch thumb inset is still a local value, not a top-level constant

## glass-lensing
- The toggle changes both its label and aria-pressed, so a screen reader hears 'Hide glass, pressed'
- In light mode the lit rim is faint over white stripes
- The rim light is a fixed white in the pixel code, not a colour variable

## glass-shape-merge
- Shapes are flat translucent circles with no bending of the background (stated in the ponytail line)

## glass-touch-glow
- The light sits up to about 16 px off the fingertip while the button is pulled, because it ignores the button's own shift
- A screen reader's synthetic click does nothing; only pointer, Space and Enter are handled

## gooey-merge
- Nothing on screen marks which drop is draggable
- A drop moved with the arrow keys stays put, while a dragged one springs home
- The drift has no pause button

## gooey-tab-bar
- The feel of the new motion was checked only by simulation and still frames, not watched live

## haptic-detent-ticks
- aria-valuemax and aria-valuenow are hard-coded in the HTML, so changing STEPS or START_STEP also needs an HTML edit
- Vibration was not checked on a phone

## haptic-feedback-patterns
- On Android the first ever press on the hold button may not vibrate, because the browser needs a completed tap first (not tested on a device)

## hide-on-scroll-bar
- Wheel or touch over the top bar or floating toolbar does not scroll the list, because the bars sit beside the scroller
- On touch, holding the finger still for 140 ms settles the bars before it lifts. The ponytail line already says so

## highlighter-draw
- The first highlighted phrase is already in view at the top, so it draws on load. The other two draw on scroll.

## home-swipe
- The switcher cannot scroll, so the third app is only reachable from the home screen (stated in the first-line comment)
- The card's clip-path also cuts off its drop shadow
- Grabbing the card in the first moments of opening from an icon can still make its opacity pop
- The bar cannot catch a card that is already on its way home

## hover-preview-card
- A mouse press on the link that never becomes a click leaves the pointer type stale, so the next Enter key press closes the card instead of toggling it.

## icon-to-app-zoom
- The swipe up is only a trigger on release; the window does not follow the finger as on a real iPhone (the ponytail line says the system gesture is faked)
- Under reduced motion, reversing a fade halfway restarts it from full or zero opacity (150 ms, minor)

## index-scrubber
- Tapping the same letter twice does not replay the pulse (minor)

## invisible-ink
- Minor: a screen reader's synthetic click does not reveal the message; only Enter, Space or a pointer does

## keyboard-key-press
- Tapped keys must all be pressed within LATCH_MS (2.5 s) of the first, which is tight for someone tabbing between them
- Minor: the 150 ms colour transition is a CSS literal, not in the Numbers table

## keyboard-trackpad
- Drawn keys ignore a second finger while one key is down, so fast two-thumb typing drops letters
- Drawn keys react to pointer events only, so a screen reader's click on one does nothing; typing in the note works

## lanyard-badge
- A name of about 15 letters or more breaks onto a second line in the middle of the word

## list-insert-remove
- Traced by hand and syntax-checked only; the new timing has not been watched in a browser

## live-status-capsule
- The compact capsule is 28 px tall, below the 44 px minimum hit area

## message-reactions
- Minor: the reaction bar closes on a tap elsewhere inside the phone or Escape, but not on a tap outside the phone or when Tab leaves the bar

## message-slam
- Minor: small shape values (jolt rotation, slam tilt, number of loud shakes) are inline, not named constants or in the Numbers table

## morphing-blob
- Pause button changes both its label and aria-pressed, so a screen reader hears 'Play, pressed'

## multi-drag
- The dragged text can pass the edge of the demo area by 3 to 6 px at the start of the slide

## navigation-drawer
- Focus goes to the first item on opening, not the current one

## one-finger-zoom
- Pressing + twice within 250 ms steps from the mid-animation scale, so it ends below 4x
- Resistance past the limits is weak: a long drag can go well beyond 5x before it springs back

## optimistic-update
- In a viewport of about 340 px, where the stage is only about 292 px wide, the 12 px error text may touch the Retry button. It fits a 340 px stage by calculation; only the 360 px stage was measured.

## otp-auto-advance
- Arrow keys and Tab can still move past the first empty box, although a tap cannot
- Empty box borders are faint in dark mode (shared --line colour)
- Android keyboard and real SMS autofill not tested on a device

## overlay-from-trigger
- No Home or End keys in the menu

## page-curl
- The fold is a straight crease with shading, not a rounded roll; this is stated in the ponytail comment

## page-view-transition
- Taps on the phone during the roughly 350 ms transition may be ignored, because the browser does not hit-test elements it is animating (not tested); script-triggered interruption worked
- entry.md has 'motion: any', which is vague

## pinch-to-summarise
- Not tried with a real pinch in Safari on an iPhone

## pinch-to-zoom
- The give past the limits only shows with two real touches; wheel and trackpad pinch stop dead at 1x and 5x

## popover-edge-flip
- Reopening during the fade-out restarts from zero opacity
- The popover does not follow the trigger if the page scrolls during the 150 ms fade-out

## predictive-back-full-screen
- A press on the opposite edge is ignored for a moment while the screen is still returning from a swipe on the other edge (my choice, to avoid a sideways jump)
- A few arrow layout numbers (44 px size, 8x fade-in) are inline, not named constants

## presence-dot
- At 300 px wide the detail box can cover a name

## progressive-blur
- The sources line lists https://magicui.design/llms.txt, a site index and not a page about this effect; I did not check or change it

## pull-down-to-dismiss
- The sheet cannot be caught again while its closing animation runs

## reactive-mascot
- Submitting blurs the field, so keyboard users lose visible focus after an error
- The full hands-over-eyes pose was traced in code only; headless screenshots did not run enough frames to show it

## rolling-number
- Column font size (56px) is still a separate CSS value, so changing LINE_PX alone does not scale the digits

## scrollytelling
- Front matter says driver: scrubbed, but the graphic plays a timed 500 ms change per step, which is closer to state-transition. Left as is because research/master-list.md also says scrubbed

## search-bar-expansion
- No 'no results' message and no clear button, so an unmatched query shows an empty screen
- aria-expanded is set on a plain text input without a combobox role

## shake-to-undo
- The drawn phone stops hard at 26 px, so on wide shakes it does not follow the finger 1:1

## shared-axis
- Pressing Next twice very fast drops the first outgoing screen at once

## shared-element-transition
- Tapping a different row while the previous one is still flying back drops the old flight at once instead of finishing it

## slide-to-confirm
- Holding an arrow key auto-repeats all the way to a confirm, and confirms again after the reset

## slide-transition
- Minor: tapping another row while the list is still sliding out changes the new screen's title mid-slide

## sliding-tab-indicator
- At a 340 px viewport the tabs fit with only about 12 px of slack, measured only with this Mac's system font; a wider font could overflow the row slightly

## snap-carousel
- The arrow buttons become disabled at the ends, so a keyboard user who reaches the last slide with one loses focus
- Touch swipes use the browser's own scrolling and were not tested on a touch device

## speed-dial
- The pill widening amount (70%) and opacity ramp (1.6) are inline numbers, not named constants

## spinner
- Minor: the arc's shortest and longest lengths are still literals in the breathe keyframes, not named constants

## split-text-reveal
- Line breaks are written by hand in the markup, not measured from where the text wraps. The ponytail comment says so.

## spring-loaded-target
- The file cannot be moved by keyboard (stated in the ponytail line)
- Folders can be opened while an undropped file is still flying back, so it lands in the wrong view for a moment

## stacked-toasts
- On touch, the pile stays open with timers paused after a dismiss until the user taps elsewhere

## stretchy-header
- Wheel or key input while the picture is stretched or bouncing snaps it to rest instead of easing back.

## swipe-to-dismiss
- A very short but fast flick just past the 8 px slop still dismisses; there is no minimum distance
- After a keyboard delete, focus goes to the first remaining row, not the neighbouring one

## switch-thumb-drag
- The settle spring starts from zero speed, so flick speed picks the side but does not carry into the motion

## tab-bar-minimize
- The tablist has no accessible label and no linked tab panel

## tap-burst
- The .burst.down style is never used (harmless)

## text-hover-pop-out
- The 100 ms opening fade is hard-coded in the CSS and not in the Numbers table.
- The sideways shift is not recalculated if the window is resized while a picture is open.
- A mouse press that never becomes a click leaves the pointer type stale, so the next Enter key press on that word does nothing.

## text-loupe
- Minor: the 28 px line step and the caret offset (11 px) are literals in the script, not named constants

## throw-to-snap-point
- Snap outlines sit 1 px up and left of the panel at rest

## typing-indicator
- The loop never stops and has no pause control. The spec does not ask for one.

## ui-sounds
- Note pitches are inline in SOUNDS, not named constants at the top
- Sounds were not listened to; checked by reading the code only

## wavy-progress
- Minor: the SVG viewBox and end-dot position repeat WIDTH_PX, MID_PX and CAP_PX as literals, so changing those constants alone would misplace the dot

## wheel-picker
- The time title is aria-live and updates on every row passed, so screen readers may get many announcements during a spin

## zoom-navigation-transition
- Opening a different tile while another is still closing drops the first one at once

## Several entries (launch check, 2026-12-25)
- gooey-merge, live-cursors, floating-live-reactions, invisible-ink and placeholder-to-live move by themselves and have no full stop control
- pull-to-reveal-row: at the top, wheel steps of 10 to 20 px never open the row and never scroll the page
- Buttons drawn only with a fill have no visible edge in forced-colours mode

## Whole-repo audit, 2026-12-26: confirmed, not fixed yet
- Holding Enter presses the next button too, because the focus moves (`SPEC.md`, Keyboard; `scripts/check_entries.py` does not check it): card-stack-modal, circular-reveal, completion-easter-egg, cover-vertical, dust-delete, edge-swipe-drawer, floating-mini-player, hover-drag-handle, icon-to-app-zoom, interactive-swipe-back, list-insert-remove, live-status-capsule, message-reactions, navigation-drawer, option-hover-preview, overlay-from-trigger, page-curl, page-view-transition, predictive-back-full-screen, pull-down-to-dismiss, pulse-ring, search-bar-expansion, shake-to-undo, shared-axis, shared-element-transition, shortcut-sheet, slide-transition, spring-loaded-target, stacked-toasts, zoom-navigation-transition. Tested in all 30: `document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.repeat) e.preventDefault(); }, true);`
- morphing-blob and typing-indicator keep redrawing 60 times a second with reduced motion on, morphing-blob also after Pause
- Gallery search leaves out `platform`: "ios" finds 2 of 39 entries, "iphone" none. Leave the value `any` out of the fix, or that word matches 96 cards
- `tools/build_site.py` neither checks nor rebuilds the entries, so a missing demo publishes 218 without an error. The checks also pass an empty section, a `|` in a catalogue field, two sources joined by a comma without a space, and a missing font file
- `research/skill-test-2026-12-25/` is 14.5 of the 20.4 MB every plugin install downloads, and no skill or page uses it
- `brand-first-design` names Google Fonts without saying to host the files or to ask first
- `marketing-website` (product visuals, page copy) and `site-media` forbid invented data, while the stranger check asks for labelled sample data
- The sample button in `ui-builder` drops to 3.98:1 on hover in light mode; `--accent: oklch(0.5 0.2 260)` gives 4.89
- `ui-interactions` adds entries inside the plugin cache when installed as a plugin, and an update then switches to a new folder
- Can go: the second source list in `tailwind-components.md`, `KIT_PUBLIC` in `tools/build_index.py`, `frames.forEach(fit)` in `show()` in `site/site.js`
