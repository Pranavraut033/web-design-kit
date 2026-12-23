# Web design kit

Fifteen agent skills for building marketing websites, by Pranav Raut, plus the collection of
145 UI interactions (microinteractions) one of them reads. Each interaction has an agreed
name, a short written entry with its numbers, and a demo you can press, drag and hover.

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
| 5 | `conversion-blocks` | Pricing, FAQ, sign-up and contact forms, buy button, testimonials |
| 6 | `ui-builder` | Tokens, reusable components, every state |
| 7 | `ui-interactions` | Picks motion by name from the 145 entries and builds it in your stack |
| 8 | `a11y-audit` | Keyboard, names, contrast, zoom, motion, mapped to WCAG 2.2 |
| 9 | `page-speed` | Measures loading, fixes the heaviest things, shows before and after |
| 10 | `rank-and-cite` | Makes the page easy for Google and AI answer engines to find and quote |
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
| `skills/` | The fifteen skills, one folder each |
| `tests/gdpr-audit/` | Tests and evals for the GDPR scanner |
| `research/master-list.md` | The wider list of 310 interactions, built or not, with sources |
| `site/`, `tools/` | The page template and the scripts that build and check everything |
| `vendor/` | Google's Material Web library (Apache-2.0), used only by six Material demos |

Entries are tagged `official` (documented by a platform such as Material, Apple or the web
platform), `standard` (widely used, no single owner) or `award` (the kind seen on sites featured
on Awwwards; this project is not featured on Awwwards and is not connected to it).

## See the demos

```bash
python3 -m http.server 8733
```

Then open `http://localhost:8733/`. Any static file server works.

## Install the skills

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

All entries are still marked `draft`: the numbers come from the listed sources where there is
one, and the feel of each demo has not had a final review.

## Licence

`skills/gdpr-audit` and `skills/rank-and-cite` are MIT (licence file in each folder).
`vendor/material-web.js` is Google's, under Apache-2.0 (`vendor/LICENSE-material-web.txt`).
`skills/gdpr-audit/data` holds the Open Cookie Database with its own licence file.
No licence has been chosen yet for the rest, so all rights are reserved there for now.
