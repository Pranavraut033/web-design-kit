# WCAG 2.2 checks

Checked 2026-12-23. Short paraphrases, not the normative text. Before quoting a criterion or
deciding an edge case, open the source. Sources point into the standard.

| SC | Level | Name | Look for | Source |
|---|---|---|---|---|
| 1.1.1 | A | Non-text Content | Text alternative with the same purpose; decoration hidden (`alt=""`) | https://www.w3.org/TR/WCAG22/#non-text-content |
| 1.2.2 | A | Captions (Prerecorded) | Prerecorded video with sound has captions, unless it is a labelled alternative to text on the page | https://www.w3.org/TR/WCAG22/#captions-prerecorded |
| 1.3.1 | A | Info and Relationships | Headings, lists, tables, labels exist in markup | https://www.w3.org/TR/WCAG22/#info-and-relationships |
| 1.3.2 | A | Meaningful Sequence | Where order affects meaning, the reading order can be read from the markup | https://www.w3.org/TR/WCAG22/#meaningful-sequence |
| 1.4.1 | A | Use of Color | Colour is not the only cue | https://www.w3.org/TR/WCAG22/#use-of-color |
| 1.4.3 | AA | Contrast (Minimum) | Text 4.5:1; large text 3:1 | https://www.w3.org/TR/WCAG22/#contrast-minimum |
| 1.4.4 | AA | Resize Text | Up to 200% with nothing lost | https://www.w3.org/TR/WCAG22/#resize-text |
| 1.4.10 | AA | Reflow | 320 CSS px wide without two-way scrolling | https://www.w3.org/TR/WCAG22/#reflow |
| 1.4.11 | AA | Non-text Contrast | Control cues, states, needed graphics 3:1 | https://www.w3.org/TR/WCAG22/#non-text-contrast |
| 1.4.12 | AA | Text Spacing | Nothing lost with the spacing below | https://www.w3.org/TR/WCAG22/#text-spacing |
| 1.4.13 | AA | Content on Hover or Focus | Dismissible, hoverable, persistent | https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus |
| 2.1.1 | A | Keyboard | All functions work by keyboard | https://www.w3.org/TR/WCAG22/#keyboard |
| 2.1.2 | A | No Keyboard Trap | Focus can always leave | https://www.w3.org/TR/WCAG22/#no-keyboard-trap |
| 2.2.2 | A | Pause, Stop, Hide | Beside other content: auto moving, blinking or scrolling over 5 s, and auto-updating of any duration, have a control | https://www.w3.org/TR/WCAG22/#pause-stop-hide |
| 2.3.1 | A | Three Flashes or Below Threshold | No more than 3 flashes a second, unless below thresholds | https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold |
| 2.3.3 | AAA | Animation from Interactions | Interaction motion can be turned off | https://www.w3.org/TR/WCAG22/#animation-from-interactions |
| 2.4.1 | A | Bypass Blocks | A way past blocks repeated across pages | https://www.w3.org/TR/WCAG22/#bypass-blocks |
| 2.4.2 | A | Page Titled | Title says topic or purpose | https://www.w3.org/TR/WCAG22/#page-titled |
| 2.4.3 | A | Focus Order | Order keeps meaning and operation | https://www.w3.org/TR/WCAG22/#focus-order |
| 2.4.4 | A | Link Purpose (In Context) | Purpose clear from text or context | https://www.w3.org/TR/WCAG22/#link-purpose-in-context |
| 2.4.6 | AA | Headings and Labels | They describe topic or purpose | https://www.w3.org/TR/WCAG22/#headings-and-labels |
| 2.4.7 | AA | Focus Visible | Keyboard focus can be seen | https://www.w3.org/TR/WCAG22/#focus-visible |
| 2.4.11 | AA | Focus Not Obscured (Minimum) | Focused item not wholly hidden | https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum |
| 2.5.3 | A | Label in Name | Accessible name contains the visible text | https://www.w3.org/TR/WCAG22/#label-in-name |
| 2.5.7 | AA | Dragging Movements | Anything done by dragging also works with a single pointer without dragging, unless essential or left to the browser | https://www.w3.org/TR/WCAG22/#dragging-movements |
| 2.5.8 | AA | Target Size (Minimum) | 24 by 24 CSS px, with exceptions | https://www.w3.org/TR/WCAG22/#target-size-minimum |
| 3.1.1 | A | Language of Page | `lang` is set | https://www.w3.org/TR/WCAG22/#language-of-page |
| 3.3.1 | A | Error Identification | Error item named and described in text | https://www.w3.org/TR/WCAG22/#error-identification |
| 3.3.2 | A | Labels or Instructions | Inputs have them | https://www.w3.org/TR/WCAG22/#labels-or-instructions |
| 4.1.2 | A | Name, Role, Value | Every control exposes them | https://www.w3.org/TR/WCAG22/#name-role-value |
| 4.1.3 | AA | Status Messages | Announced without taking focus | https://www.w3.org/TR/WCAG22/#status-messages |

This table is a selection for a one-page marketing site, not all of WCAG 2.2. For a finding under
a criterion not listed here, look up its number and level on w3.org before reporting it; never
cite them from memory. 2.3.3 is AAA: report it as good practice, not as an AA finding.

## Numbers

- **Contrast** (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html):
  ratio (L1 + 0.05) / (L2 + 0.05). Large text is 18 pt (24 px), or 14 pt bold (about
  18.5 px). Do not round up. Inactive controls, pure decoration and logotypes are exempt.
- **Non-text contrast** (https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html):
  3:1 against adjacent colours, not rounded. Disabled controls are exempt.
- **Reflow** (https://www.w3.org/WAI/WCAG22/Understanding/reflow.html): 320 CSS px equals
  1280 px at 400% zoom. Maps, video, data tables and similar two-dimensional content are
  excepted; the content around them is not.
- **Text spacing** (https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), times font
  size: line height 1.5, after paragraphs 2, letters 0.12, words 0.16.
- **Target size** (https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html):
  exceptions are spacing (a 24 px circle on each small target touches no other target or
  circle), an equivalent control, inline in text, browser default size, and essential.
- **Pause, stop, hide** (https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html):
  the 5-second limit is for moving, blinking or scrolling content. Auto-updating content beside
  other content has no time limit: it needs pause, stop, hide or a control over how often it
  updates, unless essential. A preloader that is the only content needs no control. A stop that
  lasts only while the user has focus on the animation is not a pause mechanism. This skill's own
  application, not stated on the source page: an auto-advancing carousel beside other content
  usually needs a control, and `prefers-reduced-motion` alone is not that control.

- **Dragging** (https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html): a keyboard
  equivalent alone does not meet 2.5.7; a click or tap way is needed.

## Limits of testing

- Tools cannot check everything; human judgement is needed
  (https://www.w3.org/WAI/test-evaluate/tools/selecting/).
- Conformance is about full pages, each responsive variation, and complete processes
  (https://www.w3.org/WAI/WCAG22/Understanding/conformance). A partial check supports no claim.

## axe-core, if used

- Licence MPL-2.0. It returns unsure items as "incomplete" for manual review
  (https://github.com/dequelabs/axe-core).
- Tags do not include each other. For A and AA rules pass all of them:
  `axe.run({ runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] })`
  (https://github.com/dequelabs/axe-core/blob/develop/doc/API.md).
