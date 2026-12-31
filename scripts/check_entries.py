#!/usr/bin/env python3
"""Check entries against SPEC.md.

    python3 scripts/check_entries.py            # every folder in entries/
    python3 scripts/check_entries.py ripple ... # only these ids

Prints one PASS or FAIL line per entry; exits 1 if any fail.
Text checks only. The demos live with the website, which checks them there.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "skills/ui-interactions/library/entries"
KEYS = ["id", "name", "also_called", "tier", "sources", "component",
        "behaviour", "motion", "driver", "platform", "status"]
ALLOWED = {
    "tier": {"official", "standard", "award", "product"},
    "driver": {"self-playing", "state-transition", "gesture-tracked", "scrubbed"},
    "status": {"draft", "verified"},
}
PLATFORMS = {"android", "ios", "web", "desktop", "any"}
HEADINGS = ["## What it does", "## When to use", "## When not to use",
            "## Numbers", "## Reduced motion"]

def check(entry_id):
    errs = []
    folder = ROOT / entry_id
    md = folder / "entry.md"
    if not md.is_file():
        return ["entry.md missing"]

    text = md.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not m:
        return ["entry.md has no front matter between --- lines"]
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    for k in KEYS:
        if not meta.get(k):
            errs.append(f"front matter: {k} missing or empty")
    if meta.get("id") and meta["id"] != entry_id:
        errs.append(f"id '{meta['id']}' differs from folder name")
    for k, ok in ALLOWED.items():
        if meta.get(k) and meta[k] not in ok:
            errs.append(f"{k} '{meta[k]}' not one of {sorted(ok)}")
    plats = {p.strip() for p in meta.get("platform", "").split(",") if p.strip()}
    if plats - PLATFORMS:
        errs.append(f"platform has unknown values {sorted(plats - PLATFORMS)}")
    src = meta.get("sources", "")
    if src and src != "unverified" and not all(
            s.strip().startswith("https://") for s in src.split(",")):
        errs.append("sources must be https URLs or 'unverified'")
    started = [k for k in ("originated", "popularised") if k in meta]
    for k in started:
        if not re.fullmatch(r"[^=,]+=https://\S+", meta[k]):
            errs.append(f"{k} must be one 'Name=https://proof-page'")
    if len(started) > 1:
        errs.append("use originated or popularised, not both")
    if meta.get("tier") == "product" and not started:
        errs.append("tier 'product' needs originated or popularised")
    if "seen_in" in meta:
        errs.append("seen_in is no longer used: being seen somewhere is not where it started")
    body = m.group(2)
    for h in HEADINGS:
        if not re.search(rf"^{re.escape(h)}\s*$", body, re.M):
            errs.append(f"body: heading '{h}' missing")
    return errs


def main():
    ids = sys.argv[1:] or sorted(p.name for p in ROOT.iterdir() if p.is_dir())
    failed = 0
    for entry_id in ids:
        errs = check(entry_id)
        if errs:
            failed += 1
            print(f"FAIL {entry_id}")
            for e in errs:
                print(f"     - {e}")
        else:
            print(f"PASS {entry_id}")
    print(f"{len(ids) - failed}/{len(ids)} passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
