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

**Stops that always hold,** in every step, in fast mode and when a fallback runs instead of a skill:

- **Yes first:** installing anything, moving an existing site to another setup, a downloaded font, adding or removing an outside
  service, anything paid, publishing, and changing or removing the owner's existing words or legal text.
  One yes covers everything the question named, and nothing else.
- **Existing words:** copy, title, description and alt text are never replaced or removed until the owner has
  seen current and proposed side by side and said yes. An exact change the owner asked for, such as new opening
  hours, already has that yes; wording you wrote does not.
- **No invented facts:** a missing one is a gap marked `[NEEDS: what]` on the page and listed for the owner.
- **Not finished without** the final check (step 12) and a report of what was not checked or skipped. A new or
  rebuilt page that goes live has also had the privacy step (11). A small change needs only the checks under "Two speeds".
- **Going live** only when asked, through `site-launch` and its gate (step 13).

This is a long job. If the conversation was summarised part way, open this file again before you go on, and the
reference named in the step you are at (in fast mode `references/fast-mode.md` too). A yes you cannot find for that exact
thing is not a yes: ask again.

## How to call the other skills

Call each with the Skill tool when its step comes and follow the part named in that step,
including every stop it asks for. Where this file and a sub-skill disagree on a safety stop
(asking before a change, waiting for approval), the stricter one wins.
All ship in the same bundle, so the names are `web-design-kit:<name>`; on another install try
the plain name or `<name>:<name>`. If one is not installed, say so in one line, do that step
from the short fallback given, and carry on. Never edit another skill's files.

**Serving the page.** Several steps need the page over http, not as a file. Start the project's own preview
server, or for plain files `python3 -m http.server 8765 --bind 127.0.0.1`, once the page exists, by the end of
step 5. Serve only the folder that will be published, never one that also holds reports or drafts. The plain server
sends no cache rules, so before you judge a fix, reload past the cache or put a version on the address
(`site.js?v=2`) and check that the new file really loaded. On the owner's machine follow their own rule for
local servers. Stop it when you finish, and remove anything you registered for it. If you are not allowed a
server, say which checks that rules out.

**Searching the web.** Any sub-skill may search. Queries use general words (the category,
the kind of product). Never put the product's name, the client or an unreleased idea into a
search unless the owner has said the product is public or agreed to the query.

## Two speeds

**Full** is the default for a new page or a rebuild: all the steps below, each sub-skill run properly.
For a small change to a live site, keep its structure, words and tools (name a real problem with the setup
in one line at the end), and change only what was asked. First read `references/engineering.md`, section 7: the live copy may be newer than the
folder, and one fact often sits in several places, so search for the old value before and after. Putting it online needs
its own yes. Then run step 12's technical checks on the changed pages: both widths, keyboard, reduced motion, JavaScript off,
console and other hosts. Its signature-moment, swap, memory and stranger checks do not apply. If the request is vague ("make it nicer"), ask which of the two they want.

**Fast** is for a first version in one sitting. Use it when the owner says "fast", "quick",
"draft", "first pass", "just get something up" or passes `--fast`. **Read `references/fast-mode.md` before
step 1**: it says what each step becomes. Say at the start that you are in fast mode and what it leaves out.
It drops depth, never safety: every stop above holds. A fast page is a draft: do not launch it without the full
passes, say plainly which were skipped, and offer to finish them.

## The order

Each step ends with something written down that the next one uses. Steps marked *optional*
run only when the brief calls for them.

### 1. Brief and references (before any code)

Write five lines: the product, who it is for, the **one job of the page** (sign up, book a
call, donate, install), the three things a visitor must believe to do that job, and what the
owner already has (logo, copy, screenshots, an existing page). Ask only for what you cannot
find in the repo or the request, in one message.

Then set the direction. Read `references/award-craft.md` first, and `references/engineering.md` sections 1, 3, 4 and 6
before you write to the owner: who you are talking to, which tools to propose, how to ask.

- **Name 2 or 3 real reference sites** and what you take from each (one thing each). Use
  `reference-sites` to pick from the owner's library; without it, look at sites in a browser.
  Take ideas, never copy layout, assets or text.
- **Commit to one signature moment**: the single thing a visitor will remember and describe to someone else. It is the
  product doing its real thing, live, at a scale that owns the screen. A catalogue effect may help build it but is
  never the idea. In full mode
  find it with `look-outside` **before** you open the reference sites; the owner picks one of its sketches. Without
  the real product or its screenshots it is an **illustration**: labelled so on the page, with
  no invented features or results, and the headline and title claim nothing that only the drawing shows.
- **Plan the scroll story**: which element is carried from one screen into the next. **Never put a pinned or
  scroll-driven scene between the visitor and what they came for.**
- `references/award-craft.md` has the full rules for both, under "The signature moment and the scroll story".
- **3D, particles, liquid, physics or film:** read `references/big-motion.md` first. It says when a page needs one, which
  kind, and how to ask. One main kind per page; the owner sees a simpler version next to it and says yes to the heavy one.
- Decide what the page will **not** do. Restraint elsewhere is what makes the moment land.
  Restraint is not emptiness: the page still needs enough real material to feel made.

Show the owner the brief, the references and the signature moment in a short message. In the
same message name the whole stack if the project has none (worded as in `references/engineering.md`, section 6), or, for an existing site,
your verdict on its setup and the question whether to move it (section 1 there), any library and any web font you expect to need (one line on why each) and
any outside service the page's job needs (payment, booking, sign-up form). If the page will
have pricing, a FAQ or a form, ask for those facts now too (prices, the real questions, where
form data goes, double opt-in), because the words in step 3 depend on them.
If the owner is present, wait for a yes. "Run without asking" covers creative choices only:
without an explicit yes, use no new framework or library, no downloaded font and no outside service, and
list each as an open decision.

### 2. Look: `brand-first-design`

Run its steps 0 to 5 with the brief and write the tokens (colour, type, shape, depth) and the
design rationale. Do not build yet: its "apply" step is step 5 here, and its final checks run
at the end of step 5. Its "signature move" is a quiet visual detail that supports the
signature moment from step 1. It does not replace it.
**Type is half the look:** follow that skill's `references/type.md`. A display face that renders as a plain system
font fails. After a yes, use a real face whose licence allows web use, stored with the site, and check that it loads. With
no yes, download none: choose a system stack with real character on purpose, not the default sans, check how it renders, and list the web font as an
open decision. That counts as waiting, not as passing.
Fallback: pick an anchor from the product's world, derive a palette from it, check contrast
by calculation, avoid the default cream, purple-gradient and system-font-only looks.

### 3. Words: `page-copy`

Plan the page as a story, one idea per screen: what it is → proof it works → how it works →
who trusts it → the ask. Cut parts with nothing real to say, but do not cut down to a
skeleton: each remaining screen needs real substance. Run `page-copy` for the headline and
section copy. One primary action, repeated; everything else is quieter.
No placeholder text, and no invented numbers, customers, quotes, awards, features, product screens or demo results:
leave the `[NEEDS: what]` gap, the one marker every skill in the bundle uses.
Fallback: write plain words that say what the product is; read them aloud once.

### 4. Pictures and sound: `site-media`

Run it with the page plan: real screenshots and product visuals first, then the hero image or
loop, share image and favicon set. Paid generation and anything from an outside service waits
for a yes. A page with no imagery at all reads as unfinished unless the type and the
signature moment clearly carry it.
Fallback: use the owner's real assets, compressed and sized; label anything simulated.

### 5. Build

*Optional, before any code:* `design-mockups`, when the owner asks for mockups, Claude Design or Stitch, wants
options to compare, or has turned down a layout. Offer it, do not run it unasked. It **stops for the owner's
choice** and hands the chosen direction back here. Stitch is an outside service and needs its own yes.

Read `references/engineering.md` and `references/tech-guardrails.md` before choosing tools or writing
a file, in fast mode too. Fit the talk to the owner (its section 1): someone who has never built a site gets your choice and one plain reason, a
developer gets one technical line and the last word. The work itself is the same.

- **An existing site: judge its setup first** (`references/engineering.md`, section 1; hand-written pages
  count as a setup). Good enough: keep it. If another would serve the owner better, recommend the move and ask in
  step 1, before anything is built. Never move without a yes.
- **No setup yet: a component framework, not hand-written HTML and CSS pages**, normally Astro with Tailwind CSS. Shared parts exist once, colours, spacing and type come from one token file, and visitors
  still receive ready HTML with little JavaScript.
- **Scripts are strict TypeScript**, on a new or existing site; run the type check before you say it is done. A project
  already in plain JavaScript stays that way unless the owner agrees to convert it.
- **Never install a dependency without a yes**, the framework included, unless step 1 already got it. If nobody
  answers, leave an existing site on its setup; build a new one with the same split (one file per part, one token
  file), and list the framework first among the open decisions. If the owner says no, that settles it.
- **All content is in the HTML** the server sends. JavaScript may animate it, never create it.
- Fonts, scripts and media are stored with the site. Add no requests to other companies'
  servers by default. If the page's job needs one (payment, booking), prefer a plain link and
  list it for the owner. On a rebuild, **never remove an existing outside service** on your
  own: list it and let the owner and step 11 decide.
- **A before-and-after** compares two real things made from the same task, starts clearly on one side, and stops moving by
  itself once someone uses it.
- Pricing, FAQ, forms and buy blocks: use `conversion-blocks`. It stops for the owner's
  choice of where form data goes.
- A new page gets `page-copy`'s suggested title and description in its head, listed for the
  owner as awaiting approval. An existing title or description is never replaced here.
- Build the still page first and make it good with motion off. Motion is added in step 7.
- **Layout:** if a 3D or drawn scene runs behind the page, read `look-outside`'s `references/stage-layout.md` before
  placing anything. The page is measured and the scene is placed around its words.
- Finish with brand-first-design's own checks from its last step.

**Then look at it (do not skip).** Read `references/page-checks.md` and do both checks before polishing:

- **Ambition check:** next to your reference sites, is there one dominant thing at real scale, type doing visible
  work, and a reason to scroll? "Clean but forgettable" means go back.
- **Stranger check:** from the first screen alone, on desktop and phone, can someone who never heard of it say what
  it is, who it is for and what they get? No half-empty screens, no pinned visual that barely changes.

### 6. Tidy: `ui-builder`

Run its token and component steps on the built page: tokens used everywhere, repeated parts
made into components, every state designed (hover, focus, active, disabled; loading and
error on forms), dark mode if the brand has one. On a page built in this run, skip its
"before" screenshots and its audit of old drift. If Tailwind was already agreed, declined or
left out for a reason in `references/engineering.md` section 4, tell it so and do not ask again. Otherwise it
proposes Tailwind and waits for an answer; keep that question.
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
- Then run `auditor`, if installed, to fix (not only report) what people press: buttons, menu, forms, dialogs. It must not
  touch the signature moment.

### 8. Access: `a11y-audit`

Run the full pass now that motion exists. It fixes what is safe and shows the rest.
Fallback: tab through the page, check focus is visible, check text contrast is at least 4.5:1.

### 9. Speed: `page-speed`

Run it on the served page. Its figures are lab figures from one machine.
Fallback: the checks in `references/tech-guardrails.md`.

### 10. Found: `rank-and-cite`

Run it on the page. It applies technical fixes itself and **shows copy changes and waits for approval**. Keep that
stop, and read `references/found-and-privacy.md` for what counts as a copy change and what waits for a public address.
Fallback: one clear title and description, one h1, valid structured data matching the text.

### 11. Privacy: `gdpr-audit` (and `privacy-analytics`, `legal-pages-de`)

**Read `references/found-and-privacy.md` first**: it has the order and the hand-overs. In short: the visit counter's
choice (`privacy-analytics`), then `gdpr-audit` on the **served** page, then `legal-pages-de` for a site run from
Germany. The audit changes nothing until the owner says go, legal pages are drafts for review, and nobody says
"compliant". A banner, script or embed added here means `a11y-audit` and `page-speed` again on the new parts.
Fallback: no third-party requests, no cookies without consent, and say that no audit was run.

### 12. Final check in a real browser

Look at the served page yourself, with the final check list in `references/page-checks.md`. Screenshots, not
source reading: desktop and phone, the signature moment used by pointer and keyboard, reduced motion, JavaScript
off, console, other hosts, and the swap, memory and stranger tests. Fix what fails and check again, also after any
change approved in step 10 or 11.

### 13. *Optional:* go live with `site-launch`

Only when the owner asks. Accounts, deploys and DNS each wait for a yes, and its gate
decides: `[NEEDS:` gaps and "DRAFT" legal pages are resolved or taken off the page before a
public deploy. Do not offer a way around it.

## Report

Finish with a short summary: the references and signature moment, what each step produced,
what is waiting for the owner (copy approvals, privacy decisions, missing facts), what you
could not check, and how to open the page. Do not call it award-winning.
