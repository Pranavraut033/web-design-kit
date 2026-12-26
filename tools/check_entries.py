#!/usr/bin/env python3
"""Check entries against SPEC.md.

    python3 tools/check_entries.py            # every folder in entries/
    python3 tools/check_entries.py ripple ... # only these ids

Prints one PASS or FAIL line per entry; exits 1 if any fail.
ponytail: text checks only. It cannot tell whether a demo looks or feels right;
that is checked by opening it in a browser.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "entries"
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

# The page's Easter eggs (end of site/site.js) watch these demos from outside. Change a text here and there together.
EGGS = {
    "slide-to-confirm": ['id="track"', "track.classList.add('done')"],
    "hold-to-confirm": ['id="label"', "label.textContent = 'Deleted'"],
    "dust-delete": ['id="status"', "'All deleted'"],
    "completion-easter-egg": ['id="cat"'],
    "edit-mode-jiggle": ['id="phone"', "phone.classList.toggle('editing'", "'slot'"],
    "applause-button": ['id="status"', "'You gave ' + count + ' of ' + MAX_CLAPS", "MAX_CLAPS = 50"],
    "wheel-picker": ['id="out"', "'Alarm ' + pad("],
}


def check(entry_id):
    errs = []
    folder = ROOT / entry_id
    md, html = folder / "entry.md", folder / "demo.html"
    if not md.is_file():
        errs.append("entry.md missing")
    if not html.is_file():
        errs.append("demo.html missing")
    if errs:
        return errs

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

    demo = html.read_text(encoding="utf-8")
    if not demo.lstrip().startswith("<!-- ponytail:"):
        errs.append("demo: first line must be <!-- ponytail: ... -->")
    if re.search(r"https?://(?!www\.w3\.org/)", demo):
        errs.append("demo: contains a URL (must load nothing)")
    # The one allowed external file: the local Material Web bundle, for Material entries (see SPEC.md).
    vendored = demo.replace('<script type="module" src="../../vendor/material-web.js"></script>', "")
    if re.search(r"<script[^>]*\ssrc=|@import|<link[^>]*\shref=", vendored, re.I):
        errs.append("demo: loads an external file")
    if re.search(r"touchstart|touchmove|touchend|mousedown|mouseup|mousemove", demo):
        errs.append("demo: uses touch/mouse events (pointer events only)")
    for text in EGGS.get(entry_id, []):
        if text not in demo:
            errs.append(f"demo: {text} is gone, so its Easter egg in site/site.js no longer works")
    if "prefers-reduced-motion" not in demo:
        errs.append("demo: no prefers-reduced-motion handling")
    if "prefers-color-scheme" not in demo:
        errs.append("demo: no prefers-color-scheme (dark mode) handling")
    if 'class="hint"' not in demo:
        errs.append("demo: no .hint line")
    if "console." in demo:
        errs.append("demo: console output left in")
    # A Material Web control handles its own input and motion, so the hand-written rules do not apply to it.
    library = "vendor/material-web.js" in demo and re.search(r"<md-[a-z-]+", demo)
    if not library and meta.get("driver") != "self-playing" and not re.search(
            r"pointer(down|up|move|enter|leave|cancel)|:hover|:active", demo):
        errs.append("demo: no pointer events or :hover/:active")
    if meta.get("driver") == "gesture-tracked":
        if not library and "requestAnimationFrame" not in demo:
            errs.append("demo: gesture-tracked but no requestAnimationFrame loop")
        if "touch-action" not in demo:
            errs.append("demo: gesture-tracked but no touch-action")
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
