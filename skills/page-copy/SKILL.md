---
name: page-copy
description: Write the words for one marketing page from a brief - headline options, value proposition, section copy in story order, button labels, form and error microcopy, and title and description suggestions. Use when the user says "write the copy for this landing page", "give me headline options", "what should the hero say", "rewrite this page, it sounds like AI", or "button and error text for the sign-up form". Delivers a draft for approval before any existing text changes. Not for SEO tags or structured data (rank-and-cite), not for design (brand-first-design), and not for blog posts or social captions.
metadata:
  author: Pranav Raut
---

# Page copy

Goal: one marketing page where a stranger can say what the product is, why it matters to them and
what to do next, using only facts the owner can stand behind.

The output is a draft. Nothing replaces text the owner already has until they say yes.
`references/copy-rules.md` holds the self-edit checklist and a few sourced rules. Read it before
drafting.

## Workflow

### 1. Get the brief
If marketing-website already wrote its brief, use it and do not ask again. Otherwise read the repo
and the existing page first, then ask for the gaps in one message:

- the product, and what it does in one sentence
- who it is for
- the one job of the page (sign up, book a call, donate, install)
- the three things a visitor must believe to do that job
- proof the owner really has (numbers, quotes, customer names, screenshots), with where each
  comes from

If told to go on without answers, draft anyway and leave gaps.

### 2. Keep a fact list
List every claim you may use and its source: the owner's message, a file in the repo, or the
existing page. A claim on the existing page is the owner's claim, not a checked one; list any that
look doubtful.

Anything not on the list is a gap. Mark it like this, in the draft itself:
`[NEEDS: number of active teams, and the date it was counted]`

This covers promises in small print too: "free", "no credit card", "cancel any time", "takes two
minutes", "we never share your email". Never write them without a source.

### 3. Set the voice
If brand-first-design has run, take the three adjectives on the `Personality:` line of its
Design rationale block (in the chat or the project's design notes). For each, write one line on
what it means for words (sentence length, word choice, what it rules out). If there are none,
use plain, direct and specific, and say so.
Keep the owner's own terms for their product. Write in the language of the existing page.

### 4. Headline and value proposition
- Write three headline options that take different angles: what it is, the outcome for the
  reader, the problem it removes. Add one line on the trade-off of each, and name your pick.
- Write one value proposition of one or two sentences: what it is, for whom, what changes for
  them. Headline plus this line must say what the product is.
- Test: swap in a competitor's name. If the line still works, it is too vague.

### 5. Section copy, in story order
1. **What it is:** the headline, value proposition and primary button.
2. **Proof:** something a visitor can check or see: a real figure, screenshot or demo.
3. **How it works:** the few steps or parts, each with a heading that makes sense on its own.
4. **Who trusts it:** real quotes and names that the owner has permission to use. Copy quotes,
   names and the owner's product terms word for word from their source.
5. **The ask:** the last reason to act, and the same primary button.

One idea per section. Cut a section that has nothing real to say and tell the owner why. Do not
fill it. Use a FAQ only for questions the owner says people ask.

### 6. Buttons and microcopy
- One primary action with one label, used everywhere. Verb first, and it says what happens next
  ("Book a 20-minute call" only if the call is 20 minutes).
- An action keeps its name to the end: "Publish" leads to "Published", not to "Success".
- Ordinary actions get their ordinary words: "Next", "Sign in", "Remember me". A themed version
  ("Authenticate session") makes people stop and think.
- Nothing on screen pretends to be live: no invented system readouts, version numbers, user emails or
  activity. Leave the space empty, or label it as an example on the page.
- For each form: field labels, hints, the submit label, loading, success, empty and error text.
- An error names the field, says what is wrong and says how to fix it. No blame.
- Consent boxes, privacy lines and terms are legal text. Do not write or change them: mark
  `[NEEDS: owner's consent wording]` and point to gdpr-audit, if installed.
- The line by a submit button saying what is collected is not final at that gap: conversion-blocks,
  if installed, may draft it from owner-supplied facts only, shown for approval. Consent wording
  stays with the owner.

### 7. Title and description, as suggestions
Offer one page title and one meta description built from the fact list. Label them
"suggestions for rank-and-cite, not approved" until step 9. Do not edit tags, the head or
structured data.

### 8. Self-edit
Run the draft through one pass against AI-sounding writing, the first of these that works:
1. the `humanizer` skill, if installed
2. the `anti-ai-slop` skill, if installed
3. the checklist in `references/copy-rules.md`

Keep customer quotes, names and the owner's product terms out of the pass: swap each for a
placeholder first and put the original back afterwards.

Use `humanizer` only to remove AI patterns. Give it the step 3 voice lines as the voice to hold,
and reject any opinion, anecdote, aside or first-person voice it adds that the draft did not have.

**STOP** if the skill or tool would send the draft to an outside service: say what would be sent
and where, and wait for a yes. After any pass, check again that no fact was added, no gap marker
was removed and the voice held, and compare every quote, name and product term with its source,
character for character. The fact list wins over a smoother sentence.

### 9. Show the draft and wait
Show it in page order. Where text already exists, put current and proposed side by side.

**STOP.** Ask which headline, which sections to apply, and whether the suggested title and
description are approved. Mark each of the two "approved" or "not approved"; no clear yes means
not approved, and a not-approved one must not replace an existing title or description. Do not
replace existing text, or remove any, before a yes. This holds even when a calling skill was told
to run without asking. On a new page with no text, the draft may go into the build, with gap
markers visible, and is still listed as waiting for approval.

After approval, apply only the approved text, in the place the stack keeps it (markup, content
file, translation file). Before launch, search for `[NEEDS:` and list any that remain.

## Report back
- which headline was picked, and what was applied or is still waiting for approval
- every open `[NEEDS:]` gap, and claims from the old page you could not trace
- the title and description suggestions for rank-and-cite, each marked "approved" or "not
  approved" (do not apply a not-approved one over existing text)
- which self-edit pass ran
- what was not checked (for example: facts taken on the owner's word, layout with the new text,
  translations, legal review)
