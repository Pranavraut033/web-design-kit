#!/usr/bin/env python3
"""Write index.html (headline, search, group tabs and every entry's demo live) from site/template.html
and about.html (facts, how to read a sheet, the skill, questions) from site/about.html."""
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
AUTHOR_URL = "https://www.pranavraut.dev/"
AUTHOR_GITHUB = "https://github.com/Pranavraut033"
SITE_NAME = "Web Design Kit"  # the gallery inside it is called "UI Interactions"
DONATE_URL = "https://github.com/sponsors/Pranavraut033"    # e.g. a Ko-fi, GitHub Sponsors or PayPal link
SITE_URL = "https://webdesignkit.pranavraut.dev/"      # public address (adds canonical, og:url, share image, sitemap)
LEGAL_PAGES = [("Privacy", "privacy.html"), ("Imprint", "imprint.html")]  # imprint.html is not in the repository; build_site.py refuses to publish without it

SHORT = 70         # a first sentence shorter than this does not explain an interaction, so the card adds the next
STARTED = [("originated", "Originally from"), ("popularised", "Made popular by")]  # entry.md key and its badge label
TIER_LABEL = {"award": "awwwards-style", "product": "from products"}  # shown instead of the raw tier value

# Where an interaction comes from, worked out from its source links. First match wins per link.
ORIGINS = [
    ("m3.material.io", "Material 3"), ("m2.material.io", "Material 2"), ("material.io", "Material"),
    ("material-components", "Material 3"), ("developer.android.com", "Android"),
    ("developer.apple.com", "Apple"), ("support.apple.com", "Apple"),
    ("fluent2.microsoft.design", "Microsoft Fluent"), ("learn.microsoft.com", "Microsoft"),
    ("developer.mozilla.org", "Web platform"), ("web.dev", "Web platform"), ("w3.org", "Web platform"),
    ("developer.chrome.com", "Web platform"), ("nngroup.com", "Nielsen Norman Group"),
]


def origins(sources):
    out = []
    for u in sources:
        label = next((name for key, name in ORIGINS if key in u), "Community")
        if label not in out:
            out.append(label)
    return out or ["Community"]


# Brand colours for the origin badges: name -> [colour, page it was read on]. A name without one gets a neutral badge.
BRANDS = json.loads((ROOT / "tools" / "brand-colours.json").read_text())


def ink(colour):
    """White text on the brand colour if it is readable (4.5:1), else near-black."""
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
           for c in (int(colour[i:i + 2], 16) / 255 for i in (1, 3, 5))]
    white = 1.05 / (0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2] + 0.05)
    return "#fff" if white >= 4.5 else "#111"


def tag(label, items):
    """A two-part badge, quiet label then name on its own colour. More names follow as whole pills, so the row can wrap."""
    out = []
    for name, url in items:
        colour = BRANDS.get(name, [None])[0]
        style = f' style="--c:{colour};--ink:{ink(colour)}"' if colour else ""
        text = html.escape(name)
        out.append(f'<a{style} href="{html.escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="{label} {text}, open the proof">{text}</a>'
                   if url else f"<b{style}>{text}</b>")
    pills = "".join(f'<span class="tag">{o}</span>' for o in out[1:])
    return f'<div class="from"><span class="tag"><span>{label}</span>{out[0]}</span>{pills}</div>'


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
    sentences = re.split(r"(?<=[.!?])\s+", body.split("\n\n")[0].replace("\n", " "))
    first = sentences.pop(0)
    while len(first) < SHORT and sentences:
        first += " " + sentences.pop(0)
    def section(title):  # whole text under one "## " heading, on one line
        m = re.search(rf"^## {title}\n+(.*?)(?=\n## |\Z)", text, re.M | re.S)
        return " ".join(m.group(1).split()) if m else ""

    sources = [s for s in re.split(r",\s+(?=https://)", field("sources")) if s.startswith("https://")]
    first_by = [(label, *field(key).split("=", 1)) for key, label in STARTED if "=" in field(key)]
    return {"id": folder.name, "first": first_by, "name": field("name"), "tier": field("tier"), "what": first, "also": field("also_called"),
            "sources": sources, "origins": [o for o in origins(sources) if o != "Community"],
            "use": section("When to use"), "avoid": section("When not to use")}


SEARCH_WORDS = json.loads((ROOT / "tools/search-words.json").read_text())   # entry id: words people type for it


def card(e, n, group):
    # data-q is what the gallery search looks through: name, other names, description, origins, brands, tier and group.
    # data-k holds related everyday words that are not printed on the card.
    q = html.escape(" ".join([e["name"], e["also"], e["what"], *e["origins"], *(b for _, b, _ in e["first"]), TIER_LABEL.get(e["tier"], e["tier"]), group]).lower())
    i, name, what = html.escape(e["id"]), html.escape(e["name"]), html.escape(e["what"])
    if e["sources"]:
        hosts = [urlparse(u).netloc.removeprefix("www.") for u in e["sources"]]
        links = " ".join(  # two pages on one site are numbered, so their links can be told apart
            f'<a href="{html.escape(u)}" target="_blank" rel="noopener noreferrer">'
            f'{html.escape(h)}{f" ({hosts[:k + 1].count(h)})" if hosts.count(h) > 1 else ""}</a>' for k, (u, h) in enumerate(zip(e["sources"], hosts)))
        src = f'<span class="src"><span>Source</span> {links}</span>'
    else:
        src = '<span class="src none">No source yet</span>'
    chips = "".join(tag(label, [(who, url)]) for label, who, url in e["first"])
    # Whoever started it is not named a second time for documenting it (Material Design covers Material 2 and 3).
    who = {w.split()[0].replace("Windows", "Microsoft") for _, w, _ in e["first"]}
    docs = [(o, "") for o in e["origins"] if o.split()[0] not in who]
    if docs:
        chips += tag("Documented by", docs)
    chips = chips or '<div class="from"><span class="tag common"><b>Common pattern</b></span></div>'
    demo = ROOT / "entries" / e["id"] / "demo.html"
    # A demo with nothing to focus would be an invisible Tab stop.
    still = "" if re.search(r"<(button|a |input|select|textarea|summary|md-)|tabindex|tabIndex|contenteditable|createElement\(.button", demo.read_text()) else ' tabindex="-1"'
    return f"""      <article class="sheet" id="{i}" data-q="{q}" data-k="{html.escape(SEARCH_WORDS.get(e["id"], ""))}">
        <header><span class="no">{n:03d}</span><h3>{name}</h3><span class="badge">{TIER_LABEL.get(e['tier'], html.escape(e['tier']))}</span></header>
        {chips}
        <p>{what}</p>
        <div class="demo"><iframe data-src="entries/{i}/demo.html?v={int(demo.stat().st_mtime)}" title="{name} demo"{still}></iframe></div>
        <details class="fit"><summary>Best for, not for</summary>
          <dl><dt>Best for</dt><dd>{html.escape(e["use"])}</dd><dt>Not for</dt><dd>{html.escape(e["avoid"])}</dd></dl>
        </details>
        <footer><a class="open" href="entries/{i}/demo.html" aria-label="Open demo: {name}, on its own">Open demo</a>{src}</footer>
      </article>"""


def slug(t):
    return re.sub(r"[^a-z]+", "-", t.lower()).strip("-")


# The same one-line prompt given twice to the same model. Pictures: site/compare/<name>-without.jpg and -with.jpg.
# Every pair is a real, unedited first screen; the pages are kept in research/skill-test-2026-12-25/.
COMPARE = [
    ("Book club app", "pagewell", "Make me a landing page for Pagewell, an app that helps book clubs pick the next book, vote on it and agree a date to meet. It is free. The button should get people to start a club."),
    ("Cloud bill tool", "stackpilot", "Make me a landing page for Stackpilot, a tool that watches your cloud bill and tells developers in Slack which change made it go up. 29 USD a month, 14 day trial. The button should start the trial."),
    ("Habit tracker", "evenly", "Make me the dashboard screen of a habit tracking web app called Evenly: today's habits to tick off, streaks, and how the last month went. Use sample data and make it work."),
]


# The install box on the home page. Set KIT_PUBLIC to True on the day the repository opens; until then the page says so.
KIT_REPO = "Pranavraut033/web-design-kit"
KIT_PUBLIC = True
INSTALL_PROMPT = f"""Install Web Design Kit for me. It is a set of design skills for coding agents: https://github.com/{KIT_REPO}

If you are Claude Code, run these two commands:
claude plugin marketplace add {KIT_REPO}
claude plugin install web-design-kit@web-design-kit

If you are another agent, clone the repository into a folder I will keep, then link every folder inside its skills folder into the place you load skills from. Keep the clone: one skill reads its demos from it.

Change nothing else. When you are done, list the skills you can see and tell me if I need to restart you."""


def compare():
    picks = "".join(f'<label><input type="radio" name="pick" id="pick-{k}"{" checked" if k == 1 else ""}>{label}</label>' for k, (label, _, _) in enumerate(COMPARE, 1))
    pairs = []
    for k, (label, name, prompt) in enumerate(COMPARE, 1):
        lazy = "" if k == 1 else ' loading="lazy"'
        figure = lambda side, cap: (f'<figure><figcaption>{cap}</figcaption><img src="site/compare/{name}-{side}.jpg" width="1440" height="900"{lazy} '
                                    f'alt="{label}, first screen {cap.lower()}"></figure>')
        pairs.append(f'<div class="pair"><p>The prompt: <q>{html.escape(prompt)}</q></p><div>{figure("without", "Without the kit")}{figure("with", "With the kit")}</div></div>')
    return (f'<fieldset class="picks"><legend class="sr">Example</legend>{picks}</fieldset>\n' + "\n".join(pairs)
            + '\n<p class="note">Both sides built by Claude Sonnet 5.6 and shown as they came out. Both also got the same rules about files and fonts. The products are made up; any match with a real name is chance.</p>')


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
            cards.append(card(e, n, t))
        sections.append(f"""  <section data-section="{slug(t)}" aria-labelledby="g-{slug(t)}">
    <h2 class="label" id="g-{slug(t)}">{html.escape(t)}</h2>
    <div class="grid">
{chr(10).join(cards)}
    </div>
  </section>""")

    counts = Counter(o for e in flat for o in e["origins"])
    named = [f"{c} from {o}" for o, c in counts.most_common()]
    origin_sentence = ("Each sheet is labelled with who documents it. Counted by source link, that is " + ", ".join(named[:-1])
                       + f" and {named[-1]}; one interaction can have several labels.") if len(named) > 1 else ""

    title = f"Stop your agent from making generic UI | {SITE_NAME}"
    description = ("Sixteen skills that give a coding agent the work a design team does, from brand to final check. "
                   f"Includes {total} UI interactions with live demos.")
    a_title = f"About {SITE_NAME} | {AUTHOR}"
    a_description = ("Why coding agents make generic UI, what each skill in Web Design Kit does about it, "
                     f"and where the {total} UI interactions come from.")
    a_url = SITE_URL + "about" if SITE_URL else ""
    h_title = f"How {SITE_NAME} was built with a team of agents | {AUTHOR}"
    h_description = (f"{total} interactions, 220 agents and about 8 hours of work: how each demo is made, "
                     "what went wrong, and how the kit was tested.")
    h_url = SITE_URL + "how-it-was-built" if SITE_URL else ""
    # The day the content last changed, not the day of the build.
    content = [*(ROOT / "entries").glob("*/*.*"), ROOT / "site/template.html", ROOT / "site/about.html", ROOT / "site/how.html"]
    today = date.fromtimestamp(max(f.stat().st_mtime for f in content))
    base = {"@context": "https://schema.org", "inLanguage": "en", "dateModified": today.isoformat(),
            "author": {"@type": "Person", "name": AUTHOR, "url": AUTHOR_URL, "sameAs": [AUTHOR_GITHUB]}}
    # The WebSite block tells Google which site name to show in results.
    site = {"@context": "https://schema.org", "@type": "WebSite", "name": SITE_NAME, "alternateName": "UI Interactions", "url": SITE_URL}
    jsonld = {**base, "@type": "CollectionPage", "name": title, "description": description, **({"url": SITE_URL} if SITE_URL else {}),
              "mainEntity": {"@type": "ItemList", "numberOfItems": total, "itemListElement": [
                  {"@type": "ListItem", "position": k, "name": e["name"],
                   **({"url": f"{SITE_URL}#{e['id']}"} if SITE_URL else {})} for k, e in enumerate(flat, 1)]}}
    a_jsonld = {**base, "@type": "AboutPage", "name": a_title, "description": a_description, **({"url": a_url} if a_url else {})}
    h_jsonld = {**base, "@type": "Article", "headline": f"How {SITE_NAME} was built", "description": h_description, **({"url": h_url} if h_url else {})}
    dump = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    share = (f'<meta property="og:image" content="{SITE_URL}site/share.png">\n<meta property="og:image:width" content="1200">\n'
             f'<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Stop your agent from making generic UI.">\n'
             f'<meta property="og:site_name" content="{SITE_NAME}">\n<meta name="robots" content="max-image-preview:large">\n<meta name="twitter:card" content="summary_large_image">\n')
    canon = lambda url: (f'<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">\n{share}' if url
                         else '<meta name="twitter:card" content="summary">\n')
    donate_block = (f'<a class="btn primary" href="{html.escape(DONATE_URL)}" target="_blank" rel="noopener noreferrer">Sponsor on GitHub</a>'
                    if DONATE_URL else '<span class="badge">Donation link coming soon</span>')
    legal = " ".join(f'<a href="{p}">{n}</a>' for n, p in LEGAL_PAGES)
    fill = {
        "TITLE": html.escape(title), "DESCRIPTION": html.escape(description), "AUTHOR": html.escape(AUTHOR),
        "CANONICAL": canon(SITE_URL), "JSONLD": dump([site, jsonld]),
        "A_TITLE": html.escape(a_title), "A_DESCRIPTION": html.escape(a_description), "A_CANONICAL": canon(a_url), "A_JSONLD": dump(a_jsonld),
        "H_TITLE": html.escape(h_title), "H_DESCRIPTION": html.escape(h_description), "H_CANONICAL": canon(h_url), "H_JSONLD": dump(h_jsonld),
        "TOTAL": str(total), "SITE_NAME": SITE_NAME, "SKILLS": str(len(list((ROOT / "skills").glob("*/SKILL.md")))), "COMPARE": compare(), "KIT_REPO": KIT_REPO, "INSTALL_PROMPT": html.escape(INSTALL_PROMPT),
        "KIT_NOTE": "" if KIT_PUBLIC else "<p class=\"soon\">The kit is not public yet, so this will not work until its repository opens.</p>\n        ", "GROUPS": str(len(groups)), "SOURCED": str(sum(bool(e["sources"]) for e in flat)),
        "UPDATED": f"{today.day} {today:%b %Y}", "YEAR": str(today.year),
        "TABS": "\n".join(tabs), "SECTIONS": "\n".join(sections), "ORIGIN_SENTENCE": html.escape(origin_sentence),
        "DONATE_HREF": html.escape(DONATE_URL) if DONATE_URL else "#support",
        "DONATE_ATTRS": ' target="_blank" rel="noopener noreferrer"' if DONATE_URL else "",
        "BUILD": str(int(sum((ROOT / "site" / f).stat().st_mtime for f in ("site.js", "site.css")))),  # cache buster
        "DONATE_BLOCK": donate_block, "LEGAL_LINKS": f"<span>{legal}</span>" if legal else "",
    }
    for template, out in (("template.html", "index.html"), ("about.html", "about.html"), ("how.html", "how-it-was-built.html")):
        page = (ROOT / "site" / template).read_text()
        (ROOT / out).write_text(re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: fill[m.group(1)], page))
    print(f"index.html, about.html and how-it-was-built.html: {total} entries in {len(groups)} groups, {fill['SOURCED']} with a source")
    if not DONATE_URL:
        print("note: DONATE_URL is empty, the donate button only scrolls to the support box")
    if not SITE_URL:
        print("note: SITE_URL is empty, no canonical link or og:url written")


if __name__ == "__main__":
    main()
