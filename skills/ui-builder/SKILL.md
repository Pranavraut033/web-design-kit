---
name: ui-builder
description: Polish an existing app UI (web with Tailwind or plain CSS, or native) into a consistent, accessible, reusable component set — audit the current screens, set up design tokens, build or extract a small component library, apply it across screens, check every state, keyboard and contrast rule and dark mode, then verify by running the app and taking screenshots. Use whenever the user says "polish the UI", "make reusable components", "clean up the styling", "make this app look professional", "the app UI looks off / inconsistent", "extract a component library", "set up design tokens", "tidy the Tailwind classes", "add dark mode properly", "fix the spacing", "make this screen feel premium", or asks for a UI pass on a web, Tauri, Electron or native phone or desktop app, even if they don't name Tailwind or components. Not for a brand-new visual design from scratch with no UI to start from, not for redesigning a marketing or landing page (marketing-website), and not for back-end work.
metadata:
  author: Pranav Raut
---

# UI Builder

Turns a working-but-rough UI into one that looks deliberate. Most polish comes from
consistency (one spacing scale, one radius, one way to do each state) plus the
states nobody designed (empty, loading, error, disabled, focus). This skill gets
there by routing every screen through a small set of tokenised components, so later
fixes land in one place.

**Native app** (SwiftUI, UIKit, Compose, Flutter, React Native, WinUI, GTK)? The order of work and the rules about states, contrast and one
main action hold. Everything about Tailwind, CSS, `className` and shadcn does not: never propose them (GTK's own CSS and an installed NativeWind are fine). Nor do px sizes, `role` and `aria` attributes, tabindex and `ui-ux.md`. **Read `references/native-apps.md` now.** It replaces
those parts of steps 1 to 6 and names the one family page to read next: Apple, Android, React Native and Flutter, or Windows and Linux.

**Sizes and input on any platform:** `auditor`'s `references/touch.md` for fingers, `references/keyboard-and-mouse.md` for a desk,
`references/touch-and-mouse.md` for both.

For web pages, two references back it. Each claim in them is tagged **Verified** (with source) or
**Assumed**, with the version it applies to:

- `references/tailwind-components.md`: Tailwind v4 mechanics (`@theme`, `@utility`,
  `@reference`, dark-mode variants), cva / tailwind-variants, `cn()` with
  tailwind-merge, headless primitives, the shadcn/ui copy-in pattern, and file layout.
  Read it before step 2. Re-read the relevant section when you hit a Tailwind
  question in steps 3–4. Its examples are React. §11 covers adding Tailwind v4 to a
  plain-CSS app and Svelte 5 differences. For v3 or Vue, apply the same ideas but
  check the installed version's docs for syntax.
- `references/ui-ux.md`: hierarchy, spacing, type, WCAG 2.2 contrast and target
  sizes, states, feedback and undo, keyboard patterns (APG), density, polish mistakes,
  and desktop / Tauri specifics. Read §1–3 for step 1, §4 before step 2, §5–7 before
  step 3, §11 before step 4, and §8–9 before step 5. Read §10 whenever the app is a Tauri app. Electron
  is Chromium and is not covered there.

Prefer a Verified rule over an Assumed one when they conflict. If an Assumed rule
matters for a decision, say so to the user rather than presenting it as fact.

## Ground rules

- **Scope.** Change the look and the UI code only. Don't change behaviour, data flow
  or copy meaning unless the user asks. If a screen is missing a state, add the
  state, not a new feature. Native menus, window-state restore and shortcut changes
  count as behaviour: list them as follow-ups and do them only if the user says yes.
- **No new dependencies without asking.** Use what is installed. If cva,
  tailwind-merge, clsx or a headless library (Radix, Base UI, Headless UI, Ark,
  React Aria) would help, propose it with one line on why, then wait.
- **Match the stack.** Detect the framework and Tailwind version first (step 1).
  If Tailwind isn't installed (a plain-CSS app is common), propose adding Tailwind v4
  as the default, using the per-bundler install in reference §11, and wait for a yes.
  Fall back to the UX rules on plain CSS only if the user declines. Don't migrate
  Tailwind v3 to v4 or swap frameworks as a side effect of polish. If the setup itself causes the
  problems, say so with the reason and ask whether to move it first.
- **Small, reviewable steps.** Do tokens, then components, then one screen at a time.
  Screenshot between steps so regressions are caught early.

## Flow

### 1. Audit the existing UI

Learn what's there before changing anything.

- **Stack.** Read `package.json` and the main CSS entry.
  - Tailwind version: v4 has `@import "tailwindcss"` and `@theme`. v3 has `tailwind.config.*` and `@tailwind base`.
  - Framework: React, Vue, Svelte, Solid or plain HTML.
  - Installed helpers: cva, tailwind-variants, clsx, tailwind-merge, and any headless library.
  - Whether a `components/ui/` folder or a `components.json` (shadcn) already exists.
  - Whether it's a desktop shell: `src-tauri/` or Electron.
- **Run it and screenshot every screen** in its current state, in light and dark if
  both exist. These are the "before" images. Save them as
  `<scratchpad>/ui-before/<screen>-<theme>.png`, and later the after shots as
  `<scratchpad>/ui-after/` with the same names, so each pair compares by filename.
  See step 6 for how to capture a desktop window.
- **Inventory the drift:**
  - Grep for raw colours (`#`, `rgb(`, arbitrary `[...]` values) and off-scale spacing.
  - Count the distinct `rounded-*`, `text-*` sizes and `shadow-*` in use.
  - Find copy-pasted button and input markup.
  - With more than one page, compare header, footer and repeated blocks between them. Copies
    made by hand become one shared component **before** a new page is added.
  - Check for `outline-none` or `outline: none` with no focus replacement.
- **List each screen's missing states:** empty, loading, error, disabled.
- **Report briefly:** the stack, the top 5–8 problems ranked by visual impact, and the
  plan. If the user gave a design brief or mockups, note where the UI departs from it.

### 2. Set up tokens

One source of truth for colour, radius, type, spacing and shadow, as semantic names
(`bg`, `fg`, `muted`, `muted-fg`, `accent`, `accent-fg`, `border`, `ring`, `danger`,
`success`, `warning`). Use semantic names, not palette names, so dark mode is a variable swap.

- **v4:** raw values go in `:root` and `.dark` (or `[data-theme=dark]`) and are mapped
  with `@theme inline`. Define the dark variant with
  `@custom-variant dark (&:where(.dark, .dark *));` when the app toggles a class.
  Otherwise `dark:` follows `prefers-color-scheme` by default. See reference §3 and §7.
- **Theme already applied at runtime** (for example, a JSON theme written to CSS
  variables): don't add `.dark` or `@custom-variant`. Map the existing variables
  with `@theme inline { --color-bg: var(--app-bg); }`, and let the runtime switch
  themes.
- **Enforce the tokens** with `--color-*: initial;` in `@theme`, so stray
  `bg-blue-500` classes stop compiling. Everything built on the default palette goes
  too, `bg-black/60` included, so add tokens for those cases, such as `--color-scrim`
  for dialog backdrops.
- **v3:** use the same CSS variables, mapped in `tailwind.config` `theme.extend.colors` (Assumed; check the v3 docs).
- **Values:**
  - Pick a 4px-based spacing scale. Keep a small set of type sizes (body around 13–14px for desktop apps), one radius plus derived sizes, and two or three shadows.
  - Check each fg/bg pair for 4.5:1 text contrast and each border or ring for 3:1 *before* using it (ui-ux §4).
  - Dark surfaces use dark grey, not pure black, and raised surfaces get lighter.
- **v4 defaults to pin:**
  - Give `border` an explicit colour, because it defaults to `currentColor`.
  - `ring` is 1px by default.
  - Use `outline-hidden`, not `outline-none`, and only as `focus-visible:outline-hidden` next to a `ring-*` focus style.

### 3. Build or extract the component set

Build only the components the screens use, from this list: **Button, Input, Card,
Badge, Dialog, Toolbar, Segmented control, List row, Empty state, Toast**. Extract a component when the
same structure appears in two or more places, or when it carries a11y wiring. Long
class lists inside a component are fine. `@apply` is not the abstraction; the
component file is (reference §1–2).

- Put them in `components/ui/`, one component per file. Use the shadcn layout if
  `components.json` exists (reference §8).
- Each component:
  - accepts `className` (`class` in Svelte or Vue), merged last via `cn()` (clsx + tailwind-merge). If
    tailwind-merge isn't installed and the user declines it, join classes plainly and
    don't rely on `className` overriding conflicting internal utilities;
  - spreads native props;
  - exposes variants through cva or tv if installed, or a typed lookup object if not.
- Variants should be few and named for intent: Button `primary | secondary | ghost |
  danger` × `sm | md | icon`, and Badge `neutral | info | success | warning | danger`.
- **Behaviour comes from primitives, not hand-rolled code.**
  - Dialog, menus, popovers, tabs, listbox and combobox: use the headless library already installed. With none, use native `<dialog>` and popover (with a fallback) where they cover the need, and propose a headless library only for what they do not, such as a combobox.
  - Style them from their `data-state` / `aria-*` attributes.
- **Every interactive component defines all of these states:**
  - rest, hover, active, focus-visible (a ring of at least 2px at 3:1);
  - disabled (with a reason available);
  - selected where relevant.
- **Per component:**
  - Toolbar and List row: roving tabindex, arrow keys and one tab stop (ui-ux §7).
  - Dialog: initial focus on the least destructive action for destructive prompts, Esc closes, focus returns to the trigger. Safari and WKWebView don't focus a `<button>` on click, so `document.activeElement` isn't the trigger there. Store the opener explicitly, either the trigger ref or the last `pointerdown` target (ui-ux §10).
  - Segmented control (a choice of 2–4 modes): use buttons with `aria-pressed`, or radios. Use the APG tablist pattern only if each option swaps a panel.
  - Toast: `role="status"`, or `role="alert"` for errors, which don't auto-dismiss. A toast is never the only place critical info or an action lives.
  - Empty state: says why it's empty and offers the next action.
- Status is never colour alone. Pair it with an icon or text.

### 4. Apply to screens

Go one screen at a time:

- Replace ad-hoc markup with the components.
- Replace raw values with tokens.
- Fix layout using spacing for grouping: tighter inside a group, looser between groups.
- Left-align text and line up edges.
- Use `tabular-nums` for numbers that change.
- Keep **one primary action per view** and de-emphasise the rest rather than making the primary louder.
- Use progressive disclosure for rare settings, at most two levels deep.
- Finish with the small things (ui-ux §11): inner corners that match the outer ones, see-through borders, clean gradients,
  faded scroll edges, soft icon swaps, product photos blended into the surface. Only where the screen has a place for them.

Screenshot after each screen and compare with the "before" images.

### 5. Check states, a11y and dark mode

Use the checkable rules at the end of each ui-ux section. At minimum:

- Every list or panel has empty (first use vs no results), loading (nothing under
  1s, spinner or skeleton for about 2–10s, progress bar plus Cancel over 10s) and error
  (inline, specific, input kept) states.
- **Contrast:** text ≥ 4.5:1, including placeholder and muted text. Focus rings,
  selected markers and icon-only controls ≥ 3:1. A border needs 3:1 only when it is
  the only thing that shows where a control is, such as an input with no fill.
  Decorative separators are exempt under 1.4.11. Targets ≥ 24×24px.
- **Keyboard only:** tab through every screen. Focus is always visible and never hidden
  behind sticky bars. Dialogs trap and return focus. Single-key shortcuts fire only
  in their focused view, never while typing.
- Reversible actions offer undo instead of a confirm dialog. Irreversible ones
  confirm with a specific count and noun and an outcome-labelled button.
- Dark mode and light mode both look intended, with no hard-coded colours leaking
  through. `prefers-reduced-motion` is honoured.
- **Tauri desktop shell (ui-ux §10):**
  - Drag regions on the titlebar, plus the start-dragging capability.
  - If the user asked for a native menu: commands with `CmdOrCtrl` accelerators.
  - Treat WebKit as the CSS baseline, because macOS and Linux use WebKit webviews.
  - These conventions are Assumed, so confirm each in the app:
    - `cursor: default` on controls;
    - chrome text can't be selected;
    - the body doesn't scroll, only panes do.
  - For Electron, check the same native-feel points against Electron's own docs.

### 6. Verify by running the app

- Run the app the way the project does it, using the `run` skill or the project's dev
  command. For a Tauri app, run its dev command.
- **Capture the real renderer.** In Tauri, opening the dev URL in a browser shows the
  same UI rendered in Chromium, not WKWebView or WebKitGTK. To capture the native
  window, use the computer-use app screenshot on the app if available. On macOS,
  `screencapture -x -l <windowID>` also works. If you can only use the dev URL, say so
  in the report and treat WebKit-specific behaviour as unverified.
- **Let transitions settle.** With `transition-*`, a screenshot taken right after a
  state change shows the old colour. Wait about 300 ms before capturing, or disable
  transitions while capturing.
- Screenshot each screen in light and dark, plus one empty, one loading and one error
  state, into `ui-after/`. Put each next to its "before" image.
- Do one keyboard-only pass, and note anything you could not reach.
- Run the project's lint, typecheck and tests.
- **Report:**
  - what changed;
  - the before/after screenshots;
  - which checks passed;
  - what was not verified, such as WebView2 or WebKitGTK when you only ran on macOS, or an Assumed rule you relied on.

## Style

- Prefer deleting variation over adding options.
- Fewer components with fewer variants beat a sprawling library.
- When the reference marks a claim as Assumed or version-sensitive (shadcn and
  tailwind-variants move fast), check the installed version's docs before relying on it.
