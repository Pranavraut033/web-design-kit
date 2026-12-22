---
name: marketing-website
description: Build or rebuild a product marketing website or landing page at the level of sites featured on awwwards.com, in one run. It conducts the other design skills in a fixed order (brand-first-design for the look, ui-interactions for motion, ui-builder for polish and accessibility, rank-and-cite for search and AI answers, gdpr-audit for privacy) and adds what they lack, art direction from named reference sites, one signature moment, scroll storytelling, a performance budget and a final browser check. Use whenever the user asks for a marketing site, landing page, product page, homepage, launch page or portfolio page, says about such a page "make it look like an Awwwards site", "award-winning", "premium", "not like a template" or "wow", or wants an existing marketing page redone, even if they name none of the other skills. Not for app screens or dashboards (ui-builder), not for a single interaction (ui-interactions), not for only the SEO pass (rank-and-cite) or only the privacy pass (gdpr-audit).
---

# Marketing website

One call, the whole job: a marketing page that looks art-directed, moves with purpose, loads
fast, can be found, and respects privacy. You are the conductor. The other skills do their own
parts; this file sets the order, the hand-offs, and the craft rules none of them carries.

**Honesty rule.** The aim is the level of work featured on awwwards.com. Never write, in the
page or in your report, that the site won an award, was featured, or is "award-winning".
A jury decides that, not you.

## How to call the other skills

Call each with the Skill tool when its step comes and follow the part named in that step,
including every stop it asks for. Where this file and a sub-skill disagree on a safety stop
(asking before a change, waiting for approval), the stricter one wins.
All five ship in the same bundle as this skill, so the names are `web-design-kit:brand-first-design`,
`web-design-kit:ui-builder`, `web-design-kit:ui-interactions`, `web-design-kit:rank-and-cite`
and `web-design-kit:gdpr-audit`. On another install try the plain name or `<name>:<name>`.
If one is not installed, say so in one line, do that step from the short fallback given below,
and carry on. Never edit another skill's files.

## The order

Do the steps in this order. Each one ends with something written down that the next one uses.

### 1. Brief and references (before any code)

Write five lines: the product, who it is for, the **one job of the page** (sign up, book a
call, donate, install), the three things a visitor must believe to do that job, and what the
owner already has (logo, copy, screenshots, an existing page).
Ask only for what you cannot find in the repo or the request, in one message.

Then set the direction. Read `references/award-craft.md` first.

- **Name 2 or 3 real reference sites** and say what you take from each (one thing each: the
  type scale, the scroll pacing, the hero idea). Look at them in a browser if you have one.
  Take ideas, never copy layout, assets or text.
- **Commit to one signature moment**: the single thing a visitor will remember and describe to
  someone else. It must come from the product (the product doing its thing, live), not from a
  stock effect. Write it as one sentence. If you have no access to the real product or its
  screenshots, the moment is an **illustration**: label it as one for the owner, and do not
  invent features, screens, data or results the brief does not give.
- Decide what the page will **not** do. Restraint everywhere else is what makes the one
  moment land.

Show the owner the brief, the references and the signature moment in a short message. In the
same message name any library you expect to need (one line on why each) and any outside
service the page's job needs (payment, booking, sign-up form). If they
are present, wait for a yes. If they said to run without asking, go on and note the choice.

### 2. Look: `brand-first-design`

Run its steps 0 to 5 with the brief and write the tokens (colour, type, shape, depth) and the
design rationale. Do not build yet: its "apply" step is step 4 here, and its final checks
(swap, default, contrast, anchor, restraint) run at the end of step 4.
Its "signature move" is a quiet visual detail that supports the signature moment from step 1.
It does not replace it. Everything after this uses only those tokens.
Fallback: pick an anchor from the product's world, derive a palette from it, check contrast
by calculation, avoid the default cream, purple-gradient and Inter-only looks.

### 3. Page plan and copy

Plan the page as a story, one idea per screen: what it is → proof it works → how it works →
who trusts it → the ask. Not every page needs every part; cut what has nothing real to say.

- Write the real headline and section copy now, in plain words that say what the product is.
  No placeholder text. No invented numbers, customers, quotes, awards, features, product
  screens or demo results: where a fact is
  missing, leave a marked gap and list it for the owner.
- One primary action, repeated; everything else is quieter.
- Decide where the signature moment sits (usually the hero or the first scroll) and which
  two or three sections get a smaller supporting effect. The rest stay still.

### 4. Build

Read `references/tech-guardrails.md` before choosing tools.

- Use the project's stack. With no stack, write plain HTML and CSS with a little JavaScript;
  a library only when the signature moment needs it. **Never install a dependency without a
  yes**: propose it with one line on why and wait, unless step 1 already got that yes.
- **All content is in the HTML** the server sends. JavaScript may animate it, never create it.
- Fonts, scripts and media are stored with the site. Add no requests to other companies'
  servers by default. If the page's job needs one (payment, booking), prefer a plain link to
  it, and list it for the owner. On a rebuild, **never remove an existing outside service**
  (analytics, chat, embeds) on your own: list it and let the owner and step 8 decide.
- Build the still page first and make it good with motion off. Motion is added in step 6.
- Finish with brand-first-design's own checks from its last step.
- Type does the heavy lifting: a large fluid display size, a clear scale, tight headings,
  generous space. If the page looks like a template without its effects, fix the layout, not
  the effects.

### 5. Tidy: `ui-builder`

Run its audit, token and component steps on the built page (its steps 1 to 4): tokens used
everywhere, repeated parts made into components, every state designed (hover, focus, active,
disabled, loading and error on forms), dark mode if the brand has one. Its state, keyboard
and contrast checks (its steps 5 and 6) run after motion, inside step 9 here.
It will propose Tailwind and wait for an answer; keep that question. A plain-CSS page can
stay plain CSS if the owner says so.
Fallback: one set of spacing, radius and type sizes; no raw colours outside the tokens.

### 6. Motion: `ui-interactions`

Run it to pick each effect by name and take its numbers from the collection: award-style
entries for the signature moment, quiet official or standard ones (press feedback, reveal on
scroll, hover states) for the rest.
Fallback: ease-out for entering, 180–250 ms for small things, springs for anything dragged.

Rules that hold either way:
- Scrolling stays the visitor's: same direction, same distance, no hijacking, no forced snap
  through long pages. Light smoothing is the only exception, see `references/tech-guardrails.md`.
- Every effect has a reduced-motion version (a short fade or nothing).
- A preloader never holds back the main content. Skip it unless there is something heavy.
- Animate only `transform` and `opacity` where you can; stop work that is off screen.

### 7. Found: `rank-and-cite`

Run it on the page. It applies technical fixes itself and **shows copy changes and waits for
approval**. Keep that stop.
Fallback: one clear title and description, one h1, a canonical link, valid structured data
that matches the visible text.

### 8. Privacy: `gdpr-audit`

Run it on the local build. It reports and **changes nothing until the owner says go**; it
never says "compliant"; legal pages are drafts only. Keep all of that.
If the owner keeps a privacy facts file (on the owner's machine: `~/Documents/Workspace/GDPR.md`),
read it first and never fill its blanks with guesses.
Fallback: no third-party requests, no cookies without consent, and say that no audit was run.

### 9. Final check in a real browser

Serve the page (on the owner's machine through the `sp` panel; elsewhere any static server)
and look at it yourself. Screenshots, not source reading.

- Desktop and phone width (375 px), light and dark if both exist.
- Reduced motion on: the page still reads and nothing is missing.
- JavaScript off or the raw HTML: the content is all there.
- No console errors, no requests to other hosts.
- Keyboard only: tab through everything, focus always visible (ui-builder's checks).
- Loading and layout shift measured locally if you have a tool. Report these as **lab
  figures from one machine**. The real thresholds in `references/tech-guardrails.md` are
  measured on real visitors after launch, so never say the page "passes Core Web Vitals".
- The swap test: put a competitor's logo on it. If it still fits, the direction was too generic.
- The memory test: can you state the signature moment in one sentence after looking away?

If a check fails, fix it and check again. After any copy change approved in step 7 or privacy
change approved in step 8, repeat this step, and run gdpr-audit's own re-scan.

## Report

Finish with a short summary: the references and signature moment, what each step produced,
what is waiting for the owner (copy approvals, privacy decisions, missing facts), what you
could not check, and how to open the page. Do not call it award-winning.
