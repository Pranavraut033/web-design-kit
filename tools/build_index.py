#!/usr/bin/env python3
"""Write index.html from site/template.html: every entry's demo live, in tabs by group plus "All".

Run after adding an entry:  python3 tools/build_index.py
Groups come from the headings of research/master-list.md. Styles and behaviour live in site/site.css and site/site.js.
ponytail: one page, so plain placeholders instead of a site generator. Move to Eleventy or Astro when there are several pages.
"""
import html
import json
import re
from collections import Counter
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent

# Owner settings. Leave a value empty until it is known; the page copes.
AUTHOR = "Pranav Raut"
DONATE_URL = "https://github.com/sponsors/Pranavraut033"    # e.g. a Ko-fi, GitHub Sponsors or PayPal link
SITE_URL = ""      # public address once deployed, e.g. https://example.com/ (adds canonical and og:url)
LEGAL_PAGES = [("Privacy", "privacy.html"), ("Imprint", "imprint.html")]  # linked only if the file exists

TIER_LABEL = {"award": "awwwards-style"}  # shown instead of the raw tier value

# Where an interaction comes from, worked out from its source links. First match wins per link.
ORIGINS = [
    ("m3.material.io", "Material 3"), ("m2.material.io", "Material 2"), ("material.io", "Material"),
    ("material-components", "Material 3"), ("developer.android.com", "Android"),
    ("developer.apple.com", "Apple"), ("learn.microsoft.com", "Microsoft Fluent"),
    ("developer.mozilla.org", "Web platform"), ("web.dev", "Web platform"), ("w3.org", "Web platform"),
    ("developer.chrome.com", "Web platform"), ("nngroup.com", "Research"),
]


def origins(sources):
    out = []
    for u in sources:
        label = next((name for key, name in ORIGINS if key in u), "Community")
        if label not in out:
            out.append(label)
    return out or ["Community"]


def master_sections():
    """Group order and membership, read from the master list's headings."""
    out, cur = [], None
    for line in (ROOT / "research" / "master-list.md").read_text().splitlines():
        if line.startswith("## "):
            cur = (line[3:].strip(), [])
            out.append(cur)
        elif cur and (m := re.match(r"\| ([a-z0-9-]+) \| ", line)):
            cur[1].append(m.group(1))
    return out


def read_entry(folder):
    text = (folder / "entry.md").read_text()

    def field(key):
        m = re.search(rf"^{key}:\s*(.+)$", text, re.M)
        return m.group(1).strip() if m else ""

    body = text.split("\n## ", 2)[1].split("\n", 1)[1].strip()  # text under the first heading
    first = re.split(r"(?<=[.!?])\s", body.replace("\n", " "), maxsplit=1)[0]
    sources = [s for s in re.split(r",\s+(?=https://)", field("sources")) if s.startswith("https://")]
    return {"id": folder.name, "name": field("name"), "tier": field("tier"), "what": first,
            "sources": sources, "origins": origins(sources)}


def card(e, n):
    i, name, what = html.escape(e["id"]), html.escape(e["name"]), html.escape(e["what"])
    if e["sources"]:
        links = " ".join(
            f'<a href="{html.escape(u)}" target="_blank" rel="noopener noreferrer">'
            f'{html.escape(urlparse(u).netloc.removeprefix("www."))}</a>' for u in e["sources"])
        src = f'<span class="src"><span>Source</span> {links}</span>'
    else:
        src = '<span class="src none">No source yet</span>'
    chips = "".join(f'<span class="badge origin">{html.escape(o)}</span>' for o in e["origins"])
    return f"""      <article class="sheet" id="{i}">
        <header><span class="no">{n:03d}</span><h3>{name}</h3><span class="badge">{TIER_LABEL.get(e['tier'], html.escape(e['tier']))}</span></header>
        <div class="from">{chips}</div>
        <p>{what}</p>
        <iframe data-src="entries/{i}/demo.html?v={int((ROOT / "entries" / e["id"] / "demo.html").stat().st_mtime)}" title="{name} demo"></iframe>
        <footer><a class="open" href="entries/{i}/demo.html" aria-label="Open {name} demo on its own">Open demo</a>{src}</footer>
      </article>"""


def slug(t):
    return re.sub(r"[^a-z]+", "-", t.lower()).strip("-")


def main():
    entries = {}
    for f in sorted((ROOT / "entries").iterdir()):
        if (f / "entry.md").exists() and (f / "demo.html").exists():
            try:
                entries[f.name] = read_entry(f)
            except (IndexError, AttributeError):  # half-written entry
                print(f"skipped {f.name}: entry.md not readable")
    groups = [(t, [entries.pop(i) for i in ids if i in entries]) for t, ids in master_sections()]
    if entries:
        groups.append(("More", list(entries.values())))
    groups = [g for g in groups if g[1]]
    flat = [e for _, es in groups for e in es]
    total = len(flat)

    tabs = [f'      <button type="button" data-tab="all" aria-pressed="true">All <span>{total}</span></button>']
    tabs += [f'      <button type="button" data-tab="{slug(t)}" aria-pressed="false">{html.escape(t)} <span>{len(es)}</span></button>'
             for t, es in groups]
    n, sections = 0, []
    for t, es in groups:
        cards = []
        for e in es:
            n += 1
            cards.append(card(e, n))
        sections.append(f"""  <section data-section="{slug(t)}" aria-labelledby="g-{slug(t)}">
    <h2 class="label" id="g-{slug(t)}">{html.escape(t)}</h2>
    <div class="grid">
{chr(10).join(cards)}
    </div>
  </section>""")

    counts = Counter(o for e in flat for o in e["origins"])
    named = [f"{c} from {o}" for o, c in counts.most_common() if o != "Community"]
    origin_sentence = ("Each sheet is labelled with who documents it. Right now " + ", ".join(named[:-1])
                       + f" and {named[-1]}; one interaction can have several labels.") if len(named) > 1 else ""

    title = f"{total} UI interactions with live demos | {AUTHOR}"
    description = (f"A free reference of {total} UI interactions and microinteractions from iOS, Android, Material "
                   "and the web. Each has a name, a plain description and a live demo.")
    jsonld = {
        "@context": "https://schema.org", "@type": "CollectionPage", "name": title, "description": description,
        "inLanguage": "en", "dateModified": date.today().isoformat(),
        "author": {"@type": "Person", "name": AUTHOR},
        "mainEntity": {"@type": "ItemList", "numberOfItems": total, "itemListElement": [
            {"@type": "ListItem", "position": k, "name": e["name"],
             **({"url": f"{SITE_URL}#{e['id']}"} if SITE_URL else {})} for k, e in enumerate(flat, 1)]},
    }
    if SITE_URL:
        jsonld["url"] = SITE_URL
    donate_block = (f'<a class="btn primary" href="{html.escape(DONATE_URL)}" target="_blank" rel="noopener noreferrer">Sponsor on GitHub</a>'
                    if DONATE_URL else '<span class="badge">Donation link coming soon</span>')
    legal = "".join(f'<a href="{p}">{n}</a>' for n, p in LEGAL_PAGES if (ROOT / p).exists())
    today = date.today()
    fill = {
        "TITLE": html.escape(title), "DESCRIPTION": html.escape(description), "AUTHOR": html.escape(AUTHOR),
        "CANONICAL": (f'<link rel="canonical" href="{SITE_URL}">\n<meta property="og:url" content="{SITE_URL}">\n' if SITE_URL else ""),
        "JSONLD": json.dumps(jsonld, ensure_ascii=False).replace("</", "<\\/"),
        "TOTAL": str(total), "GROUPS": str(len(groups)), "SOURCED": str(sum(bool(e["sources"]) for e in flat)),
        "UPDATED": f"{today.day} {today:%b %Y}", "YEAR": str(today.year),
        "TABS": "\n".join(tabs), "SECTIONS": "\n".join(sections), "ORIGIN_SENTENCE": html.escape(origin_sentence),
        "DONATE_HREF": html.escape(DONATE_URL) if DONATE_URL else "#support",
        "DONATE_ATTRS": ' target="_blank" rel="noopener noreferrer"' if DONATE_URL else "",
        "MARQUEE": "".join(f"<span>{html.escape(e['name'])}</span>" for e in flat[::7]),
        "BUILD": str(int((ROOT / "site" / "site.js").stat().st_mtime + (ROOT / "site" / "site.css").stat().st_mtime)),  # cache buster
        "DONATE_BLOCK": donate_block, "LEGAL_LINKS": f"<span>{legal}</span>" if legal else "",
    }
    page = (ROOT / "site" / "template.html").read_text()
    page = re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: fill[m.group(1)], page)
    (ROOT / "index.html").write_text(page)
    print(f"index.html: {total} entries in {len(groups)} groups, {fill['SOURCED']} with a source")
    if not DONATE_URL:
        print("note: DONATE_URL is empty, the donate button only scrolls to the support box")
    if not SITE_URL:
        print("note: SITE_URL is empty, no canonical link or og:url written")


if __name__ == "__main__":
    main()
