# Static hosts

Checked 2026-12-23. Only what the linked pages said that day. Prices and most terms were not
compared. Netlify's and Cloudflare's terms of use were not read, so check their rules for business
sites. Re-open the page before the owner decides. No data processing agreement was read: read the
one that applies to the owner's plan before passing location or transfer facts to a privacy notice.

Deploy methods that install or download a CLI, or connect a repository, are each a STOP.

## GitHub Pages
- Use limits: not meant as free hosting to run an online business or e-commerce site, or for sites
  mainly for commercial transactions or SaaS; not for sending passwords or card numbers. 1 GB site,
  soft 100 GB per month.
  https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
  Ask the owner whether their marketing site falls under this.
- Visitor data: the visitor's IP address is logged and stored for security purposes.
  https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Where processed: GitHub's general statement names the US and other places, with Standard Contractual
  Clauses and the Data Privacy Framework. It does not mention Pages visitors.
  https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- Deploy: publish from a branch (each push to the source branch publishes) or a GitHub Actions
  workflow.
  https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- HTTPS: "Enforce HTTPS" in the repository's Pages settings.
  https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- Domain: apex uses A, ALIAS or ANAME; subdomains use CNAME. Apex and `www` redirect to each other
  once both are set up. Verify the domain first; a disabled site with DNS still pointing can be taken over.
  https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages
- 404: `404.html` in the publishing source.
  https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site
- Custom headers and one-click rollback: no page opened here describes them. Plan to roll back by
  redeploying the previous commit, and check the docs for header support.

## Cloudflare Pages
- Visitor data: processes IP addresses and traffic data; acts as processor for customer content;
  stores primarily in the US and the EEA; transfers use the Data Privacy Framework and Standard
  Contractual Clauses. For visitors to customers' sites it names IP addresses and traffic
  data, and says Cloudflare is a data processor for content passing through its network.
  https://www.cloudflare.com/privacypolicy/ DPA (not read):
  https://www.cloudflare.com/cloudflare-customer-dpa/
- Deploy: drag and drop the build folder in the dashboard, or `npx wrangler pages deploy <folder>`
  after `npx wrangler login` and `npx wrangler pages project create`. A Direct Upload project cannot
  switch to Git later. https://developers.cloudflare.com/pages/get-started/direct-upload/
  **Run by an agent, both commands can publish a Worker instead.** Wrangler (read in 4.177.0) detects
  an agent and, while the Pages project does not exist yet, turns `pages project create` and the first
  `pages deploy` into a Workers deploy, which can put the current folder online. So `project create`
  is a deploy STOP too: let the owner create the project in the dashboard or run the command, or add
  `--force` with their yes, which keeps it on Pages. Run wrangler from an empty folder with no
  `wrangler.json`, `.jsonc` or `.toml` in any folder above it (it searches upwards), and give the full
  path of the build folder, `--project-name` and `--branch`. A `workers.dev` address in the output
  means a Worker went live: tell the owner at once, unless Workers was the plan.
  **Astro with server code:** its Cloudflare adapter no longer supports Pages, only Workers. This section fits a
  static Astro build. https://docs.astro.build/en/guides/integrations-guide/cloudflare/
  With Git integration, pushes deploy automatically.
  https://developers.cloudflare.com/pages/configuration/git-integration/
- Headers: `_headers` file in the output folder; up to 100 rules; not applied to Pages Functions.
  https://developers.cloudflare.com/pages/configuration/headers/
- 404: `404.html`. Without a top-level one, unknown paths fall back to `index.html`.
  https://developers.cloudflare.com/pages/configuration/serving-pages/
- Domain: an apex domain needs its nameservers on Cloudflare; a subdomain can use a CNAME. Add the
  domain in the dashboard before the record. CAA records can block the certificate.
  https://developers.cloudflare.com/pages/configuration/custom-domains/
- Moving nameservers: the record scan may not find every record, so review them. Turn DNSSEC off at
  the registrar first, or the domain can become unreachable; it can be turned on again through
  Cloudflare once the domain is active. https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- Redirects: `www` to apex uses Bulk Redirects. https://developers.cloudflare.com/pages/how-to/www-redirect/
  HTTP to HTTPS is the "Always Use HTTPS" setting.
  https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/
- Rollback: dashboard, Deployments, "Rollback to this deployment". Production deployments only; old
  ones are deleted over time. https://developers.cloudflare.com/pages/configuration/rollbacks/
- Old uploads stay public: each deployment keeps its own `<hash>.<project>.pages.dev` address, so a
  new deploy does not take the old text offline. If a deploy removed personal data, a secret or a
  tracker, list the deployments and offer to delete the old ones (STOP: it cannot be undone and
  removes that way back). Then check that the old address no longer answers with the page.

## Netlify
- Visitor data: the privacy statement says it does not apply to data processed as a processor "on
  behalf of our enterprise customers", which its Data Processing Agreement governs. Its transfer
  terms (Standard Contractual Clauses, Data Privacy Framework) are about data Netlify controls. Do
  not treat them as terms for site visitors. https://www.netlify.com/privacy/ DPA (not read):
  https://www.netlify.com/pdf/netlify-dpa.pdf
- Deploy: Netlify Drop (drag the folder), `netlify deploy --prod`, or a connected Git repository,
  where later pushes trigger new deployments. https://docs.netlify.com/deploy/create-deploys/
- HTTPS: automatic certificates for custom domains. https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/
- Domain: `www` uses CNAME; apex uses ALIAS, ANAME, flattened CNAME or A. Apex and `www` are added
  together. https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/
- Headers: `_headers` in the publish folder, or `netlify.toml`; not applied to functions.
  https://docs.netlify.com/manage/routing/headers/
- 404: a `404.html` at the root is picked up. https://docs.netlify.com/manage/routing/redirects/redirect-options/
- Forms: built in; turn on form detection and mark the form `netlify`.
  https://docs.netlify.com/manage/forms/setup/
- Rollback: "Publish Deploy" on an earlier deploy. Old deploys are deleted after 30 days (90 on paid
  plans), except current ones. With auto publishing on, the next production push replaces it.
  https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/

## Vercel
- Use limit: the free Hobby plan is for "personal or non-commercial use" only (section 4), so a
  business site needs a paid plan. https://vercel.com/legal/terms
- Visitor data: collects site visitors' (End Users') IP address, and city and country based on it.
  The privacy notice says it does not apply to personal information Vercel processes as a data
  processor, which its Data Processing Addendum covers, so do not treat the notice's transfer terms
  as the terms for that data. https://vercel.com/legal/privacy-notice DPA (not read):
  https://vercel.com/legal/dpa
- Deploy: a connected Git repository (pushes to the production branch create production deployments
  by default), Vercel Drop, or the CLI. A project's first `vercel deploy` targets production; later
  ones are previews unless `--prod` is given. https://vercel.com/docs/deployments
- HTTPS: HTTP is redirected with a 308 and this cannot be turned off; custom domains get
  `Strict-Transport-Security: max-age=63072000` (two years) by default, without
  `includeSubDomains`. A custom response header can set another value. Vercel sees no reason to
  shorten it; see the HSTS note in `launch-checks.md` first. https://vercel.com/docs/cdn-security/encryption
- Domain: add apex and `www` and set the redirect under Domains.
  https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting
- Headers: `vercel.json` (or `next.config.js`). Default is `public, max-age=0, must-revalidate`.
  https://vercel.com/docs/headers/cache-control-headers
- Rollback: Instant Rollback; Hobby only to the previous deployment. It stops new pushes going live
  until undone. https://vercel.com/docs/instant-rollback
