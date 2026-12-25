# Entry spec

One interaction = one folder: `entries/<id>/entry.md` and `entries/<id>/demo.html`. The gold example is `entries/hold-to-confirm/`. Copy its structure. Check with `python3 tools/check_entries.py <id>...`.

## entry.md

Front matter is plain `key: value` lines between two `---` lines. Lists are comma-separated on one line. Every key is required except `originated` and `popularised`.

| Key | Value |
|---|---|
| `id` | kebab-case, same as the folder name |
| `name` | the most standard name, sentence case |
| `also_called` | other names, comma-separated, or `none` |
| `tier` | `official`, `standard`, `award` or `product` (known mainly from shipped products, documented by no platform; needs `originated` or `popularised`) |
| `sources` | URLs, comma-separated, or `unverified` |
| `originated` | optional: who introduced it first, as one `Name=https://proof-page`. See "Who started it" |
| `popularised` | optional, instead of `originated`: who made it widely known when someone else had it before, or when being first is not certain. Same form |
| `component` | the UI element: button, toggle, list, sheet, card, tooltip, ... |
| `behaviour` | the input: tap, hold, drag, swipe, scroll, hover, none |
| `motion` | the movement: fill, spring, stretch, ripple, slide, shimmer, ... |
| `driver` | `self-playing`, `state-transition`, `gesture-tracked` or `scrubbed` |
| `platform` | any of `android`, `ios`, `web`, `desktop`, `any`, comma-separated |
| `status` | `draft` or `verified`. `verified` means the owner has opened the demo and accepted how it moves, and `sources` holds at least one checked URL. Only the owner sets it. |

`award` means the kind of interaction seen on websites featured on Awwwards (awwwards.com). It does not mean this collection or its site has won or been featured.

Body, with exactly these five `##` headings, a few lines each, plain words:

- `## What it does`
- `## When to use`
- `## When not to use`
- `## Numbers` (a table: every tunable constant in the demo, its value and what it controls)
- `## Reduced motion` (what the demo does instead)

## demo.html

- **One file, nothing loaded.** No libraries, fonts, images or URLs. Inline `<style>` and `<script>`.
- **Page skeleton:** copy the `<head>` meta tags, the `:root` colour variables (light and dark) and the `main` / `.stage` / `.hint` layout from the gold demo unchanged. Only the stage content and the script differ.
- **Pointer events only** (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`), so mouse, touch and pen all work. No `touchstart`, no `mousedown`. Pure CSS `:hover` / `:active` is fine for hover effects. Set `touch-action` on anything dragged.
- **Tunable numbers are constants at the top of the script** (or CSS custom properties at the top of the style), each with a unit in its name: `HOLD_MS`, `STIFFNESS`, `MAX_STRETCH`.
- **Gesture-tracked motion follows the finger 1:1 while held and is interruptible:** grabbing mid-animation takes over from the current position. Use a `requestAnimationFrame` loop or a spring step, not a CSS transition, for anything dragged.
- **Spring:** use this step, semi-implicit Euler, where `x` is position, `v` velocity, `target` the rest position and `dt` seconds (clamp `dt` to 0.032):
  `v += (-STIFFNESS * (x - target) - DAMPING * v) * dt; x += v * dt;`
  Stop when `|x - target| < 0.01` and `|v| < 0.01`.
- **Reduced motion:** honour `@media (prefers-reduced-motion: reduce)` and, in script, `matchMedia('(prefers-reduced-motion: reduce)').matches`. Replace movement with an instant change or a fade of 150 ms or less. Progress that carries information (a fill, a bar) stays.
- **Keyboard:** if the real control is focusable (button, toggle, slider, tabs), it works with the keyboard and shows a focus ring. Use real `<button>` elements or the right `role` and `aria-` state.
- **Light and dark** through the colour variables only. No hard-coded colours outside `:root`.
- **`.hint` line** under the stage says how to try it, in a few words ("Press and hold", "Drag down past the top").
- **First line of the file** is `<!-- ponytail: ... -->` naming what the demo simplifies compared with the real platform behaviour, or `<!-- ponytail: none -->`.
- No console output, no errors, nothing outside the stage moves.

## Who started it

`originated` puts an "Originally from <name>" badge on the card and `popularised` a "Made popular by <name>" badge, in the brand's own colour and linked to the proof. Most entries have neither: a basic that every platform or app has gets no product name, however many products use it. Using an interaction is not starting it.

- **Proof for `originated`:** an opened page that says this product, platform or company introduced or first shipped this interaction (its own announcement, a patent, a named author or publication), and a search that found nothing earlier.
- **Proof for `popularised`:** an opened page that credits them with making it widely known, calls theirs the best-known example, or shows others taking it from them.
- Not accepted: listicles, AI-written round-ups, interaction or screenshot libraries, search snippets, memory. No proof, no badge.
- **The demo behaves like the original.** Someone who knows it must recognise it: what a second and a tenth press does, whether it counts, repeats or toggles, its limit, how it ends and how it is undone. If ours differs in one of these, fix the demo or drop the badge.
- **Name the pattern, not the brand:** never a brand's name in `id`, `name` or `also_called`.
- **The demo is our own:** no brand logos, colours, fonts, copy, screenshots or real people's names. Build the behaviour, not the product's look. Brand colours appear only on the badge and come from `tools/brand-colours.json`, each with the page it was read on.

## Default numbers

Starting points, tune by eye. Entries override them and say so in `## Numbers`.

| Thing | Value |
|---|---|
| Hover and press transitions | 120 to 180 ms, ease-out |
| Enter and exit of small surfaces | 180 to 250 ms in, about 150 ms out |
| Large surfaces | 300 to 450 ms, or a spring |
| Ease-out curve | `cubic-bezier(0.2, 0, 0, 1)` |
| Overshoot curve | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Spring, snappy | stiffness 400, damping 30 |
| Spring, bouncy | stiffness 300, damping 15 |
| Press scale | 0.96 to 0.98 |
| Minimum hit area | 44 by 44 px |
| Rubber-band pull | `offset = (1 - 1 / (pull * 0.55 / size + 1)) * size` |

## Material entries and the Material Web library

An entry whose interaction is a Material component (ripple, switch, slider, tabs, text field, FAB) uses the real component from Google's Material Web library, so the demo shows the official behaviour and not an imitation.

- The library is stored in the project as `vendor/material-web.js` (see `vendor/README.md` for version and licence). Nothing is loaded from another site.
- Load it with exactly this line, and no other external file: `<script type="module" src="../../vendor/material-web.js"></script>`
- Use the `md-*` elements for the control. Write custom code only for what the library does not do, and name that in the top `ponytail:` comment.
- Map the theme so the page colours carry through: set `--md-sys-color-primary: var(--accent)`, `--md-sys-color-on-primary: var(--on-accent)`, `--md-sys-color-surface: var(--surface)`, `--md-sys-color-on-surface: var(--text)`, `--md-sys-color-on-surface-variant: var(--muted)`, `--md-sys-color-outline: var(--line)`, `--md-sys-color-surface-container-highest: var(--track)` and `--md-ref-typeface-plain` / `--md-ref-typeface-brand` to the system font stack, on `:root`.
- All other demo rules still apply. Entries that are not Material components stay one self-contained file with no library.
