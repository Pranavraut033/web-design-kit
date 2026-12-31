---
name: conversion-blocks
description: >
  Build or improve the parts of a marketing page where the visitor acts, each with every state: pricing table,
  FAQ, waitlist or newsletter sign-up, contact form, download or buy button, and testimonials from
  real sourced quotes. Use when the user says "get more sign-ups", "add a pricing section", "make a waitlist form",
  "the contact form does nothing", "add an FAQ", "put a buy button in the hero", "show testimonials",
  or when marketing-website reaches these sections. Not for general component libraries, tokens or
  restyling an app (ui-builder), and not for writing the words themselves (page-copy).
metadata:
  author: Pranav Raut
---

# Conversion blocks

Goal: the places where a visitor buys, downloads, signs up or writes in work in every state, with
keyboard and without surprises, and say only what is true.

Read `references/rules.md` before building. It lists the sourced thresholds and the law points to
raise with the owner.

## Workflow

### 1. Read the page first
Find the stack, the existing design tokens and components, any form handler, and any price, FAQ or
quote already in the repo. Reuse what is there. With no tokens or components, say so and hand that
part to `ui-builder` or `brand-first-design` if installed. Do not invent a second look.

### 2. Collect owner facts
Ask once, in one message, only for what the chosen blocks need and the repo does not hold:

- pricing: prices, one-time or subscription (and billing period, renewal, how to cancel), currency,
  tax note, what each plan includes, where the business sells and to whom (consumers or businesses)
- FAQ: real questions people asked, and the true answers
- forms: which fields, who receives them, what happens with the data, how long it is kept
- download or buy: file or checkout link, version, platforms, size
- testimonials: the exact quote, who said it, where it can be checked, permission to publish

A missing fact becomes a visible marked gap such as `[NEEDS: price]`, and goes on the report list.
Never invent prices, quotes, counts, "most popular" badges, deadlines or scarcity. A page with a
marked gap is not ready to publish; say so.

### 3. STOP: where form data goes
Skip with no form. Otherwise show the options and wait for the owner's choice:

| Option | What it means |
|---|---|
| The project's own backend | Data stays with the owner; they run storage, mail and spam checks |
| A serverless function | Little to run; the host, and any mail or storage service, receives the data |
| A hosted form or newsletter service | Least code; an outside company stores personal data |

With a hosted service, say next to the table which checks in step 6 it cannot do.
Any outside party handles personal data and must go into the privacy notice (`gdpr-audit`,
`legal-pages-de` if installed). Opening an account, adding a key, adding an outside script or
deploying a function each needs its own yes. Secrets never go in page code or the repo.
For newsletters, also ask: double opt-in (a confirmation email before the address counts) or single?
Recommend double opt-in and say why: it shows the address owner agreed. The owner decides.

Until a destination exists, the form must not pretend to work: no fake success message. Keep it out
of the live page or mark it clearly as not connected.

### 4. Build the blocks
Build only those asked for. Content is in the server HTML. Use the page's tokens.

- **Pricing:** a real list or table with headings. Each plan shows price, currency, tax note,
  billing period and what you get, next to its button. One-time and subscription are never mixed
  without labels. A billing toggle shows both values in the HTML and works by keyboard.
- **FAQ:** `details` and `summary`, one question each. Real questions only. Structured data for the
  FAQ belongs to `rank-and-cite` if installed; do not add it here.
- **Sign-up and contact form:** as few fields as the job needs. See step 5.
- **Download or buy:** a link for going somewhere, a button for doing something. Show version,
  platform and size, or price and billing terms, beside it. Never guess the visitor's platform
  without also listing the others. A payment or checkout link is added only after a yes.
- **Testimonials:** only real quotes with a source, word for word, with any tie to the business
  (employee, paid, free product) shown. No permission or no source: leave the whole block out. No
  placeholder people, stars or logos.

### 5. Forms: every state
- A visible `label` for each field. A placeholder is not a label. Mark required or optional in text.
- Right `type`, `name` and `autocomplete` values, so browsers can fill the form.
- Validate after the visitor leaves a field and on submit, not on the first keystroke. The server
  validates everything again.
- Errors: text next to the field, tied to it with `aria-describedby` and `aria-invalid`, saying how
  to fix it. After a failed submit, move focus to the first bad field. Keep what was typed.
- States: idle, focus, filled, error, sending (button shows it and blocks double sends), success,
  server or network failure with retry. With double opt-in, success says "check your email", and
  the confirmation, expired-link and already-signed-up pages exist too.
- Announce results with `role="status"` or `role="alert"`.
- It submits as a normal HTML form with JavaScript off; scripts only improve it.
- Next to the submit button, draft a plain note of what is collected, why and by whom, with a link
  to the privacy notice. Build it only from owner facts; a missing one stays `[NEEDS: ...]`.
- Consent wording comes from the owner, or stays `[NEEDS: owner's consent wording]`. Do not write it.
  Consent boxes are unticked and separate per purpose.
- **STOP:** publish neither the note nor the consent wording before the owner's yes to both.

### 6. Spam protection
Start with a honeypot field: hidden from people, out of the tab order, `autocomplete="off"`, labelled
"leave this empty" in case it is seen. Add a time check: flag a submit sent sooner than about
3 seconds after the form was served (a rule of thumb, tune it). Set no maximum time. A server-rendered
page puts a signed timestamp in a hidden field; a static page sets it by script, and a missing value
leaves only the honeypot, so a visitor without JavaScript is never rejected for it. Both are checked by the handler, not only in the page. A flagged person gets a "please send
again" message; never drop input while showing success. Add rate limiting if the host offers it.
A CAPTCHA is a later step, only with real spam and the owner's yes, since it is usually an outside
service and a barrier for some visitors.

With a hosted form or newsletter service you may not control the handler. Use the spam and
validation features the service documents. Report every check above, and server validation, that it
cannot do. Never claim a check that does not run.

### 7. Check in a browser
Serve the page (through the owner's server manager if there is one) and try each state: empty submit,
bad email, success, failure (stop the handler or block the request), filled honeypot, instant submit.
Use test data against a local or stubbed handler. **STOP** before any submit that reaches a live
backend, mailbox, list or outside service. Tab through everything, check 375 px width, dark mode if
present, and reload with JavaScript off. Take screenshots.

## Stops
Also wait for a yes before publishing a new collection note or consent wording, before changing the
owner's existing prices, plan terms, FAQ answers, quotes or legal text, and before removing any form, link or service already on the page.

## When marketing-website calls this
Take its brief, tokens and copy as given. Build the blocks during its build step, so its motion,
search, privacy and browser checks cover them. Words come from `page-copy` if installed.

## Report back
- blocks built and files changed
- data destination chosen, or "not connected", and what the privacy notice must now mention
- marked gaps (search the changed files for `[NEEDS:` first) and owner decisions still open
  (including double opt-in)
- spam and validation checks a hosted service cannot do
- states tried in a browser, with screenshots, and what was not checked (real email delivery, live
  payment, screen readers, legal review)

Report what was observed. Never call the forms or page compliant or accessible, or say they meet a
law or standard.
