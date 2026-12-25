# Web design kit

Sixteen skills that stop a coding agent from making generic UI, by Pranav Raut. They cover the jobs
a design team splits up: brand, words, components, motion, accessibility, speed and launch. The
motion comes from a collection of 219 UI interactions (microinteractions) kept here too. Each
interaction has an agreed name, a short written entry with its numbers, and a demo you can
press, drag and hover.

## The skills

Call `/marketing-website` and it runs the others in order. Add `--fast` for a quick first
version that lists the passes it skipped. Each skill also works on its own.

| Step | Skill | What it does |
|---|---|---|
| all | `marketing-website` | The conductor: brief, reference sites, one signature moment, then the skills below in order, then a browser check |
| 1 | `reference-sites` | Keeps your library of reference sites and picks ones that fit a brief |
| 2 | `brand-first-design` | Researches a theme, palette and type for the product |
| 3 | `page-copy` | Headline, section copy, button and form text, as a draft for approval |
| 4 | `site-media` | Screenshots, hero image or video, share image, favicons, sounds, each with a licence line |
| 5 | `design-mockups` | Optional: draws two or three directions in Claude Design or Google Stitch for you to choose from before code |
| 5 | `conversion-blocks` | Pricing, FAQ, sign-up and contact forms, buy button, testimonials |
| 6 | `ui-builder` | Tokens, reusable components, every state |
| 7 | `ui-interactions` | Picks motion by name from the 219 entries and builds it in your stack |
| 8 | `a11y-audit` | Keyboard, names, contrast, zoom, motion, mapped to WCAG 2.2 |
| 9 | `page-speed` | Measures loading, fixes the heaviest things, shows before and after |
| 10 | `rank-and-cite` | Makes the page easy for Google and AI answer engines to find and quote; sets up Search Console, and Cloudflare's visit counter on Cloudflare sites |
| 11 | `privacy-analytics` | Whether and how to count visits with the least data |
| 11 | `gdpr-audit` | Scans for GDPR and cookie issues, reports, fixes only on your go |
| 11 | `legal-pages-de` | Drafts an imprint and privacy notice for a site run from Germany, for legal review |
| 13 | `site-launch` | Host, deploy, domain, HTTPS, checks on the live address |

Every skill stops for your yes before it spends money, adds an outside service, deploys, or
replaces your words. None of them will say a site is compliant, accessible or award-winning.

## What is here

| Folder | What it holds |
|---|---|
| `entries/<id>/` | `entry.md` (what it is, when to use it, numbers, reduced-motion version) and `demo.html` (one self-contained file) |
| `index.html` | The showcase page with every demo, built from the entries |
| `skills/` | The sixteen skills, one folder each |
| `tests/gdpr-audit/` | Tests and evals for the GDPR scanner |
| `research/master-list.md` | The wider list of 353 interactions and 17 principles, built or not, with a source where one was found |
| `site/`, `tools/` | The page template and the scripts that build and check everything |
| `vendor/` | Google's Material Web library (Apache-2.0), used only by six Material demos |

Entries are tagged `official` (documented by a platform such as Material, Apple or the web
platform), `standard` (widely used, no single owner) or `award` (the kind seen on sites featured
on Awwwards; this project is not featured on Awwwards and is not connected to it).

## See the demos

All of them are online at https://ui-interactions.pranavraut.dev/. To run them on your own machine:

```bash
python3 -m http.server 8733
```

Then open `http://localhost:8733/`. Any static file server works.

## Install the skills

**Let your agent do it.** Paste this into it:

```text
Install Web Design Kit for me. It is a set of design skills for coding agents: https://github.com/Pranavraut033/web-design-kit

If you are Claude Code, run these two commands:
claude plugin marketplace add Pranavraut033/web-design-kit
claude plugin install web-design-kit@web-design-kit

If you are another agent, clone the repository into a folder I will keep, then link every folder inside its skills folder into the place you load skills from. Keep the clone: one skill reads its demos from it.

Change nothing else. When you are done, list the skills you can see and tell me if I need to restart you.
```

`ui-interactions` reads entries from this repository, so keep the clone.

**Claude Code, as a plugin:**

```
/plugin marketplace add Pranavraut033/web-design-kit
/plugin install web-design-kit@web-design-kit
```

**Any agent that reads skill folders:** clone the repo and link or copy the folders under
`skills/` into the agent's skills folder.

```bash
git clone https://github.com/Pranavraut033/web-design-kit.git
```

## Add or change an entry

1. Follow `SPEC.md` for the entry and demo format.
2. Check: `python3 tools/check_entries.py`
3. Rebuild the page and the skill catalogue: `python3 tools/build_index.py` and `python3 tools/build_skill.py`

The imprint is only on the website, so its link does not open in a clone. `tools/build_site.py` is
for publishing the owner's site and needs that page.

All entries are still marked `draft`: the numbers come from the listed sources where there is
one, and the feel of each demo has not had a final review.

## Licence

MIT, see `LICENSE`. You may use, change and share it, also in paid work, as long as the licence text stays with it.

These parts belong to others and keep their own licence:

- `fonts/`: Bricolage Grotesque and IBM Plex Mono, SIL Open Font License (texts in the folder)
- `vendor/material-web.js`: Google's Material Web under Apache-2.0, with parts of Lit under BSD-3-Clause (texts in the folder)
- `skills/gdpr-audit/data`: the [Open Cookie Database](https://github.com/jkwakman/Open-Cookie-Database), Apache-2.0 (text in the folder)

Company names in the entries belong to their owners.
