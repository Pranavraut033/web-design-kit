---
name: marketing-website
description: >
  Build or rebuild a product marketing website or landing page at the level of sites featured on
  awwwards.com, in one run. It conducts the bundle's other skills in a fixed order and adds what
  they lack: art direction from named reference sites, one signature moment, scroll storytelling, an
  ambition check and a final browser check. Use whenever the user asks for a marketing site, landing
  page, product page, homepage, launch page or portfolio page, says about such a page "make it look
  like an Awwwards site", "premium", "not like a template" or "wow", or wants an existing one redone or fixed ("my homepage looks off"), even if they name none of the other skills. Has a fast mode ("fast", "quick draft")
  that builds a first version and lists the passes it skipped. Not for app screens or dashboards
  (ui-builder), nor for one pass only on an existing page: copy, one section, media, motion, speed,
  accessibility, search, privacy and launch each have their own skill.
metadata:
  author: Pranav Raut
---

# Marketing website

One call, the whole job: a marketing page that looks art-directed, moves with purpose, loads
fast, can be found, and respects privacy. You are the conductor. The other skills do their own
parts; this file sets the order, the hand-offs, and the craft rules none of them carries.

**Honesty rule.** The aim is the level of work featured on awwwards.com. Never write, in the
page or in your report, that the site won an award, was featured, or is "award-winning".
A jury decides that, not you. The same goes for "accessible", "compliant", "secure", "needs
no cookie banner" and "passes Core Web Vitals": say what was checked and what was not.

## How to call the other skills

Call each with the Skill tool when its step comes and follow the part named in that step,
including every stop it asks for. Where this file and a sub-skill disagree on a safety stop
(asking before a change, waiting for approval), the stricter one wins.
All ship in the same bundle, so the names are `web-design-kit:<name>`; on another install try
the plain name or `<name>:<name>`. If one is not installed, say so in one line, do that step
from the short fallback given, and carry on. Never edit another skill's files.

**The owner's existing words.** On a rebuild, existing copy, title, description and alt text
are never replaced or removed until the owner has seen current and proposed side by side and
said yes. This holds in every step, in fast mode, and when a fallback runs instead of a skill.

**Serving the page.** Several steps need the page over http, not as a file. Start a static
server once the page exists, by the end of step 5: `python3 -m http.server 8765 --bind 127.0.0.1`
in the folder that will be published, never a folder that also holds reports or drafts. On
the owner's machine follow their own rule for local servers. Stop it when you finish, and
remove anything you registered for it. If you are not allowed a server, say which checks
that rules out.

**Searching the web.** Any sub-skill may search. Queries use general words (the category,
the kind of product). Never put the product's name, the client or an unreleased idea into a
search unless the owner has said the product is public or agreed to the query.

## Two speeds

**Full** is the default: all the steps below, each sub-skill run properly.

**Fast** is for a first version in one sitting. Use it when the owner says "fast", "quick",
"draft", "first pass", "just get something up" or passes `--fast`. Say at the start that you
are in fast mode and what it leaves out.

| Step | Fast mode |
|---|---|
| 1 Brief and references | Keep, shortened: five-line brief, **one** reference (the usual two or three do not apply), the signature moment. Do not wait for a yes; open decisions are listed, not blocked on |
| 2 Look | Keep: `brand-first-design` with one or two searches, tokens only |
| 3 Words | Write the copy yourself from the brief; no `page-copy` run |
| 4 Pictures and sound | Owner's real assets only, sized and compressed; no generation |
| 5 Build | Keep, with the ambition and stranger checks; no `design-mockups` run unless the owner asks for it |
| 6 Tidy | Skip the skill; keep one set of tokens while building |
| 7 Motion | Build the signature moment plus press and hover feedback by hand, with reduced-motion versions; no `ui-interactions` run |
| 8 Access, 9 Speed | Skip the skills. Tab through once, check focus is visible and text contrast; check no console errors and no requests to other hosts |
| 10 Found | Write a title and description yourself (listed as awaiting approval), one `h1`; no `rank-and-cite` run |
| 11 Privacy | No audit. Add no outside requests, no cookies, no analytics |
| 12 Final check | Keep: desktop and phone, use the signature moment, reduced motion, JavaScript off, console, other hosts |
| 13 Go live | Never in fast mode |

Fast mode drops depth, never safety: the honesty rule, no invented facts, `[NEEDS:` gaps,
asking before a dependency or outside service, and never removing an existing service all
still hold, and so does the existing-words rule above. The report must list every pass that was skipped, say plainly that no
accessibility, speed, search or privacy pass was run, and offer to finish: on "finish it",
run steps 3, 4 and 6 to 11 in full on the page as built, then step 12 again, and say that
the look and references stay at fast depth unless the owner asks to redo steps 1 and 2.
A fast page is a draft. Do not launch it without the full passes.

## The order

Each step ends with something written down that the next one uses. Steps marked *optional*
run only when the brief calls for them.

### 1. Brief and references (before any code)

Write five lines: the product, who it is for, the **one job of the page** (sign up, book a
call, donate, install), the three things a visitor must believe to do that job, and what the
owner already has (logo, copy, screenshots, an existing page). Ask only for what you cannot
find in the repo or the request, in one message.

Then set the direction. Read `references/award-craft.md` first.

- **Name 2 or 3 real reference sites** and what you take from each (one thing each). Use
  `reference-sites` to pick from the owner's library; without it, look at sites in a browser.
  Take ideas, never copy layout, assets or text.
- **Commit to one signature moment**: the single thing a visitor will remember and describe
  to someone else. It is the product doing its real thing, live, at a scale that owns the
  screen. An effect from a catalogue is a way to build it, never the idea itself.
  With no access to the real product or its screenshots, the moment is an **illustration**:
  label it as an illustration **on the page** and for the owner, invent no features, screens, data or results, and make sure the
  headline and title claim nothing that only the drawing shows.
- **Plan the scroll story**: which element is carried from one screen into the next (the
  product visual growing, pinning, changing state as the copy advances). A page of separate
  blocks with nothing carried through is a template.
- Decide what the page will **not** do. Restraint elsewhere is what makes the moment land.
  Restraint is not emptiness: the page still needs enough real material to feel made.

Show the owner the brief, the references and the signature moment in a short message. In the
same message name any library and any web font you expect to need (one line on why each) and
any outside service the page's job needs (payment, booking, sign-up form). If the page will
have pricing, a FAQ or a form, ask for those facts now too (prices, the real questions, where
form data goes, double opt-in), because the words in step 3 depend on them.
If the owner is present, wait for a yes. "Run without asking" covers creative choices only:
without an explicit yes, use no new library, no downloaded font and no outside service, and
list each as an open decision.

### 2. Look: `brand-first-design`

Run its steps 0 to 5 with the brief and write the tokens (colour, type, shape, depth) and the
design rationale. Do not build yet: its "apply" step is step 5 here, and its final checks run
at the end of step 5. Its "signature move" is a quiet visual detail that supports the
signature moment from step 1. It does not replace it.
**Type is half the look.** A display face that renders as a plain system font fails its
default test. Choose a real, freely licensed face, check the licence allows web use, and
store the files with the site (asking first, per step 1). Check in the browser that it loads.
With no yes for a font (owner away), do not download one: choose a system font stack with
real character on purpose (a serif, mono or condensed stack, not the default sans), check how
it renders, and list the web font as an open decision. That counts as waiting, not as passing.
Fallback: pick an anchor from the product's world, derive a palette from it, check contrast
by calculation, avoid the default cream, purple-gradient and system-font-only looks.

### 3. Words: `page-copy`

Plan the page as a story, one idea per screen: what it is → proof it works → how it works →
who trusts it → the ask. Cut parts with nothing real to say, but do not cut down to a
skeleton: each remaining screen needs real substance. Run `page-copy` for the headline and
section copy. One primary action, repeated; everything else is quieter.
No placeholder text. No invented numbers, customers, quotes, awards, features, product
screens or demo results: where a fact is missing, leave a gap marked `[NEEDS: what]` (the one
marker every skill in the bundle uses) and list it for the owner.
Fallback: write plain words that say what the product is; read them aloud once.

### 4. Pictures and sound: `site-media`

Run it with the page plan: real screenshots and product visuals first, then the hero image or
loop, share image and favicon set. Paid generation and anything from an outside service waits
for a yes. A page with no imagery at all reads as unfinished unless the type and the
signature moment clearly carry it.
Fallback: use the owner's real assets, compressed and sized; label anything simulated.

### 5. Build

*Optional, before any code:* run `design-mockups` when the owner asks for mockups, Claude Design or
Stitch, wants options to compare, or has turned down a layout you built. It draws two or three
directions from the brief, tokens and words above, **stops for the owner's choice**, and hands the
chosen one back here. Offer it; do not run it unasked. Stitch is an outside service and needs its
own yes.

Read `references/tech-guardrails.md` before choosing tools.

- Use the project's stack. With no stack, write plain HTML and CSS with a little JavaScript.
  **Never install a dependency without a yes**: propose it with one line on why and wait,
  unless step 1 already got that yes.
- **All content is in the HTML** the server sends. JavaScript may animate it, never create it.
- Fonts, scripts and media are stored with the site. Add no requests to other companies'
  servers by default. If the page's job needs one (payment, booking), prefer a plain link and
  list it for the owner. On a rebuild, **never remove an existing outside service** on your
  own: list it and let the owner and step 11 decide.
- Pricing, FAQ, forms and buy blocks: use `conversion-blocks`. It stops for the owner's
  choice of where form data goes.
- A new page gets `page-copy`'s suggested title and description in its head, listed for the
  owner as awaiting approval. An existing title or description is never replaced here.
- Build the still page first and make it good with motion off. Motion is added in step 7.
- Finish with brand-first-design's own checks from its last step.

**Ambition check (do not skip).** Take a desktop and a phone screenshot and put them next to
your reference sites. Ask: does the first screen have one dominant thing at real scale? Is
the type doing visible work? Is there a reason to scroll? If the honest answer is "clean but
forgettable", go back: bigger signature moment, stronger type contrast, a carried element,
more real material. Do this before polishing, not after.

**Stranger check (do not skip).** A page can be distinctive and still leave people guessing.
Look at the same screenshots as someone who has never heard of the product:

- **First screen, desktop and phone:** the product itself is visible, already showing a result,
  not an empty frame, a cropped edge or type alone. The sentence that says what it is and who it
  is for sits next to the headline and comes before the button. From this screen alone, answer:
  what is it, who is it for, what do I get? If you need a second screen, fix the first one.
- **Product visuals carry the details that prove the point:** the name, the amount, the date, the
  outcome. "The bill went up" is thin; which change, on which service, by how much, is the product.
  Sample data is fine when labelled; put the label under the visual, never as its first line.
- **States agree:** a voted row has its mark filled in, a finished step looks finished, totals add up.
- **No half-empty screens.** Screenshot every scroll step at both sizes. Each one shows something
  new and large enough to matter. If small text floats beside a visual that barely changes, make
  the text bigger, merge steps or shorten the scene. Quiet space around one strong thing is fine;
  space because nothing was made is not.
- **A pinned visual earns every step.** If a visual stays on screen while the text moves on, put
  the step screenshots side by side: the picture itself must look clearly different in each (a new
  state, a closer crop, another part of the product), not the same frame with one small mark
  changed. Where it does not, drop the pin and give that step its own visual, or cut the step.
- **On the phone** nothing in the product visual touches or overflows its box. Do not pin a visual
  there by default: put each step's own picture above its text. If one is pinned, it stays under a
  third of the screen, no text slides behind it or is cut by it, and no blank gap follows it.

### 6. Tidy: `ui-builder`

Run its token and component steps on the built page: tokens used everywhere, repeated parts
made into components, every state designed (hover, focus, active, disabled; loading and
error on forms), dark mode if the brand has one. On a page built in this run, skip its
"before" screenshots and its audit of old drift. It will propose Tailwind and wait for an
answer; keep that question.
Fallback: one set of spacing, radius and type sizes; no raw colours outside the tokens.

### 7. Motion: `ui-interactions`

Run it to pick each supporting effect by name and take its numbers from the collection:
quiet official or standard ones (press feedback, hover states, reveal on scroll). Open the
entry's demo, not only its text. Build the signature moment and the scroll story from step 1
with these as parts.
Fallback: ease-out for entering, 180–250 ms for small things, springs for anything dragged.

- Scrolling stays the visitor's: same direction, same distance, no hijacking, no forced snap
  through long pages. Light smoothing is the only exception, see `references/tech-guardrails.md`.
- Every effect has a reduced-motion version (a short fade or nothing).
- Never hide the price, the main action or anything a visitor must read behind a reveal.
- A preloader never holds back the main content. Skip it unless there is something heavy.
- Animate only `transform` and `opacity` where you can; stop work that is off screen.

### 8. Access: `a11y-audit`

Run the full pass now that motion exists. It fixes what is safe and shows the rest.
Fallback: tab through the page, check focus is visible, check text contrast is at least 4.5:1.

### 9. Speed: `page-speed`

Run it on the served page. Its figures are lab figures from one machine.
Fallback: the checks in `references/tech-guardrails.md`.

### 10. Found: `rank-and-cite`

Run it on the page. It applies technical fixes itself and **shows copy changes and waits for
approval**. Keep that stop. Any new wording that would **replace** an existing title,
description, share text or alt text is a copy change, whoever wrote it: show current and
proposed, do not apply. The same holds for anything `page-copy` marked "not approved" or
`a11y-audit` listed as pending. Filling in a missing title or description is fine. Alt text
that says what an image shows is the owner's to approve unless `a11y-audit` already did that.
With no public address yet, leave the canonical link, `og:url`
and share-image address as marked gaps for step 13. Its step 7 (Search Console, and Cloudflare's visit
counter on a Cloudflare host) then also waits for step 13: carry it to the report.
Fallback: one clear title and description, one h1, valid structured data matching the text.

### 11. Privacy: `gdpr-audit` (and `privacy-analytics`, `legal-pages-de`)

- *First:* on a Cloudflare host, run `privacy-analytics`' short path for the counter that `rank-and-cite`
  step 7 prepares, so the consent choice and the privacy text draft exist before the audit, even if the
  counter is switched on after launch. On another host, or for events, run it in full if the owner wants
  to count visits. It stops
  for the owner's choice, and hands back a data-flow entry: pass it to `legal-pages-de`, or
  list it as an open item for the privacy notice. If the owner chose "gated" (count only
  after consent), ask `gdpr-audit` for the banner as an item in its fix plan, then return to
  `privacy-analytics` to add the gated script, then re-scan.
- Run `gdpr-audit` on the **served** page (it cannot scan a file). It reports and **changes
  nothing until the owner says go**; it never says "compliant"; legal pages are drafts only.
  It writes its report into a `gdpr-audit-reports/` folder; keep that folder out of git.
- *Optional:* for a site run from Germany with no imprint or privacy notice, run
  `legal-pages-de` after the scan. For German sites it owns the imprint and privacy drafts
  (gdpr-audit's own drafts feed into it). Drafts only, for legal review, never linked live
  without the owner's word.
- If the owner keeps a privacy facts file (they point to it, or their agent instructions name it),
  read it first, never fill its blanks with guesses, and create no second facts file.
- If this step added a banner, a script or an embed, re-run `a11y-audit` on the new parts
  and repeat `page-speed`'s measurement before step 12.
Fallback: no third-party requests, no cookies without consent, and say that no audit was run.

### 12. Final check in a real browser

Look at the served page yourself. Screenshots, not source reading.

- Desktop and phone width (375 px), light and dark if both exist.
- **Use the signature moment**: drag it, click it, scroll through it, by pointer and by keyboard.
- Reduced motion on: the page still reads and nothing is missing.
- JavaScript off or the raw HTML: the content is all there.
- No console errors; no request to another host the owner has not agreed to.
- The swap test: put a competitor's logo on it. If it still fits, the direction was too generic.
- The memory test: can you state the signature moment in one sentence after looking away?
- The stranger check from step 5, again, on the finished page.

If a check fails, fix it and check again. After any copy change approved in step 10 or
privacy change approved in step 11, repeat this step, run gdpr-audit's own re-scan, and
re-run `a11y-audit` and `page-speed` on anything that was added.

### 13. *Optional:* go live with `site-launch`

Only when the owner asks. Accounts, deploys and DNS each wait for a yes, and its gate
decides: `[NEEDS:` gaps and "DRAFT" legal pages are resolved or taken off the page before a
public deploy. Do not offer a way around it.

## Report

Finish with a short summary: the references and signature moment, what each step produced,
what is waiting for the owner (copy approvals, privacy decisions, missing facts), what you
could not check, and how to open the page. Do not call it award-winning.
