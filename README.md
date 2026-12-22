# UI interactions

A collection of 145 UI interactions (microinteractions), by Pranav Raut. Each one has an agreed
name, a short written entry with its numbers, and a demo you can press, drag and hover. The same
folder is also a skill that lets a coding agent pick and build them by name.

## What is here

| Folder | What it holds |
|---|---|
| `entries/<id>/` | `entry.md` (what it is, when to use it, numbers, reduced-motion version) and `demo.html` (one self-contained file) |
| `index.html` | The showcase page with every demo, built from the entries |
| `skills/ui-interactions/` | The agent skill: `SKILL.md`, a catalogue of all entries and the motion rules |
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

## Use it as an agent skill

The skill reads entries from this repository, so keep the clone.

**Claude Code, as a plugin:**

```
/plugin marketplace add Pranavraut033/ui-interactions
/plugin install ui-interactions@ui-interactions
```

**Claude Code or any agent that reads skill folders, by link:**

```bash
git clone https://github.com/Pranavraut033/ui-interactions.git
ln -s "$PWD/ui-interactions/skills/ui-interactions" ~/.claude/skills/ui-interactions
```

For other agents, point them at `skills/ui-interactions/SKILL.md`.

## Add or change an entry

1. Follow `SPEC.md` for the entry and demo format.
2. Check: `python3 tools/check_entries.py`
3. Rebuild the page and the skill catalogue: `python3 tools/build_index.py` and `python3 tools/build_skill.py`

All entries are still marked `draft`: the numbers come from the listed sources where there is
one, and the feel of each demo has not had a final review.

## Licence

No licence has been chosen yet, so all rights are reserved for now. The file
`vendor/material-web.js` is Google's and is under Apache-2.0 (`vendor/LICENSE-material-web.txt`).
