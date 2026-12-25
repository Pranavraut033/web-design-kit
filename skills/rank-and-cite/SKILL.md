---
name: rank-and-cite
description: >
  Optimize ONE marketing or landing page in the current repo for Google Search and AI answer engines
  (Google AI Overviews / AI Mode, ChatGPT Search, Perplexity, Claude) by editing the page's source in
  whatever stack it uses, then rendering it to confirm every fix landed. Covers meta/title/canonical,
  headings, Open Graph tags (not the share image: site-media), JSON-LD, answer-first copy, AI-crawler access, and by default
  Google Search Console plus, on Cloudflare sites, Cloudflare Web Analytics. Use whenever
  the user says "SEO this page", "optimize this landing page for search", "make this page show up in AI answers",
  "AEO", "GEO", "get cited by ChatGPT/Perplexity", "fix the meta tags/schema on our homepage/pricing
  page", even if they don't say SEO. Not for a whole-site audit or a URL with no source code, not for cookie/consent/GDPR work (gdpr-audit), not for
  load speed (page-speed) or more sign-ups or pricing blocks (conversion-blocks), and not for blog content
  strategy or keyword research.
metadata:
  author: Pranav Raut
---

# SEO + AEO for one page

Goal: one page in this repo becomes easy for Google to rank and for AI answer engines to quote, and
you prove it by looking at the rendered HTML, not just the source.

The core idea from Google's own AI optimization guide (2026): AEO/GEO is still SEO. AI Overviews and
AI Mode answer from the normal Search index, and ChatGPT/Perplexity lean heavily on pages that already
rank. So the work is: be eligible, be clear, answer directly, back claims with specifics. No
special AI files or markup. `references/checklist.md` has the full list and the things to leave out.
Read it before auditing.

## Workflow

### 1. Find the page and where its head is set
Work out the stack from the repo (config files, `package.json`, folder layout, the page file). Then
find every place that sets this page's `<title>`, meta tags, canonical and JSON-LD. That might be a
`metadata` export, a layout, frontmatter, a template partial, an SEO component, a CMS field, or plain
`<head>` tags. Edit in the way that stack expects, so the next developer finds it where they'd look.

If a tag is set in two places (a layout default plus a page override, or a component plus a plugin),
say which one wins in the rendered output. If you can't tell which one the user means to own, ask
before editing.

### 2. Render it and collect the baseline
Source code isn't what crawlers see. Frameworks merge layouts, inject tags, and some add JSON-LD
with JavaScript. Get the final HTML:

- Prefer a running dev or preview server opened in a browser tool. Read the DOM's `<head>`, every
  `script[type="application/ld+json"]`, the headings and the visible text. If the user has a local
  server manager, use it to start or find the server rather than
  starting a stray one.
- If no server will run, build and read the generated HTML, or as a last resort read the source and
  say the check is source-only.
- Also note what the page looks like with JavaScript off, or in the raw server response. Content that
  only appears after JS runs is a risk for crawlers.

### 3. Audit against the checklist
Go through `references/checklist.md`. Report a short findings list, most important first:

```
1. [Eligibility] Page has <meta name="robots" content="noindex"> from layout.tsx:12. That blocks
   search and AI answers completely. Fix: remove it for production.
2. [Answerability] Hero says "Reimagine your workflow" and never says what the product is.
   Fix: proposed copy below (needs your OK).
```

Each item names the evidence you saw (file:line or the rendered tag), why it matters, and the fix.
Skip checks that pass. Say in one line that they passed.

### 4. Fix
- **Technical fixes** (canonical, robots, non-text OG/Twitter tags, heading levels, JSON-LD): apply
  directly. They're low-risk and easy to review in the diff.
- **Title, meta description, Open Graph text (Twitter text too) and alt text:** apply directly only
  where they are missing and no other skill has listed them as pending or not approved. Show any change
  to existing or owner-approved text next to the current text and wait for approval.
- **Copy changes** (headline, opening line, new Q&A section, rewritten paragraphs): this is the
  brand's voice. Show the proposed text next to the current text and wait for approval before
  editing. Keep their tone. Make it clearer, not generically "SEO".
- Don't invent facts: prices, stats, customer counts, awards, ratings. If a claim would help but
  you don't have the number, leave a placeholder written `[NEEDS: what is missing]` and say so.
- Structured data must describe what's visible on the page. Don't add `AggregateRating` without real
  visible reviews, or a `Product` price that isn't shown.

### 5. Verify in the rendered output
Re-render and check each fix in the final HTML. Check that the title or tag actually changed (a layout
can override it), that there's exactly one canonical, and that every JSON-LD block parses as JSON and has
`@context` and `@type`. Point the user to Google's Rich Results Test for rich-result eligibility,
since you can't run Google's validator yourself.

### 6. Live URL (only if the user gives one)
Fetch `robots.txt` and the deployed page. Check that AI search bots aren't blocked (see the checklist's
bot section) and that the deployed head matches what you built. A CDN or WAF can block bots even
when robots.txt allows them, so if the user has Cloudflare or similar, tell them where to look.

### 7. Measure (default, no need to be asked)
Read `references/measure.md` at the start and send its request to the owner early, so the other steps
can go on meanwhile. Do both parts for the user's own site, unless they said no counter or no Search Console:

- **On Cloudflare (hosted there or proxied), with no other counter:** prepare Cloudflare Web Analytics. Draft the privacy text and
  put the consent question to the owner first. The counter stays off until they have chosen. On any other host
  add no counter; offer `privacy-analytics` in one line.
- **Any host:** set up Google Search Console and submit the sitemap. This does not wait for the counter.

Never add a second counter or remove one on your own. The owner signs in and does the dashboard
clicks. You do the rest: the code, the verification tag or file, the sitemap, the draft text and the checks.
**One** message holds the Search Console clicks, the consent choice, the privacy draft and
anything only the owner can look up. The counter's
clicks follow once the choice allows them. If the owner passes it over, list it once as open
in the report and do not ask again.

Pasting a code is the yes to put it in the source. Publishing and changing live legal text each need
their own. Never say the counter needs no consent. Site not online yet: hand the clicks over for after launch.

## Report back
End with a short summary:
- what changed (file list), split into applied and waiting for approval
- before/after for title, description and the main answer line
- anything you couldn't verify (no dev server, JS-only content, live-only checks)
- measurement: what is set up, what waits for the owner, and where to look. With Cloudflare's counter, visits
  are in its dashboard under Web Analytics. Searches are in Search Console, where the generative AI performance reports show
  AI Overview and AI Mode impressions and clicks. Say which consent choice the owner made, and
  if no counted visit has been confirmed yet

No report files unless the user asks. The diff is the deliverable.
