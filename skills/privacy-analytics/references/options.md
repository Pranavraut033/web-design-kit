# Counting options

Checked 2026-12-23. Prices, limits and features change: re-open the link before quoting them.
Most lines report what a vendor says about itself. That is not an audit, and none of it answers
whether consent is needed.

## Compare

| Option | Data handled | Where processed | Cost | Events |
|---|---|---|---|---|
| No analytics | Nothing added. The host may still log requests | The host | None | No |
| Host or server logs | Request lines, usually with IP address and User-Agent (check the real log format) | The host or your server | Depends on host | No script events, only requests |
| Plausible Cloud | Path, referrer, campaign tags, browser, OS, device, rough location, events | EU | From $9/month for 10k pageviews; 30-day trial | Yes |
| Plausible CE (self-hosted) | Same kind of data, fewer features | Your server | Software free; you pay the server | Yes |
| Umami Cloud | Pageviews, referrers, browser, OS, device, rough location, events | US or EU, picked at sign-up | Free to 100K events, 1 site; Pro $20/month | Yes |
| Umami self-hosted | Same kind of data | Your server | MIT software; you pay the server | Yes |
| GoatCounter.com | Pageviews, referrer, browser, system, location, language, screen width | Finland and Germany | Free for reasonable public use; donations | Yes |
| GoatCounter self-hosted | Same kind of data | Your server | Free software; you pay the server | Yes |
| Cloudflare Web Analytics | Page URL, referrer, page-load ID, timing and memory metrics; IP received, vendor says discarded | Nearest Cloudflare data center, may be another country | Free | **No custom events** |

Sources for each row are under "Per option".

## Cookies, storage and recognising a visitor

| Tool | Vendor says | Seen in the script or docs | Visitor recognised for |
|---|---|---|---|
| Plausible | No cookies; writes nothing to local storage | Reads a `plausible_ignore` flag from local storage (vendor's data policy) | One day: salted hash of domain, IP and User-Agent |
| Umami | Tracker uses no cookies | Tracker source reads `umami.disabled` from local storage | One month by default (`SALT_ROTATION`): salted hash including IP and User-Agent |
| GoatCounter | Stores nothing in the browser | `count.js` reads `skipgc` from local storage, and writes it if the URL hash is `#toggle-goatcounter` | Up to 8 hours, in memory |
| Cloudflare | No cookies or local storage; no fingerprinting | Script searched 2026-12-25: no `document.cookie`, `localStorage`, `sessionStorage` or `indexedDB` | Not across page views, by the vendor's description; a visit is a page view with an outside or empty referrer |
| Logs | Sets nothing in the browser | Not applicable | As long as the log is kept |

`gdpr-audit` rule CK-3 puts local storage under the same test as cookies. Re-check the script you
actually ship: a vendor's summary and its code can differ.

## Per option

### Host or server logs
- GitHub Pages logs and stores visitor IP addresses for security
  (https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).
  That page does not say the site owner gets the logs. Check what your host gives you.
- With your own access logs, GoAccess (MIT) builds an HTML report:
  `goaccess access.log --log-format=COMBINED --anonymize-ip -o report.html`
  `--anonymize-ip` masks addresses for the report. Check what the raw log still holds.
  Write the report outside the web root. https://goaccess.io/man and https://goaccess.io/
- Check how bot requests are counted before relying on the numbers.

### Plausible
- Data, hashing, EU processing: https://plausible.io/data-policy
- Price and trial: https://plausible.io/
- Add: copy the snippet from the site's settings into `<head>`
  (https://plausible.io/docs/plausible-script).
- Events: `plausible('Signup')`, or the class `plausible-event-name=Signup`. Add the same name as a
  custom event goal. Events count towards billed pageviews
  (https://plausible.io/docs/custom-event-goals).
- Own domain: a proxy is documented. It must pass the visitor's IP on, and should not forward cookies
  (https://plausible.io/docs/proxy/introduction).
- Community Edition: AGPLv3, you run updates and backups, some paid features absent
  (https://plausible.io/self-hosted-web-analytics).

### Umami
- Visitor hash and rotation: https://docs.umami.is/docs/metric-definitions
- No cookies: https://docs.umami.is/docs/faq (self-hosted data is kept until you delete it)
- Cloud price and MIT licence: https://umami.is/pricing
- Cloud region and retention (6 months free, 2 years Pro). The region covers analytics storage only:
  https://docs.umami.is/docs/cloud/faq
- Self-host: Node.js 20.19 or newer from source, PostgreSQL 12.14 or newer
  (https://docs.umami.is/docs/install). It sends its makers anonymous telemetry unless
  `DISABLE_TELEMETRY=1` (https://docs.umami.is/docs/environment-variables).
- Add: copy the tracking code from the website settings (https://docs.umami.is/docs/collect-data).
  `data-exclude-search` drops query strings; `data-domains` limits where it runs
  (https://docs.umami.is/docs/tracker-configuration). `data-host-url` sets where data is sent when
  the script is served from somewhere else (same page).
- Events: `data-umami-event="Signup button"` or `umami.track('Signup button')`
  (https://docs.umami.is/docs/track-events).
- Tracker source: https://github.com/umami-software/umami/blob/master/src/tracker/index.ts

### GoatCounter
- Data and hosting: https://www.goatcounter.com/help/privacy
- The 8-hour session, which can be turned off: https://www.goatcounter.com/help/sessions
- Free use: personal and small to medium business sites are fine, millions of pageviews a day are not.
  Snippet on the same page: https://www.goatcounter.com/
- Serve `count.js` yourself: copy https://gc.zgo.at/count.js into the site and set
  `data-goatcounter="https://CODE.goatcounter.com/count"`. A copy gets no updates
  (https://www.goatcounter.com/help/countjs-host). The script is ISC licensed
  (https://github.com/arp242/goatcounter/blob/master/LICENSE).
- Events: `data-goatcounter-click="name"` on an element, or
  `window.goatcounter.count({path: 'name', event: true})`
  (https://www.goatcounter.com/help/events).
- The script skips localhost unless `allow_local` is set (https://gc.zgo.at/count.js).
- Self-host: binaries or Docker, SQLite or PostgreSQL; EUPL 1.2, slightly modified
  (https://github.com/arp242/goatcounter).

### Cloudflare Web Analytics
- Free; needs an account and a JavaScript snippet; no DNS change required
  (https://developers.cloudflare.com/web-analytics/about/).
- No cookies, local storage or fingerprinting: https://www.cloudflare.com/web-analytics/
- On sites proxied through Cloudflare it can be injected automatically
  (https://developers.cloudflare.com/web-analytics/get-started/).
- Its beacon sends the landing page URL, referrer, a page-load ID, timings and memory heap sizes.
  The service receives the visitor's IP address and says it discards it at the nearest data center.
  Data is generally processed at the nearest data center and may be processed in a different country
  or region (https://developers.cloudflare.com/speed/observatory/rum-beacon/).
- Automatic set-up on a proxied domain sends to `/cdn-cgi/rum` on your own domain. A snippet you add
  yourself sends to `cloudflareinsights.com`, proxied or not
  (https://developers.cloudflare.com/web-analytics/faq/).
- Its RUM (real user monitoring) page says free customers have RUM on automatically, with EEA, UK
  and Swiss traffic excluded, and can switch it off. Excluded visitors' data is not processed
  (https://developers.cloudflare.com/speed/observatory/rum-beacon/).
  For a proxied domain the setting is under **Manage site**: **Enable with JS Snippet installation**
  has no EU exclusion in its description (https://developers.cloudflare.com/web-analytics/get-started/).
  `[NEEDS: whether a manual snippet on a site not proxied is ever limited by region]`
- No custom events. History of six months
  (https://developers.cloudflare.com/web-analytics/faq/).

## Loading the script

`defer` and `async` both stop the download from blocking HTML parsing. A `defer` script runs after
parsing; an `async` one runs when it arrives
(https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script).
