# Steps 10 and 11: who runs when, and what waits

## Step 10, found: `rank-and-cite`

Any new wording that would **replace** an existing title,
description, share text or alt text is a copy change, whoever wrote it: show current and
proposed, do not apply. The same holds for anything `page-copy` marked "not approved" or
`a11y-audit` listed as pending. Filling in a missing title or description is fine. Alt text
that says what an image shows is the owner's to approve unless `a11y-audit` already did that.
With no public address yet, leave the canonical link, `og:url`
and share-image address as marked gaps for step 13. Its step 7 (Search Console, and Cloudflare's visit
counter on a Cloudflare host) then also waits for step 13: carry it to the report.

## Step 11, privacy: `gdpr-audit`, `privacy-analytics`, `legal-pages-de`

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
