# Page checklist: SEO + AEO

Outcome-based and framework-free: each item says what the rendered page should have, not how a
particular stack produces it. Sources and dates are at the bottom. Research as of December 2026.

## 1. Eligibility (fail here and nothing else matters)
- Page is indexable: no `noindex` in the robots meta tag or `X-Robots-Tag` header (check what the layout and middleware add).
- No `nosnippet` and no `max-snippet:0`. Besides hiding snippets, these keep the page out of
  Google AI Overviews and AI Mode. `data-nosnippet` on an element hides only that element. Use
  it deliberately, not on the main answer.
- Exactly one `<link rel="canonical">`, an absolute URL pointing at this page's preferred URL.
- The main content and headings are in the server HTML, or render without user interaction.
  Content that appears only after JS runs or clicks is a crawl risk.
- Not disallowed in robots.txt (check only when a live URL is given).
- `<html lang>` set. Viewport meta present.

## 2. On-page SEO
- `<title>`: unique, about 50–60 characters, main topic first, brand last ("Invoice software for freelancers | Acme").
- Meta description: about 140–160 characters, says what the page offers and who for. It's not a ranking
  factor, but it's often the snippet text.
- One `<h1>` that matches the page's intent. H2/H3 in a logical order. No skipped levels for styling.
- Descriptive `alt` on meaningful images. `alt=""` on decorative ones.
- Open Graph: `og:title`, `og:description`, `og:image` (absolute URL, about 1200×630), `og:url`, `og:type`.
  Twitter card: `twitter:card` (Twitter uses the `og:` tags when its own are missing).
- Internal links use descriptive anchor text, not "click here".
- Clean, readable URL. Don't change an existing URL without a redirect.

## 3. Answerability (where AEO goes beyond SEO)
AI answer engines pull passages that answer a question cleanly. Google says no special "AI writing"
is needed. These are just clarity habits that also help people.
- The top of the page says plainly **what it is, who it's for, and the main outcome**, in text,
  not only in an image or animation.
- Where the page answers a likely question ("How much does X cost?", "Does X work with Y?"), use a
  heading phrased like that question, with a direct answer in the first 1–2 sentences
  (about 40–60 words) and details after.
- Specific, checkable facts beat adjectives: numbers, limits, supported integrations, dates.
- Original data or a first-hand point of view (own benchmarks, customer results with consent,
  "how we do it"). Google calls this "non-commodity" content.
- Comparisons and specs go in real HTML tables or lists, not images.
- Pricing, if public, is in plain text on the page.
- If facts go stale (pricing, features), show a visible "Updated <date>" and keep it accurate.
- Name the brand and product the same way everywhere (entity consistency).

## 4. Structured data (JSON-LD)
For rich results and to help search engines understand the page. Google says it is **not required
for AI features**, and there is no special AI schema.
- Use types that match the page and appear in Google's rich results gallery: `Organization` (logo,
  url, `sameAs` social profiles) on the home or about page, `Product` or `SoftwareApplication` (with
  `offers` only if the price is visible), `Review`/`AggregateRating` only for real reviews shown on
  the page, `BreadcrumbList`, `VideoObject`, `Event`, `LocalBusiness`, `Article` for article pages.
- Every value must match visible content. Mismatched or invisible claims can earn a manual action.
- Each block parses as JSON and has `@context: "https://schema.org"` and `@type`.
- Don't add `FAQPage` or `HowTo` for rich results: Google ended FAQ rich results on May 7, 2026
  and HowTo in September 2023. Existing FAQPage markup is harmless, so leave it alone. The
  on-page Q&A content is what helps.

## 5. AI bot access (live URL only)
- Don't block the **search/answer** bots, even if training bots are blocked:
  `OAI-SearchBot` (ChatGPT search), `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`,
  `PerplexityBot`, `Perplexity-User`, and `Googlebot` (which also feeds AI Overviews and AI Mode).
- Blocking **training** bots (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`) is the owner's
  call and doesn't remove the page from AI search answers. `Google-Extended` doesn't affect AI
  Overviews or AI Mode. The Search Console "Search generative AI" setting controls those.
- robots.txt is advisory, and the CDN/WAF wins. Since Sep 15, 2026, Cloudflare blocks the Training and
  Agent categories by default on ad-displaying pages of newly onboarded domains, so check the CDN's bot settings too.

## 6. Leave out (no effect or a risk)
Google says each of these does nothing for Search or AI features, or carries spam risk:
- `llms.txt` or AI-specific Markdown files *for Google*. Google ignores them, and a 2026 Ahrefs log
  study found about 97% of llms.txt files got no requests at all. Don't add one unless the user
  wants it for another tool.
- "Chunking" content into small pieces, or rewriting it "for AI".
- Many near-duplicate pages aimed at AI fan-out queries. That's scaled content abuse.
- Fake or bought brand mentions.
- Quoting vendor "AI citation" statistics as fact. They're directional at best.

## Sources (read Dec 2026)
- Google, AI optimization guide (formerly "AI features and your website"): developers.google.com/search/docs/appearance/ai-features
- Google, generative AI controls: developers.google.com/search/docs/fundamentals/gen-ai-controls
- Google, rich results gallery: developers.google.com/search/docs/appearance/structured-data/search-gallery
- Google Search Central changelog: developers.google.com/search/updates (FAQ deprecation, May 2026)
- Ahrefs, llms.txt study (137K sites, May 2026): ahrefs.com/blog/llmstxt-study/
- Cloudflare, AI crawler defaults: blog.cloudflare.com/content-independence-day-ai-options/
