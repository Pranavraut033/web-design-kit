---
name: a11y-audit
description: Full accessibility pass over one web page or one app screen (phone, tablet, desktop), ending in a report and fixes mapped to WCAG 2.2 and the platform's own guidelines - keyboard and focus, headings and landmarks, accessible names, contrast, zoom and reflow, target size, motion, hover content, canvas text alternatives, accessibility tree. Use when the user says "accessibility audit", "a11y pass", "check this page with keyboard or screen reader", "does it work with VoiceOver / TalkBack / Narrator", "does large text work", "fix contrast", "is this accessible", "WCAG check". Not for component structure, tokens or Tailwind clean-up (ui-builder, which has lighter checks of its own).
metadata:
  author: Pranav Raut
---

# Accessibility audit for one page or screen

Goal: find what blocks people on one page or app screen, fix what is safe, and report what was and was not
checked. Never say the page is "accessible", "compliant" or "passes".

Read `references/wcag22-checks.md` first. It holds the criteria, levels and numbers. Then the guide for the platform:

| It is | Also read | Step 4 |
|---|---|---|
| a web page | nothing more | as written below |
| a phone or tablet app | `references/phone-apps.md` | its pass instead of the one below |
| a desktop app | `references/desktop-apps.md` | its pass instead of the one below |
| Electron, Tauri or a web view in an app | the app's guide | **both** passes |

The words "page" and "browser" below mean the app's screen and its simulator, emulator or own window. Everything else in the
workflow stays the same on every platform: scope, stops, order of findings, what may be fixed without asking, and what was not checked.

## Workflow

### 1. Fix the scope
Name the page and its states: menus, dialogs, form errors, dark mode, phone layout. For an app also the system, the device and the text size. One page
only. If it is one step of a process (checkout, sign-up), say the other steps were not checked.

### 2. Render it
Use a running local server and a browser tool. If the owner has a server manager,
use it. With only a live URL and no source, report and do not fix.
With no browser tool, read the source and mark every visual and keyboard check "not checked".
STOP: without the owner's yes, do not submit a form that sends data anywhere, and do not activate
buy, booking, sign-in, consent-accept or other controls with effects outside the page (by click,
Enter or Space). On those, check focus, name and role only, and list what was not tried.

### 3. Automated pass (optional)
For an app, use the tools in its guide. On the web: if the project already has axe-core, run it on each state. If not, adding it is a STOP: show
the command and what it changes, then wait for a yes. Add it as a dev dependency only, load it
from the project's own files, never from a CDN, and keep it out of the production build.
Report violations and "incomplete" results; check the incomplete ones by hand.
A tool finds only part of the problems. Without it, do the manual pass and say so.

### 4. Manual pass (web)
Do each one. Note the element and what you saw.
- **Keyboard:** Tab and Shift+Tab through the whole page with real key presses. Then Enter,
  Space, Escape and arrows on controls (step 2 STOP applies). Record the focus order. Look for unreachable controls,
  traps, invisible focus, focus hidden under a sticky bar, and focus left behind after a
  dialog opens or closes.
- **Structure:** list headings and landmarks. Check page title, `lang` and a skip link.
- **Accessibility tree:** read it top to bottom with the browser tool, as a screen reader
  user would meet it. Check the name, role and state of every link, button, image and field.
  Watch for "click here", icon buttons with no name, wrong reading order, split-letter text,
  and names that omit the visible label, and captions on video with sound. This is not a screen reader test; say so.
- **Contrast:** take computed colours from the page and calculate with
  `node <skill>/scripts/contrast.mjs '#777777' '#ffffff'` (`<skill>` is this skill's folder).
  It takes hex or `rgb()`; convert `oklch()` and other formats to sRGB in the browser. Computed colour ignores CSS `opacity` on the
  element and its ancestors, so faded text passes by mistake: multiply it into the text's alpha, and flatten a background
  that fades with it the same way, or read both colours from a screenshot. Cover body, muted and placeholder
  text, buttons in each state, focus rings, control borders, both themes. For text over an
  image, gradient or video, test the worst spot you can find and say it was sampled.
- **Zoom and reflow:** set the width to 320 px. Then reset to the desktop width and check
  200%: a real browser zoom if you have it, else half that desktop width (for example 1280 to
  640 px), labelled as a stand-in. Also set the root font size
  to 200%. Apply the text-spacing values. Look for clipped, overlapped or lost content.
  Check the viewport meta does not block zoom.
- **Targets:** measure controls under 24 by 24 CSS px and apply the exceptions.
- **Motion:** turn reduced motion on and look. If your tool cannot emulate it, ask the owner
  to switch the system setting, or mark it "read in CSS/JS, not seen". Beside other content,
  list (a) moving, blinking or scrolling content that starts alone and lasts over 5 seconds:
  each needs pause, stop or hide; and (b) auto-updating content (counters, tickers, live feeds)
  of any duration: each needs pause, stop, hide or a control over update frequency. Look for
  flashing.
- **Dragging:** every drag action (sliders, carousels, sortable or draggable pieces) also
  works by click or tap without dragging. Keyboard support alone does not count.
- **Hover:** nothing available only on hover. Hover or focus pop-ups can be dismissed,
  pointed at and stay open.
- **Canvas and WebGL:** what it shows or does must also exist as text or HTML controls.
- **Forms and status:** labels, error text that names the field, messages announced without
  moving focus.

### 5. Report findings
Most severe first: what stops a task, then what slows it, then the rest. Each finding carries
its criterion and level from the reference table.

```
1. [2.1.1 Keyboard, A] Pricing toggle is a <div> with a click handler (Pricing.tsx:41).
   Tab skips it. Fix: make it a button. Needs a yes (element swap).
```

### 6. Fix
- **Safe, apply directly:** ARIA and HTML attributes, label associations, heading levels and
  landmarks that look the same, focus styles using brand tokens, reduced-motion fallbacks,
  contrast fixes by switching to another existing brand token where the look barely moves.
- **Names:** you may add a hidden name that only states the visible text or the control's
  plain function ("Close", "Open menu").
- **STOP, show first and wait for a yes:** new or changed visible text; alt text or
  descriptions that say what an image or scene means; new or changed token colours; layout,
  size or spacing changes; a new visible pause button; a new skip link, also one shown only on focus; replacing a custom
  widget or swapping one element for another (such as a `<div>` for a `<button>`); removing anything; any new dependency.
- Never invent what an image shows or what a chart says. Leave `[NEEDS: what is missing]` and list it.
- Do not add an overlay or widget that claims to fix accessibility.

### 7. Verify
Re-render. Repeat the check that found each problem. Confirm focus styles and layout did not
break elsewhere. A fix you did not re-check is listed as "applied, not verified".

## When called by marketing-website
Run after motion is in place, so reduced motion and pause controls are real. Return the report
to the conductor. Brand colours come from brand-first-design's tokens; do not add new ones
without a yes. If ui-builder already ran, do not redo its component work.
In the hand-off, list every alt text and description still waiting for a yes, with its element,
and say that later steps (rank-and-cite included) must not write or change them without it.
If a later step changes headings, repeat the Structure check.

## Report back
- **Observed:** findings with criterion, level, element and evidence.
- **Fixed:** what changed (files), and whether it was re-checked.
- **Waiting for the owner:** proposed design and copy changes, gaps to fill.
- **Not checked:** always include real screen readers, real devices, testing with disabled
  people, and anything skipped above. Say which checks were manual and which automated.

No report file unless the user asks. Do not call the page accessible or WCAG compliant.
