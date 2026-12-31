# Launch checks

Checked 2026-12-23.

## Pre-flight (local build, then again on the live URL)

- [ ] Production build succeeds from a clean install.
- [ ] No console errors or failed requests.
- [ ] No dev-only code: localhost URLs, debug panels, test keys, stray `console.log`, `noindex`.
- [ ] No placeholder text or marked gaps left. Any that remain block the deploy (SKILL.md step 4).
- [ ] Every internal link, anchor, image and download loads. Outside links are opened and checked.
- [ ] A made-up path shows the 404 page and returns status 404, not 200. A 200 error page can be
      treated as a "soft 404".
      https://developers.google.com/search/docs/crawling-indexing/http-network-errors
- [ ] `robots.txt` blocks nothing that should be found. It does not keep a page out of Google; use
      `noindex` or a password for that. https://developers.google.com/search/docs/crawling-indexing/robots/intro
- [ ] `sitemap.xml` lists full absolute URLs; `robots.txt` has a `Sitemap:` line with its full URL.
      https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- [ ] Canonical is an absolute URL on the real domain.
      https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- [ ] `og:url` and `og:image` use the real domain and the image loads; add `og:image:alt`.
      https://ogp.me/
- [ ] Each form reaches a working backend and shows success and error states.
- [ ] Legal pages the owner needs exist and are linked from every page. Missing facts stay gaps,
      and an open gap or draft blocks the deploy (SKILL.md step 4).
- [ ] Fonts, scripts and media come from the site itself, unless the owner approved another host.

## Headers

Sources: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html and, for
`'none'`, https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors

| Header | Starting value | Watch for |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | content types must be right |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | |
| `Permissions-Policy` | `geolocation=(), camera=(), microphone=()` | remove one the site uses |
| `Content-Security-Policy` | `frame-ancestors 'none'` | blocks all embedding of the site |
| `Strict-Transport-Security` | short first, for example `max-age=300` | see below |

A fuller Content-Security-Policy can break scripts and styles. Propose it separately and test it.

HSTS: browsers remember it until `max-age` runs out. It is sent over HTTPS only. `includeSubDomains`
covers every subdomain. `preload` needs at least one year and `includeSubDomains`, and is hard to
undo. https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
The host may already send it; read the live header once deployed.

## Caching

Source: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
- Files with a content hash or version in the name: `max-age=31536000, immutable`.
- HTML: `no-cache`, so the browser checks for a newer copy.
- Never give a long cache to a file whose name stays the same when it changes.
- Cloudflare Pages advises against custom caching in most cases.
  https://developers.cloudflare.com/pages/configuration/serving-pages/
- Right after a deploy the old page, or a mix of old and new, can still be served for about a minute.
  Read it again before calling it a fault or a pass.
- To prove a deploy, compare every live file with the built one (`curl` piped to `cmp`). That is faster
  than opening every page again over the network. Headers, redirects, the 404 and the certificate
  still need their own check.
- A removed file can keep answering 200 from the host's cache. Ask for it with a throwaway query string
  to see its real status.

## Page speed

"Good" is LCP within 2.5 s, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile of real page
loads, phone and desktop apart. https://web.dev/articles/vitals
A test run gives lab figures from one setup. A new site may have no real-visitor data yet.
https://developers.google.com/speed/docs/insights/v5/about

## Search Console

Verification can be a DNS record, HTML file or HTML tag (also via Analytics or Tag Manager; do not
add those for this). Keep whichever is used in place. https://support.google.com/webmasters/answer/9008080
