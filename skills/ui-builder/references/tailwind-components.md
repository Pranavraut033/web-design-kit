# Building reusable UI components with Tailwind CSS (v4 era) — agent reference

Researched 2026-11-26. **Current Tailwind CSS: v4.3.5** (06 Nov; the releases page omits years — year inferred from the v4.3.0 blog post dated May 8, 2026) **Verified** ([S10], [S13]). v4.3.0 shipped 2026-05-08; v4.2 had no blog post; v4.1 shipped 2025-04-03; v4.0 shipped 2025-01-22 **Verified** ([S11], [S13]).

Tag legend: **Verified** = read in the linked primary source during this session. **Assumed** = plausible / common knowledge, not confirmed here. Version tags note where a claim applies. Links like [S4] resolve in the Sources list at the bottom.

Spot-check 2026-11-26: Tailwind v4.3.5 latest, shadcn Base UI default + `-b radix`, tailwind-merge 3.7.1 for v4.0–4.3, the dark-mode `@custom-variant` line, v4 `cursor: default` and `outline-hidden`, and cva 1.0 beta were each re-fetched and confirmed independently.

## Contents
0. Version snapshot
1. Extract a component vs repeat utilities
2. `@apply`, `@layer components`, `@utility`, `@reference`
3. Design tokens with `@theme`
4. Variants: cva and tailwind-variants
5. `clsx` + `tailwind-merge` and `cn()`
6. Headless primitives and the shadcn/ui copy-in pattern
7. Dark mode, focus rings, accessibility
8. File layout for a small component library
9. Open questions / caveats
10. Sources
11. Other stacks: adding Tailwind v4 to a plain-CSS app, Svelte 5, runtime themes

---

## 0. Version snapshot (Nov 2026)

| Package | Version seen | Status |
|---|---|---|
| tailwindcss | 4.3.5 | **Verified** [S10] |
| tailwind-merge | 3.7.1, supports "Tailwind v4.0 up to v4.3". Use 2.6.0 for Tailwind v3 | **Verified** [TM1] |
| class-variance-authority (cva stable) | version number not found; ~89.1M weekly downloads, 596 B min+brotli | **Verified** (downloads/size) [C1] |
| cva 1.0 | in **beta** as package `cva` (`cva@beta`) | **Verified** [C1], [C4] |
| tailwind-variants | 4.1.0 (26 Nov; year inferred), 4.0.0 released 29 Oct | **Verified** [TV5] |
| clsx | 239 B gzip; `clsx/lite` 140 B | **Verified** [CX] |
| Headless UI (React) | v2.1 on site; Vue link goes to `/v1/vue` | **Verified** [H1] |
| Base UI | `@base-ui/react` 1.9.0 | **Verified** [B1] |
| shadcn/ui | Base UI is the default base since July 2026. Radix and React Aria are selectable | **Verified** [SH6], [SH7] |

Baseline browsers for Tailwind CSS v4.x: Safari 16.4+, Chrome 111+, Firefox 128+ **Verified** [S6]. Tailwind CSS v4.x "is not designed to be used with CSS preprocessors" (Sass/Less/Stylus) **Verified** [S6].

---

## 1. When to extract a component vs repeat utilities

Tailwind's documented order of preference, from cheapest to heaviest (**Verified** [S1], v4.x docs):

1. **Loops.** If markup is rendered in a loop, "the actual class list is only written once", so there is no duplication to solve.
2. **Multi-cursor editing.** Use this when duplication is local to one file. "You'd be surprised at how often this ends up being the best solution."
3. **Components / template partials.** Use React/Vue/Svelte components, or Blade/ERB/Twig/Nunjucks partials, when reuse crosses files. They give "a single source of truth for the styles".
4. **Custom CSS (last resort).** A class in `@layer components` built from theme variables is fine for a *single small element* when a partial "feels heavy-handed". For anything more than one element, partials are still recommended.

The v4.3 release post repeats this stance: "You're usually better off creating a real component and styling it with Tailwind CSS classes directly." **Verified** [S11].

Agent rules:
- Extract a component when the same **structure + behaviour** appears in 2+ files, or when it carries a11y wiring (labels, ARIA, focus). **Assumed** (heuristic, consistent with [S1]).
- Don't extract just to shorten a long class list. Long class lists are expected. **Assumed**.
- Never put two conflicting utilities on one element (`grid flex`). The winner is decided by **stylesheet order, not attribute order**. Choose one conditionally in code instead **Verified** [S1].
- Use one-off arbitrary values (`top-[117px]`) rather than new CSS **Verified** [S2]. For CSS variables, v4 uses parentheses: `bg-(--brand)`, not `bg-[--brand]` **Verified** [S6] (v4.0+).
- `!` important goes at the **end** in v4 (`bg-red-500!`). The leading form is deprecated but still works. Treat it as a last resort **Verified** [S1], [S6].

---

## 2. `@apply` and `@layer components` vs framework components (v4 changes)

**Why the docs discourage overusing `@apply`.** The explicit four-point argument comes from the **v3** docs ("Avoiding premature abstraction"): you have to invent names, you jump between files, global CSS makes edits risky, and the CSS bundle grows. Use `@apply` only for tiny, highly reused elements, and only when you are *not* using a component framework **Verified** [S14] (v3 docs). The v4 docs no longer carry that section. The `styling-with-utility-classes` page doesn't mention `@apply` at all, and the adding-custom-styles page says "you probably don't need these types of classes as often as you think" **Verified** [S1], [S2] (v4.x). Treat the v3 reasoning as still applicable **Assumed**.

**v4 directive set** (**Verified** [S3], v4.0+ unless noted):
- `@import "tailwindcss";` replaces `@tailwind base/components/utilities` [S6].
- `@utility name { ... }` registers a real utility. It works with variants (`hover:content-auto`) and is sorted into the utilities layer [S2]. Functional form: `@utility tab-* { tab-size: --value(--tab-size-*); }`. `--value()` accepts theme keys, bare types (`integer`), literals and `[arbitrary]`. `--modifier()` handles `/x` [S2]. `--default(...)` inside `--value`/`--modifier` arrived in **v4.3** [S11].
- `@variant dark { ... }` applies a variant inside your own CSS. Stacked (`hover:focus`) and compound (`hover, focus`) forms are supported in **v4.3** [S11], [S2].
- `@custom-variant name (selector);` or the block form with `@slot;` [S2].
- `@apply` inlines utilities into custom CSS [S3].
- `@reference "../app.css";` gives `@apply`/`@variant` access to your theme and custom utilities **without emitting CSS**. You need it in **Vue/Svelte `<style>` blocks and CSS modules**, because separately bundled stylesheets can't see theme vars, custom utilities or variants. If the project has no customization, `@reference "tailwindcss";` is enough. Subpath imports (`@reference "#app.css"`) work with the CLI, Vite and PostCSS [S3], [S6].
- `@config` / `@plugin` exist for v3 compatibility. `corePlugins`, `safelist` and `separator` are unsupported. `safelist` is replaced by `@source inline()` (**v4.1**) [S3], [S12].
- `theme()` is deprecated. Use `var(--color-red-500)`. In media queries use `theme(--breakpoint-xl)` [S3], [S6].
- Functions: `--alpha(var(--c) / 50%)` compiles to `color-mix(in oklab, ...)`, and `--spacing(4)` compiles to `calc(var(--spacing) * 4)` [S3].

**`@layer components` in v4: the docs conflict.**
- The upgrade guide says v4 uses native cascade layers and "no longer hijack[s] the `@layer` at-rule". It tells you to migrate `@layer components`/`@layer utilities` classes to `@utility` **Verified** [S6].
- Yet both the v4 "managing duplication" section and the "adding custom styles" page still show `.btn-primary`/`.card` inside `@layer components`, overridable by utilities (`card rounded-none`) **Verified** [S1], [S2].
- Practical reading: `@layer components` is still valid CSS and still loses to utilities, which is good for overridable defaults. Use `@utility` if you need the class to accept variants (`hover:btn`) or to be `@apply`-able **Assumed**. I didn't confirm in this session whether plain `@layer components` classes accept variants or `@apply`.

```css
/* app.css (v4.0+) */
@import "tailwindcss";
@utility focus-ring {               /* usable as focus-visible:focus-ring, and via @apply */
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```
```vue
<style scoped>
@reference "../../styles/app.css";   /* v4.0+: required for @apply in SFCs */
.title { @apply text-2xl font-semibold text-fg; }
</style>
```

Agent rule: in React/Vue/Svelte projects, **the component file is the abstraction**. Reach for `@apply`/`@utility` only for things markup can't express: third-party markup you can't add classes to, prose/CMS content, or tiny primitives in server templates **Assumed** (consistent with [S1], [S11], [S14]).

---

## 3. Design tokens via `@theme` / CSS variables

**`@theme` vs `:root`.** Put a token in `@theme` when it should generate utility classes. Put plain CSS variables that need no utilities in `:root`. `@theme` must be top-level, not nested under selectors or media queries. Theme vars are also emitted as real CSS variables, so `var(--color-mint-500)` works anywhere **Verified** [S4] (v4.0+).

**Namespaces → utilities** (**Verified** [S4], v4.3 docs): `--color-*` (bg/text/fill/border...), `--font-*` (family), `--text-*` (font size), `--font-weight-*`, `--tracking-*`, `--leading-*`, `--breakpoint-*` (responsive variants), `--container-*` (`@sm:` variants and `max-w-*`), `--spacing-*` / `--spacing` (spacing and sizing), `--radius-*`, `--shadow-*`, `--inset-shadow-*`, `--drop-shadow-*`, `--blur-*`, `--perspective-*`, `--aspect-*`, `--ease-*`, `--animate-*`, plus `--tab-size-*` and `--zoom-*`. The last two are new utilities added in **v4.3** [S11]. `--text-shadow-*` exists as a tailwind-merge theme key [TM4], and text-shadow utilities arrived in **v4.1** [S12].

**Extending, overriding and resetting** (**Verified** [S4]):
- Add a token: `--font-script: ...` gives you `font-script`. Override one: `--breakpoint-sm: 30rem`.
- Reset a namespace: `--color-*: initial;`, then define only your own colors.
- Reset everything: `--*: initial;`.
- `@theme static` emits all variables even if unused. By default, only used variables are emitted.
- `@keyframes` go inside `@theme` when they are tied to an `--animate-*` token.
- Share a theme across packages by `@import`ing a `theme.css`. It can be published to npm.

**`@theme inline`.** Use it when a token **references another variable**. Without `inline`, the utility emits `var(--token)`, which resolves where the token was *defined*. That can fall back unexpectedly. With `inline`, the utility emits the referenced value directly, so it resolves where it is *used* **Verified** [S4]. This is the mechanism behind runtime theming: raw values live in `:root`/`.dark`, and `@theme inline` maps them to utilities. shadcn/ui uses exactly this pattern **Verified** [SH1], [SH2].

**Semantic token pattern** (adapted from shadcn's surface/`-foreground` pairs, which are **Verified** [SH2]). Write your own; don't copy theirs wholesale:

```css
/* styles/globals.css (v4.0+) */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: oklch(1 0 0);          --fg: oklch(0.15 0 0);
  --muted: oklch(0.96 0 0);    --muted-fg: oklch(0.45 0 0);
  --accent: oklch(0.55 0.2 260); --accent-fg: oklch(0.98 0 0);
  --border: oklch(0.9 0 0);    --ring: oklch(0.55 0.2 260);
  --radius: 0.5rem;
}
.dark {
  --bg: oklch(0.15 0 0);       --fg: oklch(0.97 0 0);
  --muted: oklch(0.25 0 0);    --muted-fg: oklch(0.7 0 0);
  --border: oklch(1 0 0 / 12%);
}
@theme inline {
  --color-bg: var(--bg);         --color-fg: var(--fg);
  --color-muted: var(--muted);   --color-muted-fg: var(--muted-fg);
  --color-accent: var(--accent); --color-accent-fg: var(--accent-fg);
  --color-border: var(--border); --color-ring: var(--ring);
  --radius-md: var(--radius);
  --radius-sm: calc(var(--radius) * 0.6);
}
@layer base {
  body { @apply bg-bg text-fg; }
}
```

- To add a token (e.g. `warning`), define `--warning`/`--warning-foreground` in both `:root` and `.dark`, then map them in `@theme inline` **Verified** [SH2] (shadcn convention).
- shadcn derives its radius scale from one `--radius` via `calc()`, so changing `--radius` rescales everything **Verified** [SH2].
- oklch is the color format in the default theme. shadcn converted its colors from HSL to OKLCH (March 2025 entry) **Verified** [SH1], [SH2].
- **Themes already applied at runtime** (a theme JSON written to CSS variables by app code): skip `:root`/`.dark` blocks and `@custom-variant dark`. Map the existing variables with `@theme inline { --color-bg: var(--app-bg); }` and let the runtime switch them. Worked in the first real run (2026-11-26), so the pattern is **Verified** by the `@theme inline` mechanism [S4] plus that run.
- **Palette reset trade-off:** `--color-*: initial;` [S4] removes the default palette, so stray `bg-blue-500` stops compiling. That is the point. But `bg-black/60`, `text-white` and similar also stop compiling. Define tokens for them, e.g. `--color-scrim` for dialog backdrops. **Verified** by mechanism [S4] and the first run.
- Read tokens from JS with `getComputedStyle(document.documentElement).getPropertyValue("--shadow-xl")`. `resolveConfig` is gone in v4 **Verified** [S4], [S6].
- v4.2 added the neutral-adjacent palettes `mauve`, `olive`, `mist` and `taupe` **Verified** [S11].
- Default `border` color is `currentColor` in v4 (it was gray-200 in v3). Always give `border-*`/`divide-*` an explicit color, e.g. `border-border` **Verified** [S6].

---

## 4. Variants with cva and tailwind-variants

**cva stable** (package `class-variance-authority`; shadcn's `button.tsx` still imports it **Verified** [SH9]):
- Signature: `cva(base, { variants, compoundVariants, defaultVariants })`. `base` is a string, array or any clsx value **Verified** [C2].
- Boolean variants use `true`/`false` keys. `null` applies nothing **Verified** [C3].
- `compoundVariants` take `class` or `className`. An array value matches any listed value **Verified** [C3].
- Setting a `defaultVariants` entry to `null` removes the default **Verified** [C2].
- `cx` is an alias of `clsx` **Verified** [C2].
- `VariantProps<typeof x>` extracts prop types **Verified** (imported in shadcn's button [SH9]).
- cva does **not** merge conflicting classes, so wrap its output in `cn()` **Assumed** (cva docs fetched didn't mention tailwind-merge [C2]).

```ts
// stable API: class-variance-authority
import { cva, type VariantProps } from "class-variance-authority";
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
  "disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: { solid: "bg-accent text-accent-fg hover:bg-accent/90",
                 outline: "border border-border bg-transparent hover:bg-muted",
                 ghost: "hover:bg-muted" },
      size: { sm: "h-8 px-3", md: "h-9 px-4", lg: "h-10 px-6", icon: "size-9" },
    },
    compoundVariants: [{ variant: ["outline", "ghost"], size: "sm", class: "px-2" }],
    defaultVariants: { variant: "solid", size: "md" },
  },
);
export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
```

**cva 1.0 beta** (package `cva`) **Verified** [C4]:
- Base moves into the config: `cva({ base: "..." })`. `cva()` must become `cva({})`.
- `compose(a, b)` becomes `cva({ composes: [a, b] })`.
- `null` can no longer disable a variant. Use an explicit `unset` variant.
- Generic type args on `cva` are now an error. Mutating config after creation is unsupported.
- `defineConfig` from `cva/config` sets the class concatenator. Its `cx` option is required and accepts `cn`, tailwind-merge, `clsx/lite` or a custom function.
- `cva/tailwindcss` (for Tailwind v4) lets defaults carry a `base:` prefix so normal utilities win via the cascade.
- `_`-prefixed variants are internal and hidden from `VariantProps`.
- `getSchema` comes from `cva/tools`. Calls are claimed to be up to 10x faster than 0.7, with a 1.64 KB entry.
- `onComplete` hooks: **not** on the What's New page. Don't rely on them. Wiring `defineConfig({ cx: twMerge })` is **Assumed** syntax.
- Agent rule: use stable `class-variance-authority` unless the project already uses `cva@beta` **Assumed**.

**tailwind-variants 4.x** (`tv`) **Verified** [TV1]–[TV5]:
- Same `base / variants / compoundVariants / defaultVariants` shape, plus:
  - `slots`: named parts. Each slot is a function on the result, e.g. `const { base, title } = card()`. With slots, each variant value is an object keyed by slot name [TV3].
  - `compoundSlots`: classes on selected slots when a variant combination matches [TV3].
  - `extend`: inherit from one parent or an array of them [TV1], [TV6].
- Conflict resolution is **built in** since 4.0.0. The default entry exports `twMerge`, `twJoin` and `clsx`. The `tailwind-merge` and `tailwindcss` peer dependencies were **removed** [TV5], [TV2].
- `tailwind-variants/lite` ships without the merge table. You can inject a `twMerge` function [TV2], [TV4].
- `twMergeConfig` is only available via `createTV` from `tailwind-variants/config` [TV5], [TV4].
- `{ twMerge: false }` turns merging off per recipe at runtime but doesn't shrink the bundle [TV4].
- Responsive variants were **removed**, because Tailwind v4 dropped `content.transform`. Write `sm:`/`md:` classes yourself [TV6].
- 4.1.0 added a zero-runtime `defineVariants` [TV5].
- Whether slot functions accept a per-call `class` override was not confirmed here **Assumed** (yes).

```ts
// tailwind-variants 4.x
import { tv, type VariantProps } from "tailwind-variants";
export const card = tv({
  slots: { root: "rounded-lg border border-border bg-bg", header: "p-4 font-semibold", body: "p-4 text-muted-fg" },
  variants: { elevated: { true: { root: "shadow-md" } }, dense: { true: { header: "p-2", body: "p-2" } } },
  defaultVariants: { elevated: false, dense: false },
});
export type CardVariants = VariantProps<typeof card>;
// const s = card({ dense: true }); <div className={s.root({ className })}>
```

**Tradeoffs** (synthesis):

| | cva stable | tailwind-variants 4.x |
|---|---|---|
| Size | ~0.6 KB; merge via your own `cn` [C1] | includes a merge engine unless you use `/lite` [TV2] |
| Multi-part components | one `cva` per part | `slots` + `compoundSlots` |
| Merging | none built-in (you add `cn`) **Assumed** | built-in, configurable via `createTV` |
| Ecosystem | used by shadcn/ui [SH9] | used by HeroUI **Assumed** |

Rule: single-element components use cva, while multi-slot components (card, dialog, input-with-addons) are good candidates for tv **Assumed**. Pick **one** library per codebase **Assumed**.

---

## 5. clsx + tailwind-merge: the `cn()` helper

**Why merge is needed.** In `<Input className="p-3">` with internal `px-2 py-1`, "the order of the classes in the `className` string doesn't matter at all". The cascade, i.e. stylesheet order, decides, so `p-3` loses. `twMerge` removes the earlier conflicting classes **Verified** [TM2]. Tailwind confirms the cascade-order rule [S1].

**clsx** builds conditional strings from strings, objects and arrays, and drops falsy values. `clsx/lite` accepts strings only **Verified** [CX].

**Classic helper** (shadcn projects historically started with "the same five lines in `lib/utils.ts`" importing clsx and twMerge **Verified** [SH5]; the exact body below is **Assumed**/well known):

```ts
// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
```

**New in 2026:** shadcn moved this into a `cn` package, described as "a drop-in replacement for `twMerge(clsx(...))`" with the same call-site API. `lib/utils.ts` becomes `export { cn } from "cn"`. `shadcn migrate cn` rewrites imports **Verified** [SH5], [SH4], [SH9] (Sept 2026). Internals unknown, because npm returned 403. Whether it wraps tailwind-merge, and how to extend it for custom tokens, is **unclear**.

**Cost** (**Verified** [TM3]):
- About 7 kB min+gzip, of which ~5 kB is config. Results are cached. I couldn't confirm the cache type.
- Use `twJoin` (clsx-like speed, no conflict resolution) for a component's *own* classes. Use `twMerge` only where the external `className` comes in.
- The docs call merging "an escape hatch rather than the primary tool to handle style variants". Prefer variant props.
- Call `extendTailwindMerge` **once** at module top level, because it builds a large structure [TM4].

**Custom tokens need config** (**Verified** [TM4], tailwind-merge 3.x):
- Custom `--color-*` tokens need **no** config, because the color validator is permissive.
- Other namespaces you extend must be added to `theme`. Theme keys: `color, font, text, font-weight, tracking, leading, breakpoint, container, spacing, radius, shadow, inset-shadow, text-shadow, drop-shadow, blur, perspective, aspect, ease, animate`.
- Classic trap: a custom `--text-huge` size. Without config, `text-huge` may be treated as a color, so `text-lg text-huge` won't dedupe. This explanation is **Assumed** (inference), but the documented fix works: `twMerge('text-lg text-huge')` gives `'text-huge'`.
- Also configure `prefix` if you use Tailwind's `tw:` prefix.

```ts
import { extendTailwindMerge } from "tailwind-merge";
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["huge", "display"], radius: ["card"], shadow: ["focus"] } },
});
```

Planned plugins (`@tailwind-merge/vite`/`next` for auto theme config, plus a configurator) are **unreleased** (dev tag only) **Verified** [TM1].

---

## 6. Headless primitives and the shadcn/ui copy-in pattern

Rule: never hand-roll dialogs, menus, comboboxes, popovers, tabs or listboxes. Use a headless library and style it via its `data-*` state attributes **Assumed** (best practice).

| Library | Frameworks | What it handles (confirmed) | Styling hook |
|---|---|---|---|
| **Radix Primitives** | React (implied by `@radix-ui/react-*` / TSX examples) [R1] | ARIA/roles, focus management, keyboard nav, WAI-ARIA patterns [R1]. Dialog: focus trapped in the modal, Esc closes and returns focus to the Trigger, `Dialog.Portal` into `body` [R2] | `data-state="open|closed"` on Trigger/Overlay/Content [R2]; `asChild` [R1]; unified tree-shakeable `radix-ui` package [R1] |
| **Headless UI** v2.1 | React (Vue docs at v1) [H1] | Menu: full keyboard model (arrows, Home/End, typeahead, Esc), disabled items skipped [H2] | `data-open/focus/hover/active/disabled`, `transition` gives `data-closed/enter/leave`; `anchor` + `--anchor-gap`; `anchor` auto-enables `portal` [H2] |
| **Ark UI** | React, Solid, Vue, Svelte, same API [A1] | 45+ components, state machines, WAI-ARIA, keyboard, screen reader support [A1] | `data-scope` + `data-part` + `data-state`; Tailwind `data-[state=open]:` [A2]; Zag.js `--layer-index` for z-stacking [A2] |
| **React Aria Components** | React **Assumed** (Adobe; not confirmed here) | (behaviour not re-verified here) | `data-selected`, `data-pressed`, `data-focus-visible` etc.; `className` render functions; `@plugin "tailwindcss-react-aria-components"` (Tailwind v3 needs plugin 1.x) turns these into `selected:`/`pressed:`; optional `rac-` prefix; `w-(--trigger-width)` [RA] |
| **Base UI** | React (`@base-ui/react` 1.9.0) [B1] | unstyled, tree-shakeable [B1] | `render` prop replaces `asChild` (per shadcn migration notes [SH6]) |

Not confirmed in this session, so treat as **Assumed**: Radix scroll lock and whether Dialog `Title` is mandatory (docs say `Description` is optional via `aria-describedby={undefined}` [R2]); Headless UI focus trapping; the Base UI maintainer (repo is `mui/base-ui` [B1]).

Tailwind pairing (**Verified** [S7], v4.x):
- `data-active:`, `data-[state=open]:`, `aria-expanded:`, `aria-[sort=ascending]:`, `group-data-[...]`/`peer-aria-*`.
- `@custom-variant data-checked (&[data-ui~="checked"]);` lets you alias long attribute selectors.

**shadcn/ui copy-in pattern:**
- The CLI **copies component source into your repo**. You own and edit it. As shadcn puts it about its migration tooling, "because you own the code", a skill carries your customizations over instead of overwriting them **Verified** [SH6].
- Tradeoff: no `npm update`. Upstream fixes arrive only if you re-add or diff manually, or run the agent skill **Assumed** (implied by [SH6]).
- `components.json`: `style`, `rsc` (adds `use client`), `tsx`, `tailwind.config` (**blank for v4**), `tailwind.css`, `baseColor`, `cssVariables`, `prefix`, `aliases` (components/utils/ui/lib/hooks, via tsconfig paths or `package.json#imports`), `registries` (namespaced, `{name}` URL templates, `${VAR}` expansion) **Verified** [SH3].
- `style`, `baseColor` and `cssVariables` are **fixed after init**. Changing `cssVariables` means reinstalling components [SH3], [SH2].
- v4 changes **Verified** [SH1]:
  - `@theme inline` tokens and OKLCH colors.
  - Every primitive gets a `data-slot` attribute. Button also sets `data-variant`/`data-size` [SH9].
  - `forwardRef` dropped for `React.ComponentProps<...>` (React 19).
  - `tailwindcss-animate` replaced by `@import "tw-animate-css"`.
  - `default` style deprecated.
  - `toast` replaced by `sonner`. A July 2026 "Toast" entry exists but wasn't read [SH5].
- 2026 changes, each from a **single fetch**, possibly fast-moving:
  - Base UI is the default base since July 2026. `shadcn init -b radix` keeps Radix, which is "fully supported" [SH6].
  - React Aria base via `--base aria` [SH7].
  - Eight styles: Vega, Nova, Maia, Lyra, Mira, Luma, Rhea, Sera [SH7]. The manual-install example uses `"style": "base-nova"` [SH4].
  - `--pointer` writes `button:not(:disabled), [role=button]:not(:disabled) { cursor: pointer }`. This matters because v4 buttons default to `cursor: default` [SH8], [S6].
- The shadcn docs are internally stale. The tailwind-v4 page says new projects use `new-york`, while the manual-install page shows `base-nova` [SH1], [SH4]. Trust the CLI output.

---

## 7. Dark mode, focus-visible, accessibility

**Dark mode** (**Verified** [S5], v4.0+):
- By default, `dark:` follows `prefers-color-scheme`, with no config.
- Class strategy: `@custom-variant dark (&:where(.dark, .dark *));`
- Data-attribute strategy: `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`
- Three-way (light/dark/system) toggling uses `localStorage` + `matchMedia`. Run the script inline in `<head>` to avoid FOUC, or render the class on the server.
- **Selector discrepancy:** shadcn's CSS uses `@custom-variant dark (&:is(.dark *));` [SH4].
  - That form matches only *descendants* of `.dark`, not the `.dark` element itself.
  - `:is()` carries specificity, whereas Tailwind's `:where()` form has zero added specificity and also matches the element itself.
  - Prefer Tailwind's form unless matching an existing shadcn install **Assumed** (CSS semantics reasoning).
- Best practice with semantic tokens: swap variables under `.dark` (section 3) rather than sprinkling `dark:` on every component **Assumed**.

**Focus rings:**
- `:focus-visible` matches when the UA heuristically decides focus should be evident. That means keyboard focus, and always for text inputs, but generally not mouse clicks on buttons. Baseline widely available since March 2022 **Verified** [M1].
- "Removing focus styles makes keyboard navigation inaccessible." Indicators should meet 3:1 non-text contrast (WCAG 1.4.11) **Verified** [M1].
- WCAG 2.4.7 Focus Visible is Level AA, and the indicator must not time out. 2.4.13 Focus Appearance is AAA **Verified** [W1].
- v4 defaults changed **Verified** [S6]:
  - `ring` is now **1px** and `currentColor`. Use `ring-3` plus an explicit color for the v3 look.
  - `outline-none` was renamed **`outline-hidden`**. The new `outline-none` really sets `outline-style: none`.
  - `outline` = 1px.
  - `transition`/`transition-colors` now include `outline-color`.
- `outline-hidden` keeps a transparent outline that **reappears in forced-colors mode**. Always pair it with your own focus style **Verified** [S8]. Never combine it with a `focus-visible:outline-*` style: it sets `--tw-outline-style: none`, so no focus ring shows (measured in 4.3.5). With a `ring-*` style write `focus-visible:outline-hidden`; without the prefix every control looks focused in forced-colors mode.
- Recipe: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring` (v4.0+). Outline-based rings survive forced-colors better than box-shadow rings **Assumed**. shadcn uses `focus-visible:ring-[3px] focus-visible:ring-ring/50` plus `focus-visible:border-ring` [SH9].

**Other a11y utilities** (**Verified** [S7], [S9], [S12]):
- `sr-only` / `sm:not-sr-only` for icon-button labels. `not-sr-only` does not restore `border-width` [S9].
- `motion-safe:` / `motion-reduce:` [S7]. Gate transforms and animations behind `motion-safe:`.
- `forced-colors:` / `not-forced-colors:` [S7]. `inverted-colors:` (v4.1) [S12].
- `aria-*` boolean variants (`aria-expanded`, `aria-checked`, `aria-disabled`, ...) and `aria-[x=y]` [S7]. Style from the ARIA state you already set, so visuals and semantics can't drift. shadcn: `aria-invalid:border-destructive` [SH9].
- `user-valid:` / `user-invalid:` (v4.1) show errors only after interaction [S12], [S7].
- `inert:` [S7], `open:` (details/dialog/`:popover-open`) [S7], `noscript:` (v4.1) [S12].
- `pointer-coarse:` (v4.1) for larger touch targets [S12].
- v4 `hover:` only applies on hover-capable devices. Restore the old behaviour with `@custom-variant hover (&:hover);` **Verified** [S6].
- Variant stacking now reads **left to right** (`*:first:pt-0`, not `first:*:pt-0`) **Verified** [S6].
- Prefer logical utilities (`ps-*`, `pe-*`, and v4.2's `inset-s-*`/`inset-e-*`) for RTL. `start-*`/`end-*` are deprecated in favour of the inset forms **Verified** [S11].

---

## 8. File layout for a small component library

shadcn's alias keys (`components`, `ui`, `utils`, `lib`, `hooks`) and default `src/styles/globals.css` path are **Verified** [SH3], [SH4]. The rest of this layout is **Assumed** convention:

```
src/
  styles/globals.css        # @import "tailwindcss"; @custom-variant dark; :root/.dark tokens; @theme inline; @layer base
  lib/utils.ts              # cn() (twMerge(clsx())) or `export { cn } from "cn"`; extendTailwindMerge config lives here
  components/ui/
    button.tsx              # one component per file; exports Button + buttonVariants (+ ButtonProps)
    card.tsx                # compound parts in one file: Card, CardHeader, CardBody (data-slot per part)
    dialog.tsx              # wraps the headless primitive, adds styling + data-slot
    index.ts                # optional barrel (skip if tree-shaking/RSC boundaries are a concern)
  hooks/
components.json             # if using the shadcn CLI
```

Component conventions (**Assumed** unless tagged):
- Accept `className` and merge it **last**: `cn(buttonVariants({ variant, size }), className)`. Spread `...props` and set `data-slot="button"`. This mirrors shadcn's button **Verified** [SH9].
- Export the variants function (`buttonVariants`) so links and other elements can borrow the look. Its use with `asChild`/`render` (`Slot.Root` from `radix-ui`) is **Verified** [SH9]. The export name itself is **Assumed** (fetched summary didn't show the export line).
- React 19: type props as `React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>`, with no `forwardRef` **Verified** [SH1].
- Monorepo or package: the consuming app must scan your package's classes, e.g. `@source "../node_modules/@acme/ui";` in its CSS **Verified** [S3]. Ship `theme.css` for consumers to `@import` [S4].
- Configure editor IntelliSense for `cn`/`cva`/`tv` calls (`tailwindCSS.experimental.classRegex` per clsx README [CX]; cva beta renames this to `classFunctions` [C4]).
- If a design system needs strict control, consider *not* exposing `className` at all. tailwind-merge's own docs list "full control over component styling" as a reason not to use it **Verified** [TM3].

```tsx
// components/ui/button.tsx (React 19, Tailwind CSS v4.x, cva stable)
import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button-variants"; // or define inline as in section 4
export function Button({ className, variant, size, ...props }:
  React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
```

---

## 9. Open questions / caveats

- **`@layer components` in v4:** does a class defined there work with variants (`hover:card`) or `@apply`? The docs show it but the upgrade guide steers to `@utility`. Unconfirmed, so default to `@utility` when either is needed.
- **The `cn` package:** its contents and its extension story for custom `--text-*`/`--radius-*` tokens are unknown (npm 403). If you rely on custom non-color tokens, keep a local `extendTailwindMerge`-based `cn` until verified.
- **cva stable version** wasn't found. cva 1.0's `onComplete`/hook API is unconfirmed, and `defineConfig({ cx })` is the documented hook point.
- **Stale or post-cutoff claims:** everything about shadcn 2026 (Base UI default, eight styles, `cn`, React Aria base) and tailwind-variants 4.x rests on single fetches made 2026-11-26. They are fast-moving.
- **Release years:** the release pages for tailwindcss and tailwind-variants omit years. Years are inferred from blog dates and recency.
- **Business context:** a Tailwind blog post is titled "Tailwind Labs is joining Shopify" (Sept 9, 2026) [S13]. Only the headline was seen, so no implications are drawn.
- **Upgrade guide typo:** it shows `var(--text-red-500)` in its `@reference` alternative. That is likely meant to be `--color-red-500` [S6].

---

## 10. Sources (all accessed 2026-11-26)

[S1]: https://tailwindcss.com/docs/styling-with-utility-classes
[S2]: https://tailwindcss.com/docs/adding-custom-styles
[S3]: https://tailwindcss.com/docs/functions-and-directives
[S4]: https://tailwindcss.com/docs/theme
[S5]: https://tailwindcss.com/docs/dark-mode
[S6]: https://tailwindcss.com/docs/upgrade-guide
[S7]: https://tailwindcss.com/docs/hover-focus-and-other-states
[S8]: https://tailwindcss.com/docs/outline-style
[S9]: https://tailwindcss.com/docs/display
[S10]: https://github.com/tailwindlabs/tailwindcss/releases
[S11]: https://tailwindcss.com/blog/tailwindcss-v4-3
[S12]: https://tailwindcss.com/blog/tailwindcss-v4-1
[S13]: https://tailwindcss.com/blog
[S14]: https://v3.tailwindcss.com/docs/reusing-styles
[C1]: https://cva.style/docs
[C2]: https://cva.style/docs/api-reference
[C3]: https://cva.style/docs/getting-started/variants
[C4]: https://cva.style/beta/getting-started/whats-new
[TV1]: https://www.tailwind-variants.org/docs/introduction
[TV2]: https://www.tailwind-variants.org/docs/getting-started
[TV3]: https://www.tailwind-variants.org/docs/slots
[TV4]: https://www.tailwind-variants.org/docs/config
[TV5]: https://github.com/heroui-inc/tailwind-variants/releases
[TV6]: https://github.com/heroui-inc/tailwind-variants
[TM1]: https://github.com/dcastil/tailwind-merge
[TM2]: https://github.com/dcastil/tailwind-merge/blob/tailwind-merge@3.7.1/packages/tailwind-merge/docs/what-is-it-for.md
[TM3]: https://github.com/dcastil/tailwind-merge/blob/tailwind-merge@3.7.1/packages/tailwind-merge/docs/when-and-how-to-use-it.md
[TM4]: https://github.com/dcastil/tailwind-merge/blob/tailwind-merge@3.7.1/packages/tailwind-merge/docs/configuration.md
[CX]: https://github.com/lukeed/clsx
[R1]: https://www.radix-ui.com/primitives/docs/overview/introduction
[R2]: https://www.radix-ui.com/primitives/docs/components/dialog
[H1]: https://headlessui.com/
[H2]: https://headlessui.com/react/menu
[A1]: https://ark-ui.com/
[A2]: https://ark-ui.com/docs/guides/styling
[RA]: https://react-aria.adobe.com/styling
[B1]: https://base-ui.com/react/overview/quick-start
[SH1]: https://ui.shadcn.com/docs/tailwind-v4
[SH2]: https://ui.shadcn.com/docs/theming
[SH3]: https://ui.shadcn.com/docs/components-json
[SH4]: https://ui.shadcn.com/docs/installation/manual
[SH5]: https://ui.shadcn.com/docs/changelog
[SH6]: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default
[SH7]: https://ui.shadcn.com/docs/changelog/2026-07-react-aria
[SH8]: https://ui.shadcn.com/docs/changelog/2026-04-pointer-cursor
[SH9]: https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/registry/new-york-v4/ui/button.tsx
[M1]: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
[W1]: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

- S1 Tailwind: Styling with utility classes (Managing duplication, style conflicts, important) — https://tailwindcss.com/docs/styling-with-utility-classes
- S2 Tailwind: Adding custom styles (@layer, @utility, @variant, @custom-variant) — https://tailwindcss.com/docs/adding-custom-styles
- S3 Tailwind: Functions and directives (@reference, @source, --alpha, --spacing) — https://tailwindcss.com/docs/functions-and-directives
- S4 Tailwind: Theme variables (@theme, namespaces, inline, static, reset) — https://tailwindcss.com/docs/theme
- S5 Tailwind: Dark mode — https://tailwindcss.com/docs/dark-mode
- S6 Tailwind: Upgrade guide v3 to v4 — https://tailwindcss.com/docs/upgrade-guide
- S7 Tailwind: Hover, focus and other states — https://tailwindcss.com/docs/hover-focus-and-other-states
- S8 Tailwind: outline-style — https://tailwindcss.com/docs/outline-style
- S9 Tailwind: display (sr-only) — https://tailwindcss.com/docs/display
- S10 tailwindcss GitHub releases — https://github.com/tailwindlabs/tailwindcss/releases
- S11 Tailwind CSS v4.3 blog (includes v4.2 notes) — https://tailwindcss.com/blog/tailwindcss-v4-3
- S12 Tailwind CSS v4.1 blog — https://tailwindcss.com/blog/tailwindcss-v4-1
- S13 Tailwind blog index — https://tailwindcss.com/blog
- S14 Tailwind v3 docs: Reusing styles — https://v3.tailwindcss.com/docs/reusing-styles
- C1–C4 cva docs, API reference, variants, 1.0 beta What's New — https://cva.style/docs , https://cva.style/docs/api-reference , https://cva.style/docs/getting-started/variants , https://cva.style/beta/getting-started/whats-new
- TV1–TV6 tailwind-variants docs and GitHub — https://www.tailwind-variants.org/docs/introduction , /docs/getting-started , /docs/slots , /docs/config , https://github.com/heroui-inc/tailwind-variants/releases
- TM1–TM4 tailwind-merge README and docs (v3.7.1) — https://github.com/dcastil/tailwind-merge
- CX clsx README — https://github.com/lukeed/clsx
- R1–R2 Radix intro and Dialog; H1–H2 Headless UI; A1–A2 Ark UI; RA React Aria styling; B1 Base UI quick start
- SH1–SH9 shadcn/ui docs: tailwind-v4, theming, components.json, manual install, changelog (+ entries), button.tsx source
- M1 MDN :focus-visible; W1 WCAG 2.2 Understanding 2.4.7

---

## 11. Other stacks

**Adding Tailwind v4 to a plain-CSS app.** **Assumed** (from the v4 installation docs at https://tailwindcss.com/docs/installation, not re-fetched; the Vite + SvelteKit route was confirmed in a real run on 2026-11-26).
- **Vite**, including SvelteKit, Vue, Solid and React:
  - Run `npm i -D tailwindcss @tailwindcss/vite`.
  - Add `tailwindcss()` from `@tailwindcss/vite` to `plugins` in `vite.config`. For SvelteKit, put it **before** `sveltekit()`.
  - Put `@import "tailwindcss";` at the top of the global CSS file.
- **PostCSS** (Next.js, webpack and others):
  - Run `npm i -D tailwindcss @tailwindcss/postcss postcss`.
  - Add `"@tailwindcss/postcss": {}` to the `plugins` in `postcss.config.mjs`.
  - Use the same `@import`.
- **No bundler:**
  - Run `npm i -D tailwindcss @tailwindcss/cli`.
  - Build with `npx @tailwindcss/cli -i src/input.css -o dist/output.css --watch`.
- Content is auto-detected in v4, so there is no `content` array. Add `@source "../path";` for files outside the project root, such as a shared UI package [S3].
- Migrate existing CSS gradually. Keep the old stylesheet, then move it screen by screen to tokens and components. Delete old rules once nothing uses them.

**Svelte 5 differences from the React examples.** These are **Verified** in a real SvelteKit + Svelte 5 run (2026-11-26) unless marked otherwise.
- **Snippets replace children.** Accept `children: Snippet` in `$props()` and render it with `{@render children?.()}`. There is no `children` prop in the React sense.
- **The class prop is `class`, typed `ClassValue`.** `HTMLButtonAttributes['class']` is `ClassValue` (string, array or object), so a string-only `cn(...inputs: string[])` fails the type check. Type `cn` over `ClassValue` (clsx's type), or pass the value through `clsx` first. Destructure it as `let { class: className, ...rest } = $props();`.
- **No forwardRef.** Expose the element with `bind:this` inside the component, plus a bindable `ref` prop: `let { ref = $bindable(null), ...rest } = $props();` and `<button bind:this={ref} {...rest}>`.
- **Shared state across instances**, such as a toast queue, goes in `<script module>` or a `.svelte.ts` module with `$state`. It doesn't belong in the instance `<script>`.
- **Variants:** cva and tailwind-variants are framework-agnostic and work unchanged. **Assumed**
- **Headless libraries:** Bits UI (Svelte) and Melt UI play the role of Radix and Base UI. Ark UI also has Svelte support [A1]. Bits UI and Melt UI are **Assumed**, not fetched.
