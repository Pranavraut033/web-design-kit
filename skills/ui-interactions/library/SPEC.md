# Entry spec

One interaction = one folder: `entries/<id>/entry.md`. The gold example is `entries/hold-to-confirm/`. Copy its structure. Check with `python3 scripts/check_entries.py <id>...`.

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

## The demo

One HTML file per entry. It lives in the repository of the website, with its own spec, and is online at `https://webdesignkit.pranavraut.dev/entries/<id>/demo`.

## Who started it

`originated` puts an "Originally from <name>" badge on the card and `popularised` a "Made popular by <name>" badge, in the brand's own colour and linked to the proof. Most entries have neither: a basic that every platform or app has gets no product name, however many products use it. Using an interaction is not starting it.

- **Proof for `originated`:** an opened page that says this product, platform or company introduced or first shipped this interaction (its own announcement, a patent, a named author or publication), and a search that found nothing earlier.
- **Proof for `popularised`:** an opened page that credits them with making it widely known, calls theirs the best-known example, or shows others taking it from them.
- Not accepted: listicles, AI-written round-ups, interaction or screenshot libraries, search snippets, memory. No proof, no badge.
- **The demo behaves like the original.** Someone who knows it must recognise it: what a second and a tenth press does, whether it counts, repeats or toggles, its limit, how it ends and how it is undone. If ours differs in one of these, fix the demo or drop the badge.
- **Name the pattern, not the brand:** never a brand's name in `id`, `name` or `also_called`.
- **The demo is our own:** no brand logos, colours, fonts, copy, screenshots or real people's names. Build the behaviour, not the product's look. Brand colours appear only on the badge, on the website.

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
