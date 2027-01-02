[![Manbun, a designer with a red bun, gives the name Web Design Kit a doubtful look. Pickiest in the room.](.github/banner.webp)](https://webdesignkit.pranavraut.dev/)

# Web Design Kit

**Eighteen skills that stop a coding agent from making generic UI**, for anyone who builds websites or apps with
Claude Code, Copilot, Codex, Antigravity, OpenCode or another agent that reads skills.

[![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)
[![Release](https://img.shields.io/github/v/release/Pranavraut033/web-design-kit)](https://github.com/Pranavraut033/web-design-kit/releases)
[![Listed on agentskill.sh](https://img.shields.io/badge/agentskill.sh-listed-blue)](https://agentskill.sh/skillsets/web-design-kit)
[![Listed on AgentSkillsDir](https://img.shields.io/badge/AgentSkillsDir-listed-blue)](https://agentskillsdir.com/plugins/web-design-kit)

They cover the jobs a design team splits up: brand, words, components, motion, accessibility, speed and launch.
[See every demo](https://webdesignkit.pranavraut.dev/).

- **One request, whole page.** `marketing-website` runs the other skills in order and stops for your yes where it matters.
- **219 interactions.** Each has an agreed name, its numbers, and a demo online that you can press, drag and hover.
- **Eight moving scenes** to start from: dust in light, water, sun across a room, a sand picture and more.
- **Manbun**, the picky designer: one page of rules that is always on in Claude Code.
- **It asks first.** The skills are told to wait for your yes before they spend money, add an outside service, deploy or
  replace your words.

## Install

**Easiest: let your agent do it.** Paste this into it:

```text
Install Web Design Kit from https://github.com/Pranavraut033/web-design-kit and follow its README.
```

**If you are the agent reading this:** run the plugin lines for the agent you are. Use the folder steps only if you are not
listed there, and keep the whole clone, because one skill reads its entries from it. Change nothing else. Then list the skills
you can see and say whether you need a restart.

### As a plugin

Run the lines for your agent in a terminal, then start a new session.

**Claude Code**

```bash
claude plugin marketplace add Pranavraut033/web-design-kit
claude plugin install web-design-kit@web-design-kit
```

**GitHub Copilot CLI**

```bash
copilot plugin marketplace add Pranavraut033/web-design-kit
copilot plugin install web-design-kit@web-design-kit
```

**OpenAI Codex**

```bash
codex plugin marketplace add Pranavraut033/web-design-kit
codex plugin add web-design-kit@web-design-kit
```

**Google Antigravity CLI**

```bash
agy plugin install https://github.com/Pranavraut033/web-design-kit
```

**Devin** (its desktop app was called Windsurf)

```bash
devin plugins install Pranavraut033/web-design-kit
```

### As a folder: OpenCode and other agents

`~/.agents/skills` is a folder many agents read. On Mac or Linux, with git:

```bash
git clone --depth 1 https://github.com/Pranavraut033/web-design-kit.git ~/web-design-kit
mkdir -p ~/.agents/skills
ln -s ~/web-design-kit/skills/* ~/.agents/skills/
```

To update, run `git -C ~/web-design-kit pull`. Don't use this together with the plugin, or every skill appears twice.
The links bring the 18 skills. The `manbun` command and the always-on rules come only with the plugin.

No git? Download
[web-design-kit.zip](https://github.com/Pranavraut033/web-design-kit/releases/latest/download/web-design-kit.zip),
unpack it in your home folder and run the last two lines.

**Cursor (now Grok Build):** its app may not follow links, so copy the folders inside `skills/` into `~/.agents/skills`.
`ui-interactions` then reads its entries from GitHub.

### What was tried

| Agent | Tested on 29 December 2026 |
|---|---|
| Claude Code | The kit was made and used with it |
| Copilot CLI 1.0.80 | Plugin installs, all 18 skills load |
| Antigravity CLI 1.6.3 | Plugin installs, 18 skills reported |
| OpenCode 2.1.2 | All 18 skills load from the linked folder |
| Codex, Devin, Cursor | Steps come from their documentation, not run here |

Loading is what was tested, on a Mac. Only Claude Code has been used for real work with the kit.

## Use it

Say what you want, or call a skill by name:

| Agent | Call a skill |
|---|---|
| Claude Code | `/web-design-kit:manbun`, then say what you want. It knows every skill and opens the right one |
| Copilot, Antigravity | `/marketing-website` |
| Antigravity, for `manbun` | `/web-design-kit-cmd-manbun`, the name its plugin install gives the command |
| Codex | `$marketing-website` |
| OpenCode | `@marketing-website` |
| Devin | `/web-design-kit:marketing-website` |

```text
Use marketing-website to build a page for my bakery. Fast mode, I only want a first version.
```

Fast mode builds a first version and lists the passes it skipped.

### Manbun, always on

In Claude Code, `hooks/always-on.md` loads by itself when a session starts, except in projects that have code but no
screens. It holds the basics and tells the agent which skill or device guide to open. Claude Code may ask before it reads
the kit's folder: say yes. Say "stop manbun" to turn it off for the conversation.

In other agents, paste that page into your project's `AGENTS.md` and add a line that says where the kit's folder is.

## The skills

| Step | Skill | What it does |
|---|---|---|
| all | `marketing-website` | The conductor: brief, reference sites, one signature moment, then the skills below in order, then a browser check |
| 1 | `reference-sites` | Keeps your library of reference sites and picks ones that fit a brief |
| 1 | `look-outside` | Finds ideas in the real world (light, wind, dust, how a record slows down) and pitches a few live sketches for you to try before anything is built |
| 2 | `brand-first-design` | Researches a theme, palette and type for the product |
| 3 | `page-copy` | Headline, section copy, button and form text, as a draft for approval |
| 4 | `site-media` | Screenshots, hero image or video, share image, favicons, sounds, each with a licence line |
| 5 | `design-mockups` | Optional: draws two or three directions in Claude Design or Google Stitch for you to choose from before code |
| 5 | `conversion-blocks` | Pricing, FAQ, sign-up and contact forms, buy button, testimonials |
| 6 | `ui-builder` | Tokens, reusable components, every state, on the web and in native apps |
| 7 | `ui-interactions` | Picks motion by name from the 219 entries and builds it in your stack, with larger moving scenes to start from (dust in light, sun crossing a wall, water that ripples, a picture made of sand, a product that comes apart, things that swing, fall or turn in the hand) |
| 7 | `auditor` | Checks one page, one flow or a whole app in use and suggests changes with proof, or fixes them when asked: dead buttons, rows that vanish, lost clicks and typing, no undo, too much movement. 21 patterns with a before and an after, counted on real pages. Also for phone and desktop apps, with notes for 13 frameworks |
| 8 | `a11y-audit` | Keyboard, names, contrast, zoom, motion, mapped to WCAG 2.2. One method for websites, phone apps and desktop apps, with a guide for each |
| 9 | `page-speed` | Measures loading, fixes the heaviest things, shows before and after |
| 10 | `rank-and-cite` | Makes the page easy for Google and AI answer engines to find and quote; sets up Search Console, and Cloudflare's visit counter on Cloudflare sites |
| 11 | `privacy-analytics` | Whether and how to count visits with the least data |
| 11 | `gdpr-audit` | Scans for GDPR and cookie issues, reports, fixes only on your go |
| 11 | `legal-pages-de` | Drafts an imprint and privacy notice for a site run from Germany, for legal review |
| 13 | `site-launch` | Host, deploy, domain, HTTPS, checks on the live address |

None of them will say a site is compliant, accessible or award-winning. They say what was checked.

## What is here

| Folder | What it holds |
|---|---|
| `skills/` | The eighteen skills, one folder each |
| `skills/ui-interactions/library/` | The texts of the 219 interactions, the moving scenes and the looks, the list of all known interactions, and the known gaps in the demos |
| `hooks/`, `commands/` | Manbun: the always-on page and the command |
| `scripts/`, `tests/` | The scripts that build and check the kit, and its tests |

The demos are online: [all interactions](https://webdesignkit.pranavraut.dev/interactions), [the moving scenes and looks](https://webdesignkit.pranavraut.dev/effects). An agent
needs the internet to open one.

Entries are tagged `official` (documented by a platform such as Material, Apple or the web platform), `standard` (widely
used, no single owner) or `award` (the kind seen on sites featured on Awwwards; this project is not featured there and is
not connected to it). All are still marked `draft`: the feel of each demo has not had a final review.

## Add or change an entry

Follow [SPEC.md](skills/ui-interactions/library/SPEC.md), then check the entry and rebuild the list the skill reads:

```bash
python3 scripts/check_entries.py
node scripts/build_skill.ts
```

Found a fault? [Open an issue](https://github.com/Pranavraut033/web-design-kit/issues). Changes are listed in
[CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE), by Pranav Raut. You may use, change and share it, also in paid work, as long as the licence text stays with it.

The same goes for the code of the demos online. This part belongs to others and keeps its own licence:

| Part | From | Licence |
|---|---|---|
| `skills/gdpr-audit/data` | [Open Cookie Database](https://github.com/jkwakman/Open-Cookie-Database) | Apache-2.0 |

Some demos online use libraries with their own licences: Three.js (MIT), Rapier (Apache-2.0), Google's Material Web (Apache-2.0) and
[Paper Shaders](https://github.com/paper-design/shaders) (Apache-2.0).

Company names in the entries belong to their owners.
