---
name: site-launch
description: Take a finished local marketing site live and check it there. Pre-flight checks, choosing a static host with the owner, deploy, custom domain and DNS, HTTPS and redirects, security and caching headers, checks on the live URL, rollback. Use when the user says "launch the site", "put this online", "deploy my landing page", "connect my domain", "go live", "set up HTTPS" or "publish to GitHub Pages / Cloudflare Pages / Netlify / Vercel". Not for building or designing the page (marketing-website) or for the privacy audit itself (gdpr-audit).
metadata:
  author: Pranav Raut
---

# Site launch

One job: get a finished marketing site onto the internet, then check what is really being served.
Works alone or after `marketing-website`.

## Rules for the whole run

- **STOP** means: show exactly what will happen (command or clicks, what changes, cost, what data goes
  where, how to undo) and wait for the owner's yes. One yes covers that one step only.
- Always a STOP: creating an account, spending money, deploying or redeploying, changing DNS,
  connecting a domain, adding any outside service, sending data to an outside service, removing
  anything, and changing the owner's copy or legal text.
- Also always a STOP: installing a tool or CLI (running one through `npx` downloads it) and
  connecting a repository to a host.
- A push to a connected production branch counts as a deploy, so it needs the same yes.
- Never type or ask for passwords, tokens, codes or card numbers. The owner signs in and accepts terms.
- Never invent facts. A missing contact detail, address or retention period stays a gap marked
  `[NEEDS: what is missing]`.
- Never call the site compliant, secure, accessible or passing. Report what you saw and what you did not check.

## Workflow

### 1. Pre-flight on the local build
Run the production build and serve its output (use the owner's server panel if there is one).
Go through the pre-flight list in `references/launch-checks.md`. Fix technical faults in the source.
Anything that changes copy or legal text is a STOP. Report failures before moving on.

Items that need the real address (canonical, share image, sitemap, robots.txt `Sitemap:` line) need
the domain first. Ask for it now; if there is none yet, use the host's address and note the follow-up.

### 2. Choose the host with the owner
Read `references/hosts.md`. If the project already has a host, keep it and say what you found.
Otherwise show a short comparison for this site: allowed use on the free plan, forms or server code,
header control, rollback, and where visitor data is processed (or that this is not confirmed). Recommend one with a reason.
Point out any plan restriction that applies to a business site. Re-open the linked pages if the
facts may have changed, and check current price there. The owner chooses (STOP).

The chosen host's data handling goes to the privacy notice. Read the host's data processing terms
for the owner's plan first (links in `references/hosts.md`). Then pass the host name, what it logs
and where it processes to `gdpr-audit` or `legal-pages-de`. A fact you could not confirm there
stays a marked gap. Editing the notice is a STOP.

### 3. Forms and other backends
If a destination was already chosen (conversion-blocks), keep it and only check that it works on this
host. A form needs somewhere to send data. If none is chosen, show the choices (host feature,
outside service, own function, or a plain mail link), who receives the data and where it is kept.
Adding one is a STOP.

### 4. Deploy (STOP)
**Gate, before every public deploy** (the host's own address is public too). Do not propose one
while the site has:
- a legal page marked `DRAFT: needs legal review`;
- a gap marked `[NEEDS: what is missing]` or any other unfilled placeholder (search the folder to
  be uploaded for `[NEEDS:`, and read its pages for other bracketed notes);
- a form that is not connected;
- a privacy notice that does not name the host, any visit counter and, if there is a form, who
  receives its data.

For the notice, have `gdpr-audit` or `legal-pages-de` write or update the draft after steps 2 and
3, also when the site has none yet. With neither installed, hand the owner the list of what it must
name; the gate holds until they supply the text. The owner must approve the text; putting it on the
site is a STOP.

**One override rule:** legal drafts and `[NEEDS:` gaps are resolved or taken off the page before a
public deploy. A `DRAFT` line or gap marker comes off only on the owner's word that the review is
done or the gap is resolved; a marker is never removed just to pass this gate. List what is open for
the owner. No "go ahead anyway" given to another skill passes this gate.

**Address gaps:** canonical, `og:url` and share-image address are filled with the host's own address
after the host is chosen and the project exists. These three gaps alone do not block the first deploy
to the host's own address.

**Passes:** ask or check which of these were run: accessibility, speed, search, privacy (a page built
in `marketing-website`'s fast mode has skipped them). List any skipped pass in the deploy STOP.

**Headers go into the build before the first deploy.** Add the security and caching headers from
`references/launch-checks.md` in the host's own config file, start mild (short HSTS `max-age`), and
list the values in the deploy STOP. Do not add HSTS `includeSubDomains` or `preload` without the
owner confirming every subdomain serves HTTPS. If the host cannot set headers, say so.

Choose the deploy method with the owner (`references/hosts.md`) and show the command or clicks.
Show the folder that will be uploaded and check it: no `.env` files, keys, source maps you do not
want public, drafts or private notes. Also say whether the repository or site will be public.
**Making a repository public is its own STOP**, apart from publishing the site: copies already taken
cannot be called back. Search the current files and the whole history (`git log --all -p -m`) for keys,
private addresses and emails, local paths, client and other project names. Notes written by an agent
are a likely leak. Search for a word you know is there first, so that "nothing found" means something.
An imprint with a home address belongs on the site: ask before it goes into the repository.
After the yes, the owner signs in; then deploy to the host's own address first.
Run the live checks (step 8) there before touching DNS.

### 5. Domain and DNS (STOP)
Get the domain from the owner. Buying one is theirs to do. Before any change, record the current
records (`dig` for A, AAAA, CNAME, MX, TXT, NS, DS, CAA) and save the output outside the published
folder. `dig` cannot list unknown subdomains or DKIM selectors, so also ask the owner to export the
full zone from the current DNS provider.
Show a table: record, old value, new value. Leave mail records (MX, SPF, DKIM, DMARC) alone.

Before connecting the domain: if the host sends HSTS by default (Vercel: two years on custom
domains) and the config from step 4 does not set a shorter value, say so. Either deploy a shorter
`Strict-Transport-Security` first (STOP) or get the owner's yes to the default. Read the live
header right after connecting.

Before replacing nameservers: if DNSSEC is on (a DS record exists), it must be turned off at the
registrar first, or the domain can become unreachable. This is its own STOP: it removes DNSSEC
protection until it is turned on again. Wait until `dig DS` returns nothing.

Add the domain in the host first, then set DNS, using the values the host's dashboard shows.
Do not look up a new name (`dig`, `curl`, browser) before its record exists: the "no such name" answer
is cached too, often for up to an hour, and the correct record then looks broken from this network. Until
then ask only the domain's own nameserver (`dig @<nameserver>`). If the normal lookup fails afterwards,
try `dig @1.1.1.1` and `curl --resolve <host>:443:<ip>` before calling it a fault.
Moving nameservers moves every record: compare the new zone with the export before and after.
A CAA record can block the host's certificate; changing one is a STOP. DNS can take hours.

### 6. HTTPS and redirects (STOP to change settings)
Agree one address with the owner: apex or `www`. Then check all four with `curl -sI`:
`http://` and `https://`, apex and `www`. Each should end at the one chosen `https` URL.
Then update canonical, `og:url`, `og:image`, sitemap and robots.txt to that URL and redeploy (STOP).

### 7. Longer HSTS (STOP, ships with a deploy)
Only once the domain and HTTPS work: propose a longer `max-age`, redeploy and read the live header
again. The `includeSubDomains` and `preload` rule from step 4 still holds.

### 8. Checks on the live URL
1. Pre-flight list again, on the live site. Check real status codes, including a made-up path (404).
2. Headers as received, not as written in the config.
3. `rank-and-cite`, its live URL step, if installed. Otherwise read `robots.txt` and the page head.
4. `gdpr-audit` on the live URL, if installed. Otherwise list the outside requests and cookies seen
   on first load, and say that no audit was run.
5. `page-speed` steps 1 to 3 on the live URL, if installed. Otherwise run Lighthouse only if it is
   already installed (downloading it is a STOP). Report lab figures only. Sending the URL to
   PageSpeed Insights is a STOP.
6. Forms: one test submission with test text (STOP). Ask the owner to confirm it arrived.

### 9. Owner tasks
Hand these over; do not do them for the owner:
- Google Search Console, and on Cloudflare the visit counter: the owner does the dashboard clicks, you do the
  code, following `rank-and-cite` step 7. That means one more deploy through the step 4 gate (STOP), then
  checks 2 and 4 of step 8 again. Without that skill, the owner adds the site as a URL-prefix property (the
  site's address, not the sitemap's), verifies it and submits the sitemap. Keep the verification record online.
- Verify the domain with the host if it offers that (GitHub Pages does).
- Turn on two-factor sign-in for the host and domain accounts; note the domain renewal date.
- Look at real-visitor speed data once there is enough traffic.

## Rollback

Write this down before the first deploy, and update it after each step:
- **Site:** how to publish the previous version on this host (see `references/hosts.md`). Note the
  current good version. A first launch has no previous version: the way back is to unpublish.
- **DNS:** the saved old records, including the old NS values. Restoring them also takes time to
  spread. If DNSSEC was turned on again at the new provider, turn it off before moving back.
- **HSTS:** browsers keep it until it expires, so start with a short `max-age` and check that the
  host's default has not set a long one (step 5).

Rolling back is a STOP too. Never delete a project, deploy or record to "clean up".

## Report back

A short summary: the live URL; host, plan and why; what was deployed; DNS records changed (old and
new); headers and redirects as observed; each live check with what you saw; what was not checked;
gaps and owner tasks; and the rollback steps.
