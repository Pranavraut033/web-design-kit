# UI/UX best practices for application UIs (desktop / Tauri 2), a reference for agents polishing an app UI

Researched 2026-11-26. Every claim is tagged **Verified** (followed by the source, which was read during this session) or **Assumed** (plausible or widely practised, but not confirmed from a primary source in this session). Short source keys are expanded in the Sources list at the end. Items that can go stale, such as Tauri versions, HIG change logs and plugin APIs, carry a date.

## Contents
1. Visual hierarchy
2. Spacing, layout, alignment
3. Typography
4. Colour and contrast (WCAG 2.2)
5. States: empty, loading, error, disabled, interactive
6. Feedback and undo
7. Keyboard use
8. Density, consistency, progressive disclosure
9. Common polish mistakes
10. Desktop-app specifics (Tauri 2 / webviews)
11. Finishing touches (web)
- Sources

---

## 1. Visual hierarchy

- Use relative size to signal importance, since larger elements get noticed first. NN/g suggests using no more than about 3 sizes in a layout, with 2–3 type sizes marking content levels. **Verified** [NNG-VIS] (published 2020-03-01, reviewed 2026-09-01)
- Hierarchy comes from scale, colour, spacing and placement. If users can't tell where to look first, the hierarchy is missing. **Verified** [NNG-VIS]
- Do not reduce text contrast to de-emphasise content, because it hurts legibility. Check any grey text with a contrast checker. **Verified** [NNG-VIS]
- Proximity (Gestalt): items placed close together read as a group. This is the cheapest tool for creating hierarchy. **Verified** [NNG-VIS]
- Each view gets one primary action, which is the only filled or accent button. Secondary actions are outline or ghost buttons, and tertiary actions are text buttons or menu items. **Assumed** (common design-system practice, not tied to a fetched source)
- Refactoring UI (summary only): emphasise by *de-emphasising* the competing elements, with softer colour and lighter weight for secondary text, rather than making the primary element louder. Use weight and colour before size. Labels are often unnecessary when the data format speaks for itself. **Assumed** (from the book, not fetched)
- Platform type ramps express hierarchy with semibold rather than bold (Windows), and recommend Regular through Bold and avoiding Ultralight, Thin and Light (Apple). **Verified** [MS-TYPE], [HIG-TYPE]
- Possible conflict: NN/g's "about 3 sizes" applies to a single layout, while platform ramps define 9–11 styles. Pick a small subset of the ramp for each view. **Verified** (both sources), and the resolution is **Assumed**

**Rules**
- [ ] Each view has at most one accent-filled button. **Assumed**
- [ ] A single view uses no more than 3–4 distinct font sizes and no more than 2–3 weights. **Verified** [NNG-VIS] for sizes; the weight count is **Assumed**
- [ ] Secondary text is de-emphasised with colour or weight and still passes 4.5:1. **Verified** [WCAG-CONTRAST], [NNG-VIS]

## 2. Spacing scale, layout, alignment

- Windows/Fluent spacing values: 8epx between buttons, between a button and its flyout, and between a control and its header. 12epx between a control and its label, and between content areas. 16epx from the surface edge to text. Indented content inside an expander sits at 48epx. **Verified** [MS-SPACING] (updated 2026-10-14)
- Fluent links consistent spacing and gutters to its rounded-corner logic, and treats them as the way components are grouped semantically. **Verified** [MS-SPACING]
- Apple's *iPadOS* pointer guidance: add about 12pt of padding around elements with a bezel and about 24pt around elements without one. Keep hit regions of adjacent bar buttons contiguous, because gaps make the hover highlight flicker. **Verified** [HIG-POINT] (iPadOS section). Applying it to macOS or desktop webviews is **Assumed**
- Use a 4px base unit and choose spacing tokens from a short scale (for example 4, 8, 12, 16, 24, 32, 48). Do not use arbitrary values such as 5, 7, 10 or 15. **Assumed** (consistent with the Fluent values above. Material 3's spacing page returned no body text, so M3's "4dp grid" is unverified)
- Spacing inside a group must be smaller than spacing between groups. Otherwise proximity sends the wrong grouping signal. **Verified** for the principle [NNG-VIS]; the "inner < outer" rule is **Assumed**
- Left-align text by default. Centre only rare cases such as captions under icons. **Verified** [MS-TYPE]

**Rules**
- [ ] Every margin, padding and gap value comes from the spacing token scale (grep the CSS for raw px values outside the tokens). **Assumed**
- [ ] Label-to-control gaps are smaller than gaps between control groups. **Assumed**
- [ ] Hit areas of adjacent toolbar buttons touch, with no dead gaps. **Verified** [HIG-POINT] (iPadOS); applying it on desktop is **Assumed**

## 3. Typography

- macOS default text size is 13pt and the minimum is 10pt. The built-in macOS styles are Large Title 26/32, Title 1 22/26, Title 2 17/22, Title 3 15/20, Headline 13/16 Bold, Body 13/16, Callout 12/15, Subheadline 11/14, Footnote 10/13, and Caption 1 and 2 at 10/13 (size/line height in pt). macOS does not support Dynamic Type. **Verified** [HIG-TYPE]
- Windows 11 type ramp (Segoe UI Variable, size/line height in epx): Caption 12/16, Body 14/20, Body Strong 14/20 semibold, Body Large 18/24, Subtitle 20/28, Title 28/36, Title Large 40/52, Display 68/92. **Verified** [MS-TYPE] (updated 2026-07-14)
- Windows: use Regular for most text and Semibold for titles. Bold and italic are not part of the ramp. The minimum is 12px Regular or 14px Semibold. Use sentence case for all UI text, including titles. **Verified** [MS-TYPE]
- Line length: Windows recommends 50–60 characters per line and says to avoid fewer than 20 or more than 60. **Verified** [MS-TYPE]
- GNOME: use the system font (now Adwaita Sans, derived from Inter). Keep the number of sizes and weights low. Avoid italics and ALL CAPS, and do not hard-code sizes, so accessibility scaling keeps working. Use typographic characters such as the ellipsis (…), × and en dash, and put a narrow no-break space between a number and its unit. **Verified** [GNOME-TYPE]
- Apple: avoid light weights, especially at small sizes. **Verified** [HIG-TYPE]
- Tabular numerals: `font-variant-numeric: tabular-nums` gives every digit the same width so columns of numbers line up. It depends on the font having OpenType `tnum` glyphs, and the property is Baseline widely available (since 2020-01). **Verified** [MDN-FVN]
- A system font stack for desktop webviews, such as `font-family: system-ui, -apple-system, "Segoe UI Variable Text", "Segoe UI", "Adwaita Sans", Cantarell, Ubuntu, sans-serif;`. **Assumed** (the specific stack is not from a fetched source. Apple, Microsoft and GNOME all say to prefer the system font: **Verified** [HIG-TYPE], [MS-TYPE], [GNOME-TYPE])
- Body line height of about 1.2–1.5× for UI text. Platform ramps use a ratio of about 1.23 (macOS 13/16) to 1.43 (Windows 14/20). **Verified** (computed from [HIG-TYPE] and [MS-TYPE])

**Rules**
- [ ] Base UI text is about 13px (macOS feel) or 14px (Windows feel), and never below the platform minimum (10pt macOS, 12px Windows). **Verified** [HIG-TYPE], [MS-TYPE] for the values. Treating 1pt as 1 CSS px in a webview is **Assumed**
- [ ] Every numeric column, counter, timer and readout uses `tabular-nums`. **Verified** [MDN-FVN] for the mechanism; applying it everywhere is **Assumed**
- [ ] Prose blocks are capped at about 60–75ch with `max-width`. **Verified** [MS-TYPE] (60); the 75 upper bound is **Assumed**
- [ ] No ALL CAPS body text and no weights below 400. **Verified** [GNOME-TYPE], [HIG-TYPE]

## 4. Colour and contrast (WCAG 2.2 exact criteria)

| SC | Level | Requirement (paraphrased) | Source |
|---|---|---|---|
| 1.4.1 Use of Color | A | Colour is not the only visual means of conveying information | **Verified** [WCAG22] |
| 1.4.3 Contrast (Minimum) | AA | Text ≥ 4.5:1. Large text ≥ 3:1, where large means ≥ 18pt (about 24px) or ≥ 14pt bold (about 18.5px). Ratios are not rounded, so 4.499 fails. Inactive (disabled) components and logos are exempt. **Placeholder text is not exempt** | **Verified** [WCAG22], [WCAG-CONTRAST] |
| 1.4.11 Non-text Contrast | AA | ≥ 3:1 against adjacent colours for the visual information needed to identify a component and its state (borders when nothing else identifies the control, checkmarks, focus indicators) and for meaningful graphics. Hover styling is supplemental. Disabled controls are exempt | **Verified** [WCAG22], [WCAG-NONTEXT] |
| 2.4.7 Focus Visible | AA | Any keyboard-operable UI has a mode where the focus indicator is visible | **Verified** [WCAG22] |
| 2.4.11 Focus Not Obscured (Minimum) | AA, new in 2.2 | The focused component is not *entirely* hidden by author content such as sticky bars, non-modal panels or banners. Technique C43 is `scroll-padding` | **Verified** [WCAG22], [WCAG-FNO] |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA, new | No part of the focused component is hidden | **Verified** [WCAG22] |
| 2.4.13 Focus Appearance | AAA, new | The indicator's area is at least that of a 2 CSS px perimeter, with ≥ 3:1 contrast between focused and unfocused states | **Verified** [WCAG22] |
| 2.5.8 Target Size (Minimum) | AA, new | Targets are ≥ 24×24 CSS px. Exceptions: spacing (a 24px circle centred on the target doesn't intersect another target or circle), an equivalent control, inline text, user-agent control, essential. 2.5.5 is the stricter 44×44 version. The criterion applies to mouse and trackpad as well as touch | **Verified** [WCAG22], [WCAG-TARGET] |
| 3.3.7 Redundant Entry | A, new | Information already entered in the same process is auto-filled or offered for selection. Exceptions: essential, security, no longer valid | **Verified** [WCAG22] |
| 3.3.8 Accessible Authentication (Min) | AA, new | No cognitive-function test (such as recalling a password or solving a puzzle) at any authentication step unless one of these is provided: an alternative method, a mechanism that helps the user complete the test, object recognition, or personal content | **Verified** [WCAG22]. Allowing paste and password-manager autofill counts as such a "mechanism": **Assumed** (from general knowledge of the Understanding doc, not fetched) |
| 4.1.1 Parsing | removed in 2.2 | — | **Verified** [WCAG22] |
| 2.1.4 Character Key Shortcuts | A | See §7 | **Verified** [WCAG22] |

Dark theme:
- Material Design (M2 guidance) recommends #121212 dark grey rather than pure black as the base surface. Higher elevation is shown with *lighter* surfaces (semi-transparent white overlays), because shadows are hard to see on dark backgrounds. **Verified** (search summary of [M2-DARK] and codelabs; a direct fetch of the page returned no body text)
- Material M2 also specifies desaturated "200" tones, text opacities of 87%, 60% and 38%, and an example contrast of 15.8:1. **Assumed** (the fetch echoed the prompt and was not independently confirmed). M3 replaced overlays with tone-based surface containers. **Assumed** (the M3 pages returned no content)
- Apple: use semantic, adaptive colours rather than hard-coded values. The minimum contrast is 4.5:1, and 7:1 is the target for custom colours, especially for small text. Test with Increase Contrast and Reduce Transparency enabled. Darken white-background images slightly in dark mode. **Verified** [HIG-DARK] (change log 2024-08-06)
- Apple: avoid an app-specific appearance setting and follow the system. However, "in rare cases" a dark-only UI suits immersive media viewing apps, where it lets the UI recede and keeps focus on the media. This is relevant to photo and media tools. **Verified** [HIG-DARK]
- Apple: in dark mode, elevated (foreground) backgrounds are brighter than base backgrounds. This is stated for iOS/iPadOS. **Verified** [HIG-DARK]. Applying it on macOS is **Assumed**
- Saturated brand colours on dark surfaces vibrate and fail contrast, so use lighter, less saturated tints of the accent for text and icons on dark. **Assumed**

**Rules**
- [ ] All text, including placeholder, secondary and caption text, is ≥ 4.5:1. Only text ≥ 24px, or ≥ 18.5px bold, may drop to 3:1. **Verified** [WCAG-CONTRAST]
- [ ] Focus rings, selected-state markers, icon-only buttons and any border that is a control's *only* visual identifier (such as an unfilled input) are ≥ 3:1 against adjacent colours. Decorative separators and dividers are exempt. **Verified** [WCAG-NONTEXT]
- [ ] Every status (error, success, selected, flagged) has a non-colour cue such as an icon, text, a shape or weight. **Verified** [WCAG22] 1.4.1
- [ ] Clickable targets are ≥ 24×24 CSS px or meet the spacing exception. Aim for 28–32px for toolbar icons. **Verified** [WCAG-TARGET] for 24; the 28–32 figure is **Assumed**
- [ ] Sticky headers and footers or floating panels never fully cover the focused element. Use `scroll-padding`. **Verified** [WCAG-FNO]
- [ ] The dark base surface is dark grey (about #121212), not #000, and raised surfaces are lighter. **Verified** [M2-DARK] for #121212 and lighter elevation. Lighter elevated surfaces are also **Verified** [HIG-DARK] (stated for iOS/iPadOS). A practical range of about #121212–#1e1e1e is **Assumed**

## 5. States

**Empty** (NN/g, 2021-09-19):
- Never leave a container blank. Say why it is empty (for example "No items match the date range"), explain how content gets added, and offer a direct action (a button or a "Learn more" link). **Verified** [NNG-EMPTY]
- Don't show "No results" while still loading. Show progress until the process finishes. **Verified** [NNG-EMPTY]
- NN/g has no formal three-way taxonomy. Distinguish *first use* (teach and give a call to action), *no results* (echo the query and offer to clear filters) and *cleared/done* (confirm the success state). **Assumed** (the article covers first-use and no-results; "cleared" is only implied)

**Loading** (NN/g response-time limits):
- 0.1s feels instantaneous. 1s keeps the flow of thought, and no special indicator is needed below 1s. 10s is the limit of attention. **Verified** [NNG-RT]
- From about 2 to 10s, use a busy indicator rather than a percent-done bar. Above 10s, use a percent-done bar plus a clear way to cancel. If progress is unknown, show absolute progress such as items processed, and use a spinner only as a last resort. **Verified** [NNG-RT]
- Skeleton screens suit full-page loads under about 10s, and a static content-layout skeleton works best. Use a spinner for a single module (about 2–10s) and a progress bar for long processes (>10s). Skeletons on very fast loads flash, and frame-only skeletons look broken. **Verified** [NNG-SKEL]
- Delay showing any loader by about 200–300ms so fast operations don't flash. Reserve space for the incoming content to avoid layout shift. **Assumed**

**Error** (NN/g, 2023-05-14):
- Place the error next to its source. Make it noticeable with an icon, a border and high contrast, not colour alone. Match severity: inline or toast for minor errors, and a modal only for severe ones. **Verified** [NNG-ERR]
- Don't validate prematurely, for example flagging a field merely because it lost focus. Write in plain language, be specific (not "An error occurred"), suggest a fix, and don't blame the user. **Verified** [NNG-ERR]
- Preserve the user's input. Offer likely fixes. **Verified** [NNG-ERR]

**Disabled:**
- Native `disabled` removes the control from the tab order. `aria-disabled="true"` keeps it focusable so screen-reader users can discover it. Use the latter for toolbar items and menu, listbox, tab and tree items. Disabled menu items stay focusable. **Verified** [APG-KBD], [APG-MENU]
- Disabled controls are exempt from contrast requirements. **Verified** [WCAG-CONTRAST], [WCAG-NONTEXT]. They still need to be visibly distinguishable and their purpose readable. **Assumed**
- Explain why a control is disabled, with a tooltip or helper text on an `aria-disabled` control, or keep it enabled and show a validation message on activation. **Assumed**

**Interactive states:**
- Hover is supplemental under 1.4.11, but focus and selected indicators must reach 3:1. **Verified** [WCAG-NONTEXT]
- DOM focus is distinct from selection (except where selection follows focus). Expose selection with `aria-selected` or `aria-checked`. **Verified** [APG-LISTBOX]
- Every interactive component defines rest, hover, active/pressed, focus-visible, selected (if applicable) and disabled states, and these are visually distinct from one another. **Assumed**

**Rules**
- [ ] Every list or panel has distinct designs for loading, empty-first-use, empty-no-results and error states. **Verified** [NNG-EMPTY] for loading versus empty; the rest is **Assumed**
- [ ] No spinner for operations under 1s. Show a progress bar and a Cancel button for anything over 10s. **Verified** [NNG-RT]
- [ ] Error text names the field or file and the fix, and the input is preserved. **Verified** [NNG-ERR]
- [ ] Each disabled control has a discoverable reason. **Assumed**

## 6. Feedback and undo

- Prefer undo to confirmation. Confirmations interrupt, and when overused they train users to click through without reading. **Verified** [NNG-CONFIRM]
- Reserve confirmation for serious or irreversible actions. Restate the action and its consequence specifically, label buttons with outcomes ("Delete 12 items" / "Keep"), avoid a default answer, and for the most dangerous cases require a deliberate step such as typing a word, used rarely. **Verified** [NNG-CONFIRM]
- An APG dialog asking about an irreversible action should initially focus the *least destructive* button. **Verified** [APG-DIALOG]
- Status messages (such as "Saved", "5 results" or progress) must be programmatically determinable without moving focus. Use `role="status"` for results and progress, and `role="alert"` for errors and warnings. Using `role="alert"` or `aria-live="assertive"` for unimportant messages is a listed failure. **Verified** [WCAG-STATUS]
- An APG alert must not move focus and should not disappear automatically (see WCAG 2.2.3), and frequent alerts are disruptive (see 2.2.4). **Verified** [APG-ALERT]
- Toast duration: there is no NN/g figure. Design systems converge on about 5s by default (Canva: 5s default, 10s max; ServiceTitan: 8s), pause on hover, and allow enough time for keyboard users to reach the toast. **Verified** only as design-system practice [CANVA-TOAST] and the search summary; there is no authoritative standard
- Never put the sole copy of critical information or the only way to perform an action in an auto-dismissing toast. An "Undo" toast needs a keyboard path (such as Cmd/Ctrl+Z), and the action should also be reachable from History or a menu. **Assumed** (follows from [APG-ALERT] and WCAG 2.2.1/2.2.3)
- Optimistic UI: apply the change immediately, sync in the background, and on failure revert visibly with an inline error and a retry option. Use it only for actions that are highly likely to succeed and reversible. **Assumed**

**Rules**
- [ ] Reversible bulk actions (delete to trash, archive, apply a preset) use undo, not a confirm dialog. **Verified** [NNG-CONFIRM]
- [ ] Irreversible actions confirm with a specific count and noun, use outcome-labelled buttons, and focus Cancel initially. **Verified** [NNG-CONFIRM], [APG-DIALOG]
- [ ] Toast containers use `role="status"` (errors use `role="alert"` and persist until dismissed). **Verified** [WCAG-STATUS], [APG-ALERT]

## 7. Keyboard use

- Tab and Shift+Tab move between components, and arrow keys move within a composite. A composite (toolbar, listbox, grid, menu, tabs) exposes exactly one tab stop. Don't use positive `tabindex`. DOM order should match visual and reading order. **Verified** [APG-KBD]
- Roving tabindex: the active item has `tabindex="0"` and all others `-1`. On an arrow key, swap the values and call `focus()`. The alternative is `aria-activedescendant` on the container. Pointer clicks must update the same state. **Verified** [APG-KBD]
- Toolbar: Left and Right arrows (Up and Down when vertical, with `aria-orientation="vertical"`). Home and End are optional, wrapping is optional, and remembering the last-focused item is optional. Name the toolbar with `aria-label` or `aria-labelledby`. **Verified** [APG-TOOLBAR]
- Listbox: in single-select, selection can follow focus. In multi-select, Space toggles, Shift+arrows extend, and Ctrl+A selects all. Type-ahead is recommended for more than 7 options, and Home and End for more than 5. **Verified** [APG-LISTBOX]
- Menu: focus moves to the first item on open. Enter activates and closes. Escape closes and returns focus to the invoker. Tab leaves and closes all menus. Disabled items are focusable but inert. **Verified** [APG-MENU]
- Modal dialog: on open, focus moves inside the dialog (first focusable element, a static title for long content, or the least destructive button). Tab is trapped and wraps. Escape closes. On close, focus returns to the invoker. Use `role="dialog"`, `aria-modal="true"` and `aria-labelledby`. **Verified** [APG-DIALOG]. Native `<dialog>.showModal()` handles much of this. **Assumed**
- WCAG 2.1.4: single-character shortcuts (letters, digits, punctuation) must be turn-off-able, remappable to include a modifier, or active only while their component has focus. **Verified** [WCAG22]. In practice, scope single-key commands such as rating or flag keys to the focused grid or viewer, or offer a setting. **Assumed**
- Shortcut selection (APG): keep the set small and use mnemonics. Avoid modifier+Tab/Enter/Space/Esc, Alt+function keys, Caps Lock/Insert/Scroll Lock combinations, macOS Ctrl+Option combinations, and browser functions. Standard keys: Shift+F10 for the context menu, Ctrl/Cmd+C, V, X and Z, and redo is Ctrl+Y on Windows/Linux and Cmd+Shift+Z on macOS. **Verified** [APG-KBD]
- Apple: don't repurpose standard shortcuts. Prefer Command as the main modifier, Shift as secondary, and Option sparingly, and avoid Control. List modifiers in the order Control, Option, Shift, Command. Define custom shortcuts only for the most frequent commands. **Verified** [HIG-KEYS] (change log 2025-06-09)
- GNOME: prefer Ctrl+letter, with Shift+Ctrl to reverse or extend. Avoid Alt (it conflicts with access keys) and Super. F10 opens the primary menu, Menu or Shift+F10 opens the context menu, and Esc closes transient UI. **Verified** [GNOME-KEYS]
- Make shortcuts discoverable by showing them in tooltips ("Delete (⌫)") and in native menu accelerators. Shortcuts enhance access and must never be the only path. **Verified** [APG-KBD] for "never the only path"; tooltips are **Assumed**

**Rules**
- [ ] Each toolbar, strip or grid is a single tab stop with arrow-key navigation (roving tabindex). **Verified** [APG-KBD]
- [ ] Opening a dialog moves focus inside it, Escape closes it, and focus returns to the trigger. **Verified** [APG-DIALOG]
- [ ] Single-letter shortcuts fire only when the relevant view has focus, never while typing in an input. **Verified** [WCAG22] 2.1.4
- [ ] Every custom shortcut appears in a menu item or a tooltip. **Assumed**

## 8. Density, consistency, progressive disclosure

- Pointer precision allows smaller targets than touch. WCAG chose 24px because touch-optimised sizes are too strict for all pointers. **Verified** [WCAG-TARGET]. Offer comfortable and compact density by changing spacing tokens and row heights, not font sizes below the minimums. **Assumed** (Fluent compact sizing and GNOME density were not fetched)
- Windows: in confined spaces, use Body Strong as the title, and Caption for very tight areas such as command buttons. **Verified** [MS-SPACING]
- Jakob's Law: users spend most of their time in *other* products and expect yours to behave the same way, so use familiar patterns. **Verified** [NNG-JAKOB] (video, 2017-08-18)
- Apple (all platforms): respond consistently to mouse and trackpad gestures and don't redefine systemwide gestures. **Verified** [HIG-POINT] (Best practices). Using pointer effects consistently throughout the app is **Verified** [HIG-POINT] (iPadOS section)
- Internal consistency: one button component, one icon set, and one radius and spacing scale, reused everywhere. **Assumed**
- Progressive disclosure: put frequently needed features on the initial display and defer advanced ones. Make the path to the secondary level visible and well labelled. **Two levels is the practical maximum**. Staged disclosure (wizards) works only when steps are independent. **Verified** [NNG-PD]

**Rules**
- [ ] Rarely used settings sit behind one clearly labelled "Advanced" disclosure, never nested deeper than 2 levels. **Verified** [NNG-PD]
- [ ] Compact mode changes spacing and row height only, and text stays ≥ the platform minimum. **Assumed**
- [ ] Identical actions look and behave identically in every view. **Assumed**

## 9. Common polish mistakes (audit checklist)

None of these items cite a single source. Each is tagged.
- Inconsistent spacing, radii and shadows (values off the token scale). **Assumed**
- Too many colours or weights. **Verified** [GNOME-TYPE], [NNG-VIS] ("keep sizes and weights low")
- Low-contrast grey text, including placeholder text. **Verified** [WCAG-CONTRAST], [NNG-VIS]
- Missing empty, loading or error states, and blank containers. **Verified** [NNG-EMPTY]
- Layout shift when content, images or loaders arrive. Reserve dimensions and use `aspect-ratio` on thumbnails. **Assumed**
- Edges that don't share alignment lines, and mixed left and centre alignment. **Verified** [MS-TYPE] (left-align by default); the edge alignment point is **Assumed**
- Borders everywhere. Refactoring UI recommends separating with spacing, background tint or shadow before reaching for borders. **Assumed** (the book was not fetched)
- Centring everything. **Verified** [MS-TYPE]
- Inconsistent icon sizes and stroke widths. Use one icon family at a fixed grid (for example 16 or 20px) with a consistent stroke. **Assumed**. Apple notes that SF Symbols weights match text weights. **Verified** [HIG-TYPE]
- Truncation without access to the full text. Use an ellipsis plus a tooltip or `title`. **Assumed**. Conflict: [MS-TYPE] says "use ellipses in most cases" in one table, but its later section says to clip and avoid ellipses unless the container is ill-defined. **Verified** that both statements appear on the page
- Misaligned numbers. Use `tabular-nums` and right-align numeric columns. **Verified** [MDN-FVN] for the mechanism; right alignment is **Assumed**
- Focus ring removed (`outline: none` with no replacement). This violates 2.4.7. Use `:focus-visible` with a ring of ≥ 2px at ≥ 3:1 contrast. **Verified** [WCAG22], [WCAG-NONTEXT]
- Decorative or gratuitous hover and pointer effects. **Verified** [HIG-POINT] (iPadOS section); applying it on desktop is **Assumed**

**Rules**
- [ ] `grep -E "outline:\s*(none|0)"`: each hit has a `:focus-visible` replacement. **Verified** basis [WCAG22] 2.4.7
- [ ] Every `text-overflow: ellipsis` element exposes its full text, via `title` or a tooltip. **Assumed**
- [ ] Count the unique border-radius, font-size and colour values in the CSS. Each set should be small and tokenised. **Assumed**

## 10. Desktop-app specifics (Tauri 2 / webview)

**Engines (stale-prone, checked 2026-11):**
- macOS uses WKWebView, which updates only with the OS, so older macOS versions mean older WebKit. Windows uses WebView2 (Chromium), which is evergreen and self-updating. Linux uses WebKitGTK at whatever version the distro packages. Check caniuse against the *oldest* target engine. **Verified** [TAURI-WV]
- Consequence: treat Safari/WebKit as the baseline. New Chromium-only CSS (for example some anchor-positioning or view-transition features) may be missing on macOS and Linux, so feature-detect with `@supports`. **Assumed**

**Window chrome:**
- `titleBarStyle`: `"Visible"` (default), `"Transparent"` or `"Overlay"` (macOS). Add `hiddenTitle: true`, and `trafficLightPosition` repositions the traffic lights (requires Overlay and decorations). **Verified** [TAURI-CONF]
- `decorations: false` removes the native titlebar. On macOS, a custom titlebar loses some system features "such as moving or aligning the window". **Verified** [TAURI-WIN]. So on macOS prefer `titleBarStyle: "Overlay"` over `decorations: false`. **Assumed**
- `data-tauri-drag-region` applies only to the element that carries it, not its children, so add it to child elements too. This keeps buttons and inputs interactive. It needs the `core:window:allow-start-dragging` capability. A manual implementation calls `startDragging()`, and on double-click (`e.detail === 2`) calls `toggleMaximize()`. **Verified** [TAURI-WIN]
- With Overlay, reserve left padding in the toolbar for the traffic lights (about 70–80px) and give the toolbar a drag region. **Assumed** (the value is not documented)
- `acceptFirstMouse` (macOS) controls whether a click on an inactive window passes through to the webview. **Verified** [TAURI-CONF]
- Create the window with `visible: false` and show it after the window-state plugin restores its geometry, to avoid a flash. **Verified** [TAURI-WSTATE]
- The window-state plugin saves and restores position and size (`saveWindowState` / `restoreStateCurrent` with `StateFlags.ALL`, capability `window-state:default`, requires Rust ≥ 1.90 as of the 2026 docs). The page does not explicitly confirm that maximized state is saved. **Verified** [TAURI-WSTATE]

**Focus in WebKit webviews (macOS and Linux):**
- Safari/WebKit does not focus a `<button>` when it is clicked with the mouse. After a click, `document.activeElement` is `body`, not the button. "Return focus to the trigger" code that captures `document.activeElement` when a dialog opens therefore silently fails in macOS WKWebView. Pass the trigger element explicitly, or record the last `pointerdown` target, and focus that on close. **Verified** in a real macOS Tauri run (2026-11-26). The general WebKit behaviour is documented in MDN's `<button>` "Clicking and focus" notes (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button), which were not re-fetched.
- For the same reason, test `:focus-visible` and focus-return logic in the native window, not in the Chromium dev URL.

**Screenshots of the native window:**
- Opening the dev URL in a browser renders with Chromium, not the app's webview. Capture the native window with a computer-use app screenshot, or on macOS with `screencapture -x -l <windowID>`. Otherwise report that WebKit rendering was not checked. **Assumed** (practical guidance)

**Menus and shortcuts:**
- Native menus use `Menu`/`Submenu`/`MenuItem`/`PredefinedMenuItem`, where predefined items give OS-handled Copy, Paste, Undo and so on. On macOS, top-level entries must be submenus and the first becomes the app (About) menu. On Windows and Linux the menu lives in the window. Use `setAsAppMenu()` on macOS and `setAsWindowMenu()` elsewhere (the latter is unsupported on macOS). Context menus use `menu.popup(at?, window?)`. JS menus must be released with `close()` or `await using` (Tauri ≥ 2.12). Submenu icons need ≥ 2.8. **Verified** [TAURI-MENU], [TAURI-MENU-JS]
- Accelerator strings in the Tauri JS examples use `CmdOrCtrl+O` / `CmdOrCtrl+Shift+K`. **Verified** [TAURI-MENU-JS]. `CmdOrCtrl` maps to Cmd on macOS and Ctrl elsewhere. **Assumed**
- Put every command in the native menu with its accelerator. This gives free discoverability, and on macOS the system menus handle Cmd+Q, Cmd+W, Cmd+, (settings), Cmd+M and Cmd+H. **Verified** for the standard meanings [HIG-KEYS]; the menu-wiring benefit is **Assumed**
- Show platform-appropriate labels (⌘⇧Z on macOS, Ctrl+Y or Ctrl+Shift+Z elsewhere). **Verified** [APG-KBD], [HIG-KEYS]

**Native feel (mostly Assumed; verify in each webview):**
- In the macOS pointer table, the arrow is the "standard pointer for selecting and interacting with content and interface elements", and the pointing hand means the content is a URL link to a webpage, document or other item. **Verified** [HIG-POINT] (macOS section). So set `cursor: default` on buttons and controls and reserve `cursor: pointer` for real links. **Assumed** (inference; Apple doesn't explicitly forbid the hand on buttons)
- No web-style underline on hover for controls. Prefer subtle tint hover effects, and avoid scale or shadow on rows. **Verified** [HIG-POINT] for "tint, not scale, for tightly spaced elements like table rows" (iPadOS section). The underline point and applying this on macOS are **Assumed**
- Set `user-select: none` on chrome (toolbars, sidebars, buttons, labels) and keep it selectable on content (filenames, metadata values, error text, inputs). **Assumed** (the Tauri example titlebar uses `user-select: none`: **Verified** [TAURI-WIN])
- No page-level scroll. The app shell is `height: 100vh; overflow: hidden`, inner panes scroll, and `overscroll-behavior: none` is set on scroll containers. Whether this fully stops rubber-banding in macOS WKWebView is unconfirmed, so test it. **Assumed**
- Block browser shortcuts in production: reload (F5, Ctrl/Cmd+R), find, print, devtools and the default context menu. The third-party `tauri-plugin-prevent-default` does this, but its API has changed across 0.x–5.x, so check the current docs. Only intercept them; don't break Cmd+C/V in inputs. **Verified** only via the search summary of [PREVENT-DEFAULT]; the API is unstable
- Zoom: `zoomHotkeysEnabled` enables Ctrl/Cmd +/- zoom (native control on Windows, a 20% step polyfill on macOS/Linux that needs `webview:allow-set-webview-zoom`). Decide deliberately whether to expose it. **Verified** [TAURI-CONF]
- Follow the system theme with `prefers-color-scheme` and `color-scheme: light dark`. Tauri's `theme` defaults to `null` (system). **Verified** [TAURI-CONF] for the config; the CSS is **Assumed**
- Accent colour: CSS `AccentColor` / `AccentColorText` are system colour keywords, but some engines return a fixed value to resist fingerprinting. Verify per webview and fall back to the brand accent. **Verified** [MDN-SYSCOLOR]
- Reduced motion: honour `@media (prefers-reduced-motion: reduce)` by replacing large movement with fades. It is Baseline widely available. **Verified** [MDN-PRM]
- Apple (macOS): make essential hover-revealed controls available in a context menu, and keep that menu short. **Verified** [HIG-POINT] (macOS, "Touch support for hidden controls"). Implement it with the Tauri `menu.popup()` native menu rather than an HTML menu. **Assumed**
- Drag-and-drop: `dragDropEnabled` (default true) produces Tauri DragDropEvents. Disable it to use HTML5 DnD on Windows. **Verified** [TAURI-CONF]

**Rules**
- [ ] No `cursor: pointer` on non-link buttons. **Assumed** (based on [HIG-POINT])
- [ ] `body` never scrolls, and only panes do. **Assumed**
- [ ] Every titlebar or toolbar background element carries `data-tauri-drag-region`, and the capability grants start-dragging. **Verified** [TAURI-WIN]
- [ ] All commands are in the native menu with `CmdOrCtrl` accelerators. This is a behaviour change, so do it only if the user asks for it in a polish pass. **Verified** [TAURI-MENU-JS] for the syntax
- [ ] Dialog focus-return works in the native WebKit window (see the WebKit focus notes above). **Verified** (first run)
- [ ] Production builds block reload, devtools and the default context menu. **Assumed** (the mechanism is third-party)
- [ ] The window starts hidden and is shown after state restore. **Verified** [TAURI-WSTATE]
- [ ] The UI is tested in WKWebView, WebView2 and WebKitGTK, in light, dark, Increase Contrast and Reduce Motion modes. **Verified** [TAURI-WV], [HIG-DARK]

## 11. Finishing touches (web)

Six small things that make a finished screen look cared for. Use the ones the screen has a place for, through the tokens and
shared components, never one element at a time. Checked 2026-12-31: "tried" means seen in Chrome, not in other browsers.

- **Inner corners follow the outer ones.** Inner radius = outer radius − the gap between them: a 24px card with 12px padding holds a 12px image. The same radius on both makes the gap look thicker at the corners. If the sum is 0 or less, the two are too far apart to relate: use the small radius token. `border-radius: calc(var(--radius-card) - var(--pad-card))`. **Assumed** (geometry, tried)
- **See-through borders.** A border made of the text colour at about 10–15% suits every surface; a fixed grey looks dirty on a coloured one. An element's fill also runs underneath its border, so a border on a white card is simply grey: add `background-clip: padding-box` to let what is behind the card show through. **Verified** [MDN-CLIP] for the fill; the percentages are **Assumed**. Where the border is the only thing marking a control, it still needs 3:1 (§4), so an input keeps its solid one.
- **Gradients without the grey middle.** Plain CSS mixes hex colours in sRGB, and far-apart colours turn muddy halfway. `linear-gradient(90deg in oklch, …)` keeps the middle vivid, but walks round the colour wheel: blue to pink passes through purple, blue to yellow through bright green (tried). Use `in oklch` for neighbouring hues and `in oklab` for opposite ones, or add a middle colour. Tailwind v4 already uses oklab; `bg-linear-to-r/oklch` switches. **Verified** [MDN-INTERP], [TW-BG] for the syntax. Put a plain gradient on the line before as the fallback. Check text contrast along the whole gradient.
- **Faded edges on what scrolls.** Fade the content itself with a mask, so it works over any background: `mask-image: linear-gradient(to bottom, #000 calc(100% - 40px), transparent)`, or `mask-b-from-*` in Tailwind v4. **Verified** [MDN-MASK], [TW-MASK]. Fade only a side that has more to show and drop the fade at the end of the list, or the last row looks disabled. The mask also fades focus rings and the scrollbar: give the scroller `scroll-padding` as large as the fade. For a bar floating over content, see `progressive-blur` in `ui-interactions`.
- **Icons that swap softly.** Copy to check, play to pause: stack both icons in one grid cell so nothing moves, and cross-fade with `opacity` 0↔1, `scale` .8↔1 and `filter: blur(4px)`↔0 over about 180ms. The blur hides the moment when two outlines overlap. **Assumed** (starting values). Both icons are `aria-hidden`; the button's name or a status message says what changed. Reduced motion: swap at once. An icon whose move means something is `animated-state-icon` or `icon-morph` in `ui-interactions`.
- **Product photos that sit in the page.** A photo on white becomes a white box on a tinted surface. `mix-blend-mode: multiply` on the image, with `isolation: isolate` on its container, turns the white into the surface colour. **Verified** [MDN-BLEND] for the mechanism. It tints the product as well: a white or pale product nearly vanishes (tried), a dark surface swallows everything, and customers may choose by colour. For those, use a cut-out picture with a transparent background.

**Rules**
- [ ] Every rounded box directly inside a rounded box has the smaller, calculated radius
- [ ] Each blended photo was looked at in both themes, next to the original
- [ ] A faded edge disappears when there is nothing more to scroll to

Thanks to [charles.unemployed](https://www.instagram.com/reel/DfxOhZmyLXz/), whose video of design rules prompted this section. The wording, limits and tests are ours.

---

## Sources
- [WCAG22] W3C, WCAG 2.2 Recommendation: https://www.w3.org/TR/WCAG22/
- [WCAG-CONTRAST] Understanding 1.4.3: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- [WCAG-NONTEXT] Understanding 1.4.11: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- [WCAG-FNO] Understanding 2.4.11: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- [WCAG-TARGET] Understanding 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- [WCAG-STATUS] Understanding 4.1.3: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- [APG-DIALOG] https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- [APG-TOOLBAR] https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/
- [APG-LISTBOX] https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
- [APG-MENU] https://www.w3.org/WAI/ARIA/apg/patterns/menubar/
- [APG-ALERT] https://www.w3.org/WAI/ARIA/apg/patterns/alert/
- [APG-KBD] https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
- [NNG-RT] https://www.nngroup.com/articles/response-times-3-important-limits/
- [NNG-SKEL] https://www.nngroup.com/articles/skeleton-screens/
- [NNG-ERR] https://www.nngroup.com/articles/error-message-guidelines/ (2023-05-14)
- [NNG-EMPTY] https://www.nngroup.com/articles/empty-state-interface-design/ (2021-09-19)
- [NNG-PD] https://www.nngroup.com/articles/progressive-disclosure/
- [NNG-CONFIRM] https://www.nngroup.com/articles/confirmation-dialog/
- [NNG-VIS] https://www.nngroup.com/articles/principles-visual-design/ (2020-03-01, reviewed 2026-09-01)
- [NNG-JAKOB] https://www.nngroup.com/videos/jakobs-law-internet-ux/ (2017-08-18; the article URL returned 404)
- [HIG-TYPE] https://developer.apple.com/design/human-interface-guidelines/typography (read via the .md variant)
- [HIG-DARK] https://developer.apple.com/design/human-interface-guidelines/dark-mode
- [HIG-KEYS] https://developer.apple.com/design/human-interface-guidelines/keyboards
- [HIG-POINT] https://developer.apple.com/design/human-interface-guidelines/pointing-devices (sections: Best practices, iPadOS, macOS)
- [MS-TYPE] https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography
- [MS-SPACING] https://learn.microsoft.com/en-us/windows/apps/design/basics/content-basics
- [GNOME-TYPE] https://developer.gnome.org/hig/guidelines/typography.html
- [GNOME-KEYS] https://developer.gnome.org/hig/guidelines/keyboard.html
- [M2-DARK] https://m2.material.io/design/color/dark-theme (direct fetch returned no body; via search summary)
- [MDN-FVN] https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
- [MDN-SYSCOLOR] https://developer.mozilla.org/en-US/docs/Web/CSS/system-color
- [MDN-PRM] https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- [MDN-CLIP] https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip
- [MDN-INTERP] https://developer.mozilla.org/en-US/docs/Web/CSS/color-interpolation-method
- [MDN-MASK] https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image
- [MDN-BLEND] https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode
- [TW-BG] https://tailwindcss.com/docs/background-image
- [TW-MASK] https://tailwindcss.com/docs/mask-image
- [TAURI-WV] https://v2.tauri.app/reference/webview-versions/
- [TAURI-WIN] https://v2.tauri.app/learn/window-customization/
- [TAURI-CONF] https://v2.tauri.app/reference/config/
- [TAURI-MENU] https://v2.tauri.app/learn/window-menu/
- [TAURI-MENU-JS] https://v2.tauri.app/reference/javascript/api/namespacemenu/
- [TAURI-WSTATE] https://v2.tauri.app/plugin/window-state/
- [CANVA-TOAST] https://www.canva.dev/docs/apps/design-guidelines/toasts/ (design-system practice, not a standard)
- [PREVENT-DEFAULT] tauri-plugin-prevent-default (third-party): https://docs.rs/crate/tauri-plugin-prevent-default/4.0.4/source/README.md
- Not fetched / no content returned: Material 3 pages (m3.material.io), Refactoring UI (book; summarised from general knowledge, so every point is tagged Assumed).
