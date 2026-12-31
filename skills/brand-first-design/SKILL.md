---
name: "brand-first-design"
description: >
  Use when a new design has no settled brand, or the user asks for a palette, fonts or a brand
  direction (sites, app UI, dashboards, slides, posters): research a brand theme, palette and type instead of
  falling back on default Claude aesthetics. Also for fonts alone: "which font fits", "pair a font", "the type looks
  generic", even when the colours are settled. Not for building a whole marketing page (marketing-website)
  or for polishing or adding to a UI that already has a look (ui-builder, conversion-blocks).
metadata:
  author: Pranav Raut
---

# Brand-First Design (the "de-Claude" pass)

Left to its defaults, Claude produces designs that look alike: cream backgrounds, terracotta accents, a serif headline over sans body text, rounded cards with soft shadows. That look belongs to Claude and not to the product being designed. This skill replaces the default with a process: **understand the brand → research → pick a theme → build a palette → apply it → check it.**

**Only fonts asked for?** Do steps 0 and 1, then follow `references/type.md`. Leave the colours and layout alone.

Run this skill **before** writing any CSS, picking colors or choosing fonts. Any other design or frontend skill runs afterwards and uses the tokens produced here.

---

## Step 0: Look for an existing brand

Before inventing anything, check what the project already has:
- Logo files, brand guidelines, a style guide or Figma link the user shared
- Existing CSS variables, `tailwind.config.*`, theme files, design tokens, `globals.css`
- A live site or app store listing for the product

**If a brand exists, extract it and keep to it.** Pull out the hex values, fonts and spacing. Extend them only where gaps exist, such as missing semantic or dark-mode colors. The research below then covers only the gaps.

If there's no brand, or the user wants a new one, continue.

## Step 1: Write a brand brief (keep it short)

Fill this in from the request and what you know about the product. Ask the user only when something is truly unknowable and a wrong guess would cost a lot.

- **Product / what it does:**
- **Audience:** who uses it, and in what setting (on a phone at night, at a desk at work, in a shop)
- **Personality:** exactly 3 adjectives. Avoid empty ones like "modern", "clean" or "sleek". Prefer adjectives that rule things out, such as "rugged", "clinical", "mischievous" or "ceremonial".
- **Category conventions:** what competitors in this space usually look like
- **Stance:** follow the category conventions, or break them on purpose? Say why.
- **Last time:** which look did the previous design get? Check your memory of this user, if you have one, and any design notes in this project. Do not give a different product the same colours, typeface or layout again. With no record, say nothing about it.

## Step 2: Research (required, not optional)

Use web search or a browser. Aim for 3–6 searches, and record what you found.

1. **Competitors and category:** look up 3–5 real products in the space and note their main colors and type. This shows the conventions, so you can follow them or depart from them deliberately.
2. **A concrete anchor:** choose one tangible reference the theme can grow from. It could be a place, a material, an era, an object, a craft or a natural phenomenon tied to the product. Then research what that thing actually looks like.
   - Specialty coffee roaster → roast stages (green bean, cinnamon, city, full city, French), kraft paper, burlap
   - Climbing gym app → chalk, rope dyes, granite, safety orange
   - Fintech for freight → shipping container paints, hi-vis, manifest paper, Pantone shipping liveries
   - Meditation app for night-shift nurses → sodium streetlight amber, scrubs teal, 4 a.m. sky
3. **Color meaning:** check what the main hues mean to the target audience and culture, and whether they clash with any competitor's brand.
4. **Typography in context:** find type that fits the anchor and the personality, such as signage, packaging or period typefaces. Use fonts that are freely available (Google Fonts, Fontshare) unless the user has licensed fonts. `references/type.md` shows how to get from the lettering of the anchor to a shortlist.

When there is no web access, say so and work the same steps from general knowledge, naming the anchor explicitly.

## Step 3: Pick a theme direction

Write **2–3 candidate directions**, one line each: a name, the anchor, and the feel it gives. Then choose one and explain the choice in a single sentence tied to the brief. If the user is around and the project is large, let them choose. Otherwise choose and keep going.

Example:
> **"Full City"**: palette taken from roast stages, a deep roasted brown base with a green-bean accent, and a condensed grotesque type inspired by stamps on coffee sacks. → Chosen: it speaks to people who care about roast level, and it stays clear of the beige and pastel look most cafés use.

## Step 4: Build the palette

Build colors from the anchor. Don't start from a generic set. Work in **OKLCH** (or HSL) so lightness steps stay even.

Define these roles:

| Role | Notes |
|---|---|
| `--bg` | The page background. **Take it from the theme**: a tinted neutral that carries the brand hue at low chroma, or a dark or saturated color when the theme calls for one. Never use the default off-white or cream. |
| `--surface`, `--surface-2` | Cards and raised areas: lightness steps from `--bg`, tinted with the same hue |
| `--text`, `--text-muted` | Tinted toward the brand hue instead of pure #000 or a neutral gray |
| `--primary` (+ `--on-primary`) | The brand's signature color; it goes on the main actions |
| `--accent` | Used sparingly, as a contrast or highlight |
| `--border` | A low-contrast line taken from the neutrals |
| `--success`, `--warning`, `--danger`, `--info` | Shifted toward the palette's temperature so they look like part of it |

Rules:
- **60 / 30 / 10:** roughly 60% dominant (bg and surfaces), 30% secondary, 10% accent.
- **Contrast:** body text at least 4.5:1 and large text and UI elements at least 3:1 (WCAG AA). Actually calculate it; see the snippet below.
- **Dark mode**, when needed, is designed separately from the same anchor. Don't just invert the light palette, and don't fall back on slate-900.
- Write down **where each main color came from**, e.g. "`--primary` #6B3A1F = full city roast".

Contrast check (run it, don't eyeball):
```python
def lum(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def ratio(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
# check every text/background pair you actually use
```

## Step 5: The rest of the visual language

The theme covers more than color. Take each of these from the same anchor:
- **Type:** a display face and a text face picked to match the personality. Inter, Roboto or system-ui is only acceptable when the brief calls for neutral or utilitarian. Read `references/type.md` first: shortlist three, compare them set in the page's real words, then check letters, licence and loading.
- **Shape:** corner radius, border weight, square vs. round. A rugged brand gets hard edges; a playful one may get pills.
- **Depth:** shadows, flat color blocks, outlines or texture. Choose one approach and use it everywhere.
- **Imagery and iconography:** an icon set whose stroke weight matches the type; no emoji used as icons.
- **One signature move:** a single memorable detail that comes from the anchor, such as a stamp-style badge, a manifest-style data table or a chalk-texture divider.

### Check the plan before you build it

Imagine the same request for a neighbouring product: a tea shop instead of a coffee roaster. Write down the background, accent, typeface, first screen and section order you would give it. Whatever comes out the same was a habit, not a choice for this product. Change it, or write the reason it stays. A new plan is cheaper than a new page.

## Step 6: Apply

Write out the tokens first, as CSS custom properties, a Tailwind theme extension or whatever format the project uses. For a phone or desktop app that is the framework's theme or colour files, light and dark together: see `ui-builder`'s `references/native-apps.md`. Then build the design using **only** those tokens. Hard-coded colors in components are not allowed.

## Step 7: Check before delivering

Go through all of these:

1. **Swap test:** put a competitor's logo on it. If it still fits, the design isn't specific to this brand, so go back to Step 3.
2. **Default test:** check it against the list below. Any item from the list that's present needs a reason from the research, stated in writing.
3. **Contrast test:** every pair you used passes AA, calculated rather than guessed.
4. **Anchor test:** you can point at the anchor in at least three places (palette, type, and one shape or detail).
5. **Restraint test:** take away one decoration, the one the page would miss least. The accent stays near 10%, and there are no more than 2 typefaces. One status gets one treatment, shown once; the loudest thing on the screen is the most important thing, not a warning badge or a delete button.
6. **Stranger test:** someone who has never seen the product can read it without the theme being explained. A themed gauge, chart or label must show its value at a glance (2 of 6 looks like a third, not like full), with the plain number or word beside it. If the theme and the meaning pull apart, change the theme. Large areas left empty because nothing was designed for them count as a failure.

### Default list: never use without a stated reason

- Cream, beige, parchment or warm off-white page backgrounds (#FAF9F6, #F5F1EA, #FDFBF7 and similar)
- Terracotta, clay or burnt-orange accents (Claude's own palette)
- A serif headline over cream background for an "editorial" look
- Purple-to-blue or indigo-to-pink gradients; "AI glow" gradients
- Inter or system-ui as the only typeface (in a phone or desktop app the system's own font is a normal choice: see `references/type.md`)
- Neutral gray-50 to gray-900 or slate dark modes with no brand tint
- Rounded-2xl white cards with soft drop shadows on every element
- Glassmorphism or blur panels used as decoration
- Emoji as icons; generic sparkle or rocket icons
- One word of the headline in italics or a second color as the only typographic idea
- Hard offset shadows on cards as a shortcut to "character"
- A centered hero, then three feature cards, then a CTA band, used as the automatic page layout
- A small ALL-CAPS, wide-spaced label above every heading
- Facts strung together with middle dots ("A · B · C"), and labels built as "WORD — fragment"
- Monospace type for small labels, or an arrow after every link and button
- A near-black page with one acid-green or bright red accent
- The newspaper look: thin rules, square corners and dense columns, for a product that has nothing to do with print
- 01 / 02 / 03 on things that have no order
- Every section fading and sliding up as it enters, and every card moving on hover

The items on this list are allowed. **What's ruled out is using one without having decided to.** If research shows a cream background really suits the brand, such as an old-paper archive, use it and say why.

---

## Output format

Before or alongside the design, include a short **Design rationale** block:
```
Theme: <name> — anchor: <anchor>
Personality: <3 adjectives>
Stance: <follows / breaks category convention, why>
Palette: <role: hex — source> (one line each)
Type: <display> / <text> — why
Signature move: <one line>
Research: <sources or references consulted>
```
Keep it to about 10 lines, and save it in the project's design notes if it has any, so the next design can differ from this one. The design itself is the deliverable; the block exists so the user can see, and question, the decisions behind it.

Thanks to Anthropic's [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), which prompted the plan check, the note of the last look and several lines of the default list. The wording is ours.
