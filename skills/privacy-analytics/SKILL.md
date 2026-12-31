---
name: privacy-analytics
description: Decide whether and how to count visits on a marketing site with as little data as possible, then set it up. Compares no analytics, host or server logs, a self-hosted counter and hosted "cookieless" services, stops for the owner's choice, adds a few events for the page's one job, and passes the new data flow to the privacy steps. Use when the user says "add analytics", "count visitors", "privacy-friendly analytics", "without Google Analytics", "set up Plausible / Umami / GoatCounter", "track button clicks". Not for consent or banner work, including Google Analytics or Tag Manager (gdpr-audit), nor for SEO work on a page (rank-and-cite) or search-ranking reports.
metadata:
  author: Pranav Raut
---

# Privacy analytics

One job: count only what the owner will act on, with the least data. "No analytics" is a good answer.
Works alone or as the counting step of `marketing-website`.

## Rules for the whole run

- **STOP** means: show what will happen (what changes, cost, what data goes where, how to undo) and
  wait for the owner's yes. One yes covers that one step.
- Always a STOP: creating an account, spending money, adding an outside service or host, sending data
  to one, deploying, changing DNS, removing anything, changing the owner's copy or legal text.
- The owner signs up, pays, accepts terms and types passwords. Never ask for them.
- **Never say a counter needs no consent banner or is exempt.** "Cookieless" does not settle it.
  It depends on the country and on what the tool does. See steps 4 and 6.
- Never invent facts: prices, retention periods, where data goes. Leave a gap
  marked `[NEEDS: what is missing]`.

## On a Cloudflare site

`rank-and-cite` prepares Cloudflare Web Analytics there by default (its `references/measure.md`). If that
counter is there or on its way, do not compare options again or add a second one. Do step 2, the consent
question in step 4, "Follow the consent choice" and the last STOP in step 5, then steps 6 and 7. A snippet the owner
pasted counts as the choice of tool. If Cloudflare turned the counter on by itself, ask whether to keep it. Run
the full comparison only if the owner wants events, another tool, or no counter.

## Workflow

### 1. Ask what the number is for
Name the page's one job (sign up, book, donate, install, send a form). Ask which decision a visit
count would change, and which countries the site targets. If no decision depends on it, recommend
no analytics and record that, still do step 2, report what is already there, then stop.

### 2. See what is already there
Search the source and, if a server or live URL exists, the network requests for existing counters,
tags and pixels. Ask where the site is hosted and check what the host already logs or injects. Some
hosts switch a beacon on by themselves. Report what you find. Do not remove or replace it on your own.

### 3. Compare
Read `references/options.md`. If it is over 6 months old, re-open its links. Whatever its age,
before showing the table re-open the price and terms links of every shortlisted option. Show a short
table for this site only, with these columns for each option:

- what data it handles, and how long a visitor can be recognised
- where it is processed
- cookies or browser storage, both the vendor's claim and what the script does
- cost and use limits
- how it is added, what you must run, and whether it can record events

Always include "no analytics" and "host or server logs". Recommend one, with a reason. In every cell
you could not confirm, write `[NEEDS: what is missing]`.

### 4. STOP: the owner chooses
Wait. Any outside service handles visitor data, and a self-hosted counter still collects it on the
owner's server. Also agree the region, the retention setting and the event list from step 5.

Ask the consent question here too: it is for `gdpr-audit` and legal review (step 6). Have the owner
choose one of these and record it before step 5:
- **Not enabled until legal review answers.** The default when there is no clear choice.
- **Gated:** the script is requested only after the visitor accepts.
- **Ungated:** the owner's decision to run it while the question is unanswered, unless legal review
  has answered it.

### 5. Add it
First get the counter, by the branch that fits:
- **Hosted:** STOP. The owner creates the account, accepts the terms and supplies the snippet.
- **Self-hosted:** follow the vendor's install page (links in `references/options.md`). STOP before
  getting a server (say its cost), before installing anything on it and before changing DNS. The
  owner sets the admin password. Agree the HTTPS address and who does updates and backups.

Then:
- **Load it late.** Use the vendor's snippet from the owner's dashboard. Check the tag has `defer`
  or `async`, so it does not block the page. The page must work fully without it.
- **Own files first.** Where the vendor documents serving the script from your own domain or files,
  do that. The data may still go to an outside host, so say which one. Proxying through the site's
  domain is the owner's choice; it does not change the consent question.
- **Few events.** At most five, tied to the one job. Usually two: `primary-click` and `form-sent`.
  Send `form-sent` only after the form reports success. No names, emails, form values or user IDs in
  event names or properties. Guard each call so a blocked script cannot break the button or form.
- **Least data settings.** Turn off what nobody will read. Keep query strings out where the tool
  allows it. No session replay, heatmaps, visitor identification or ad features.
- **Follow the consent choice** from step 4. Not enabled: keep the script out of the served page.
  Gated: the script is not requested until the visitor accepts, and withdrawing stops it. Building
  the banner is `gdpr-audit` work; until it exists, keep the script out. When the owner chose gated,
  tell the caller (or the owner) that the banner must be requested from `gdpr-audit` as an item in its
  fix plan, and that these install steps resume once the banner exists, followed by a re-scan. If
  legal review says consent is needed, ungated is not an option.
- **Logs only:** add no script. Set up the report where the logs are, shorten IP addresses if the
  tool can, and keep the report private. Changing server settings or log retention is a STOP.

**STOP** before any page load with the counter active: visits and events send test data to the
service. Ask before the first one. The yes covers the `gdpr-audit` scan in step 6, the checks in
step 7 and, inside `marketing-website`, its later page loads. Without it, do not load the page with
the counter active.

### 6. Hand the data flow to the privacy steps
Write down: service and operator, script and endpoint hosts, data sent, cookies or storage read or
written, processing region, retention, and whether a processor agreement is needed (if not
confirmed, `[NEEDS: owner to confirm the processor agreement]`). Then do the following. Inside
`marketing-website`, do not run the two skills here; hand back as described under "When called by
marketing-website".

- Run or re-run `gdpr-audit`, if installed. It owns the consent question. Its reference
  (`references/gdpr-reference.md`, law as of 2026-11-02, not legal advice) says of cookieless
  analytics: "Not automatically out of scope: fingerprint and IP are covered (2/2023 paras 43,
  54-55)" (section 8, tag P). Apply CK-1 (no non-exempt tracker before a choice), CK-3 (the same test
  for storage, pixels and script-sent requests) and CK-5 (what counts as strictly necessary).
  For a UK-only site do not apply CK-1 mechanically (reference section 11); report the exception as
  an open question for legal review.
- Country rules differ and have conditions. The reference lists a France-only audience exemption
  (section 8, Info, tag R; needs owner input) and a conditional UK statistics exception (section 11),
  noting that regulator guidance says it does not cover all analytics (tag S). Never tell the owner
  that an exception applies; that is for legal review.
- Then add it to the service list for the privacy notice through `legal-pages-de` (site run from
  Germany) if installed. Otherwise give the owner the entry. Editing live legal text is a STOP. Use
  the owner's existing privacy facts file if there is one; create no new one.
- Put the open question to legal review: "Does this set-up need consent in the target countries?"
  Without `gdpr-audit`, say no audit was run and leave the question open. Going live before it is
  answered is the owner's decision; say that it is unanswered.

### 7. Check in a browser
- The page reads and works with the counter's host blocked. The main button and form still work.
- The checks below that reach the service need the yes from the STOP at the end of step 5. Without
  it, ask now or skip them and say so.
- List requests, cookies, local storage and session storage before and after. Compare with step 6.
- Trigger each event once. Check the request and its status, then ask the owner to confirm that it
  arrived in the dashboard.
- Some scripts ignore localhost, so a local run may show nothing. Say what only a live check can show.

## When called by marketing-website

Run at its privacy step, before `gdpr-audit`: on a Cloudflare site the short path above by default, unless the
owner said no counter; elsewhere only if the owner wants to count visits. Hand back
the choice, the consent choice, whether test visits were approved, the events, the data flow entry
and the open questions. It runs `gdpr-audit` next, so do not run it twice. It runs `legal-pages-de`
only in some cases, so also hand back an open item: "Add this service to the privacy notice", with
the entry. Unless `legal-pages-de` takes it, that item goes to the owner in the final report.
Deploying belongs to `site-launch`.

## Report back

- What the owner chose and why, or that no analytics was added
- Files changed, events defined, outside hosts added
- The data flow entry and where it went
- Open questions, with consent listed first unless legal review has answered it
- What was not checked, including anything only a live site can show
