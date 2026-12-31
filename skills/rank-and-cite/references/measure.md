# Measure: Cloudflare visits and Google Search Console

Checked 2026-12-25. Dashboards change: re-open a link before quoting a step that no longer fits.
Cloudflare answers "how many visits". Search Console answers "what did people search, and did Google
show the page". They do not replace each other.

## A. Cloudflare Web Analytics

"By default" means: prepare it and ask, unasked. It does not mean switching it on before the owner has
settled the consent question. The site can launch without it, and a "no analytics" line in the
privacy notice stays true until then, unless Cloudflare already turned the counter on by itself (see below).

### Is the site on Cloudflare?
Find out two things and write them down:
- **Hosted there?** A Cloudflare deploy step for this site, or a `*.pages.dev` or `*.workers.dev`
  address or CNAME target. A `wrangler` config can belong to an API instead of the site.
- **Proxied?** The domain's nameservers are at `*.ns.cloudflare.com` and its record is proxied (the
  owner sees that in the DNS screen). Nameservers alone prove only DNS.

Either one counts as "on Cloudflare". A `server: cloudflare` header alone does not: other hosts use Cloudflare too.
Unsure: ask, in the first message, since the clicks depend on it. Neither: add nothing, and offer `privacy-analytics` in one line.

### What is already there?
Look in the source, the served HTML and the network requests for `cloudflareinsights.com`,
`/cdn-cgi/rum`, `googletagmanager`, `google-analytics`, Plausible, Umami, GoatCounter or others. If one is
there, opening the page counts a visit: block its host in your test browser first.
- **On a proxied domain, finding nothing is not proof.** Cloudflare turns the counter on by itself for free
  accounts and leaves out visitors from the EEA, UK and Switzerland. Ask what **Web Analytics**,
  **Manage site** shows for this hostname.
- **Cloudflare's counter is there:** do not add a second, only one snippet works per page. If Cloudflare
  turned it on, the owner never chose it: ask whether to keep it. If the notice does not name it, say that first:
  the owner switches it off or approves corrected text now, without waiting for the rest.
- **Another counter is there:** do not add Cloudflare's. Ask "keep it, or replace it?" and remove the old one
  only on a clear "replace". If the notice does not name it, say that first and point to `gdpr-audit`.

### Order
1. **Draft the privacy text**, in each language of the notice: the data-flow entry from
   `privacy-analytics` step 6 (service, operator, data sent, IP address received, where processed,
   processor agreement). The dashboard shows the last six months; that is not a stated retention
   period, so mark unknown facts `[NEEDS: ...]`. List the lines that become untrue ("no analytics", "no
   outside requests"). Keep the draft off the site. No notice on the site: it needs one first
   (`legal-pages-de` for Germany).
2. **Ask the consent question.** "Does Cloudflare Web Analytics need consent in <country>?" is for the
   owner's legal reviewer. Say plainly why. In the EU the rule on reading from a visitor's device
   very likely covers such a script, cookies or not (EDPB Guidelines 2/2023, para 33). Whether plain visitor
   counting is exempt is open in Germany (DSK guidance, Nov 2024, paras 87-90). Do not predict the answer. Say too
   that every visit sends the page address, the referring page and load timings to Cloudflare, an outside service,
   which says it uses no cookies or browser storage and discards the IP address. The owner picks:
   - **Wait for the answer** (default, also when there is no clear choice): counter stays off.
   - **Go now**, with the question open: the owner's decision. Record it in the report.
   - **Only after "Accept":** off until `gdpr-audit` has built the banner.
   If the answer is "consent needed": a banner, leaving those countries out where the setting exists
   (proxied domains; confirm in the dashboard for others), or no counter.
3. **Switch it on** (below), after the choice allows it.
4. **Publish text and counter together**, on the owner's yes. Then check. A text with a `[NEEDS:` gap or a
   `DRAFT` line does not go online, also when the owner called the wording fine: get the facts first.

Search Console does not wait for any of this.

### Switching it on
Take the first row that fits. Use one way only: two loaders on a page do not work.

| Case | Way |
|---|---|
| Only after "Accept" | **Snippet**, requested by the banner code after the visitor accepts. Never the switch or the automatic set-up. Source cannot be edited: no counter |
| Proxied domain, EU visitors left out | **Automatic:** Manage site, **Enable, excluding visitor data in the EU**. No snippet and no switch |
| Proxied domain | **Snippet**, Manage site set to **Enable with JS Snippet installation**. Also for a Pages project |
| Pages project with embedded demo or widget pages | **Snippet.** The switch adds the counter to the project's HTML pages, and each embedded page would count as a page view |
| Other Pages project | **The switch, no code:** Workers & Pages, the project, **Metrics**, **Enable** under Web Analytics. It takes effect on the next deployment: publish the new privacy text with that one |
| Anything else | **Snippet** |

An account can count up to 10 sites that are not proxied. Clicks for the owner, sent once step 2 is settled:

> **Snippet, domain not proxied:** dash.cloudflare.com, **Web Analytics**, **Add a site**. Type `<hostname>`,
> select the box that appears with that name, **Done**. Under **Manage site**, copy the **JS snippet**
> and paste it here. The code in it is public. (Not the "Connect a domain" screen.)

> **Proxied domain:** the same page. If the domain is listed, open **Manage site**. If not, **Add a site** and pick
> it from the list. Then **Manage site**, choose `<the setting from the table>`, click **Update**. For the
> snippet: copy it and paste it here.

For a proxied domain that is not listed yet, **Add a site** starts the counter on the live site at once. Publish
the approved privacy text first, then send these clicks, and tell the owner about that start.

### Adding the snippet
- Pasting it is the yes to put it in the source, not a consent choice and not a yes to publish. If a push deploys
  by itself, keep it on a branch until step 4.
- Every full page of the site, once, before `</body>`, exactly as the dashboard gives it, through the
  shared layout or build step if there is one. Not on pages shown inside frames.
- Never publish an empty or made-up token. A pasted one that looks fake (all zeros, "TEST"): ask.
- **Content-Security-Policy** with `script-src`, `connect-src` or `default-src`: add
  `https://static.cloudflareinsights.com/beacon.min.js` to `script-src`, and to `connect-src` add
  `cloudflareinsights.com` (snippet), `'self'` (automatic on a proxied domain), or both (the switch: its docs do not
  name the address). If either directive is missing, create it from the `default-src` values plus the new one.
  With no `default-src` either, leave the missing one out: nothing restricts it, and adding it would block the site's own files.

### Check it, after the deploy
- Block `*cloudflareinsights*` in your test browser, so your visits are not counted. The page must still
  work, and the script request must show up as attempted, once per page. With "Accept": none before it, none after
  refusing or withdrawing. With EU visitors left out: a test from there shows none, which is right.
- Compare the live token with the owner's. For a minute after a deploy the old page can still be
  served; read it again before calling it a fault.
- You cannot see a counted visit this way. Ask the owner to open the site once without an ad blocker and look
  under **Web Analytics** a few minutes later. A CORS error usually means the hostname in the dashboard
  does not match the site.
- No page to run: say these checks are open.

### Reading the number
**Visits** are page views that came from another site or a direct link, not unique people. Referring
sites are listed under **Referer**. Ad blockers often stop the script, so the count runs low. No custom events.

## B. Google Search Console

For every site that is online, on Cloudflare or not. Address known but not online yet: give the owner the steps for
after launch, and make the sitemap now.

### Already covered?
Look for `google-site-verification` in the head, a `google*.html` file in the site root, and a TXT
record on the domain. If the owner has a verified property for the parent domain, a new property for
the subdomain verifies by itself. Keep every record you find: removing it ends the verification. If you
cannot look any of this up, ask.

### Ask the owner for this
> 1. Open search.google.com/search-console, click **Add property**. If it asks for a type, choose
>    **Website property**, then **URL prefix**.
> 2. Enter exactly `https://<hostname>/`, the site's address and not the sitemap's.
> 3. If it verifies by itself, you are done. If not, open **HTML tag** and paste the tag here.
>    Leave the window open and do not click **Verify** until I say the tag is online.

The mistake to look for: a property made with `…/sitemap.xml` as its address. Google then looks for
the file under `/sitemap.xml/` and says it was "not found in the required location".

### Put the proof online
- **HTML tag (simplest):** in the `<head>` of the home page, in the server's HTML.
- **HTML file:** in the site root, name and content unchanged, and part of the build so every deploy
  carries it. It must answer 200 at its exact address. Cloudflare Pages redirects `.html` addresses to the
  short form, and Google's help says it does not follow redirects for this file. Fix with a
  `_redirects` line: `/googleXXXX.html /googleXXXX 200`. Cloudflare does not document this case, but it worked
  and verified on a live Pages site on 2026-12-25. Check with `curl -sI`; if it is not a 200, use the tag.
- **DNS:** TXT record, covers all subdomains. The owner's step.
Do not add Google Analytics or Tag Manager just to verify.

Deploy only with the owner's yes. Read the tag or file on the live site, then tell the owner to
click **Verify**.

### Sitemap
Check that the sitemap answers 200, lists only canonical addresses that answer 200, and is named in
`robots.txt`. Make whichever of the two files is missing, from the pages that exist and without pages shown inside
frames. Then the owner opens **Sitemaps**, enters the full address `https://<hostname>/sitemap.xml` and clicks
**Submit**. "Couldn't fetch": check the address and `robots.txt`
first; if both are fine, look again in a day. "Success" means Google read it, not that pages are indexed.

Optional: paste the page address in the top search bar, then **Request indexing**. There is a daily limit.
Data starts to appear in a few days. Indexing can take a week or two, and is not guaranteed.

## Sources
- Set-up and the three switches: developers.cloudflare.com/web-analytics/get-started/
- The switch on Pages: developers.cloudflare.com/pages/how-to/web-analytics/
- CSP, one snippet per page, hostname match, ad blockers, six months: developers.cloudflare.com/web-analytics/faq/
- Consent: EDPB Guidelines 2/2023 v2.0, para 33 (edpb.europa.eu); DSK, OH Digitale Dienste v1.2, paras 87-90
  (datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf). Neither names Cloudflare
- 10 sites: developers.cloudflare.com/web-analytics/limits/
- What a visit is: developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/
- Data sent, IP address, countries left out: developers.cloudflare.com/speed/observatory/rum-beacon/
- `.html` addresses on Pages: developers.cloudflare.com/pages/configuration/serving-pages/
- Verify: support.google.com/webmasters/answer/9008080 (its troubleshooting part says redirects
  within the domain are followed; its steps say they are not, so avoid the redirect)
- Properties: support.google.com/webmasters/answer/34592
- Sitemaps: support.google.com/webmasters/answer/7451001
- Request indexing: support.google.com/webmasters/answer/9012289
