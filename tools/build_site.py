#!/usr/bin/env python3
"""Write dist/: only the files that go online. Refuses to finish while something unfit to publish is in it.
Run tools/build_index.py first. Legal pages are picked up from the repo root once they exist there."""
import re
import shutil
import sys
from html import escape
from build_index import LEGAL_PAGES, ROOT, SITE_NAME, SITE_URL, read_entry

DIST = ROOT / "dist"
FILES = ["index.html", "about.html", "how-it-was-built.html", "site/site.css", "site/site.js", "site/favicon.svg", "site/share.png"]
FILES += sorted(str(p.relative_to(ROOT)) for p in (ROOT / "site/compare").glob("*.jpg"))
GOOGLE = "google658aa5d76adc1c75"  # Search Console ownership file; must stay online
CF_TOKEN = "5ded706c02b84825b2edd5e02b144238"  # Cloudflare Web Analytics site token (public, from its code snippet)
LEGAL = [p for _, p in LEGAL_PAGES] + ["datenschutz.html", "impressum.html"]

# Demos sit in frames on our own pages, so framing is allowed for this site only.
HEADERS = """/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), camera=(), microphone=()
  Content-Security-Policy: frame-ancestors 'self'
  Strict-Transport-Security: max-age=300

https://ui-interactions.pages.dev/*
  X-Robots-Tag: noindex

https://:version.ui-interactions.pages.dev/*
  X-Robots-Tag: noindex
"""
NOT_FOUND = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Page not found | {SITE_NAME}</title>
<link rel="icon" href="/site/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site/site.css"></head>
<body><main class="wrap pagehead"><h1>Page not found</h1><p><a href="/">All interactions</a></p></main></body></html>
"""

# Counts visits. Only on the full pages: in the demos it would count every frame as a page view.
COUNTER = """<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "%s"}'></script>\n</body>"""

# Added to each demo when it is published: a tab icon, and links home for people who open a demo on its own.
ICON = '<link rel="icon" href="../../site/favicon.svg" type="image/svg+xml">\n</head>'
HOME = """<script>if (top === self) document.body.insertAdjacentHTML('afterbegin', '<div style="padding:12px;text-align:center;font:13px/2 system-ui,sans-serif">'
  + ['<a href="../../"', '<a href="../../privacy"', '<a href="../../imprint"'].map((a, i) => a + ' style="color:inherit;padding:0 8px">' + ['All interactions', 'Privacy', 'Imprint'][i] + '</a>').join(' ') + '</div>');</script>
</body>"""


def published(demo):
    """The demo as it goes online: working notes out, icon and links in."""
    text = re.sub(r"<!--\s*ponytail:.*?-->\n?", "", demo.read_text(), flags=re.S)
    assert text.count("</head>") == 1 and text.count("</body>") == 1, demo
    about = f'<meta name="description" content="{escape(read_entry(demo.parent)["what"])} Live demo.">\n' \
            f'<link rel="canonical" href="{SITE_URL}entries/{demo.parent.name}/demo">\n'
    text = text.replace("</title>", f": live demo | {SITE_NAME}</title>", 1)
    return text.replace("</head>", about + ICON).replace("</body>", HOME)


def problems():
    out = []
    if not SITE_URL:
        out.append("SITE_URL is empty in tools/build_index.py")
    if not CF_TOKEN:
        out.append("CF_TOKEN is empty, visits would not be counted")
    for p in LEGAL:
        if not (DIST / p).exists():
            out.append(f"{p} is missing")
    for f in DIST.rglob("*"):
        if f.suffix not in {".html", ".css", ".js", ".txt", ".xml"} or "vendor" in f.parts:
            continue
        text = f.read_text()
        for word in (r"\[NEEDS:", r"DRAFT: needs legal review", r"\{\{[A-Z_]+\}\}", r"localhost", r"ponytail", r"/Users/", r"/private/tmp"):
            if re.search(word, text):
                out.append(f"{f.relative_to(DIST)} contains {word}")
        if f.suffix == ".html":
            for ref in re.findall(r'(?:src|href)="([^"#]+)', text):
                if re.match(r"[a-z]+:", ref):
                    continue
                path = ref.split("?")[0].split("#")[0]
                target = DIST / path.lstrip("/") if path.startswith("/") else f.parent / path
                if not (target.exists() or target.with_suffix(".html").exists()):
                    out.append(f"{f.relative_to(DIST)} links to missing {ref}")
    return out


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    for name in FILES + [GOOGLE + ".html"] + [p for p in LEGAL if (ROOT / p).exists()]:
        (DIST / name).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / name, DIST / name)
    for folder in ("fonts", "vendor"):
        shutil.copytree(ROOT / folder, DIST / folder, ignore=shutil.ignore_patterns("README.md", ".DS_Store"))
    for demo in (ROOT / "entries").glob("*/demo.html"):
        (DIST / "entries" / demo.parent.name).mkdir(parents=True)
        (DIST / "entries" / demo.parent.name / "demo.html").write_text(published(demo))
    (DIST / "_headers").write_text(HEADERS)
    # Google checks the exact .html address, which Pages would otherwise redirect.
    (DIST / "_redirects").write_text(f"/{GOOGLE}.html /{GOOGLE} 200\n")
    (DIST / "404.html").write_text(NOT_FOUND)
    pages = ["", "about", "how-it-was-built"]
    (DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n")
    (DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + "".join(f"  <url><loc>{SITE_URL}{p}</loc></url>\n" for p in pages) + "</urlset>\n")
    # Cloudflare Pages serves about.html at /about and redirects the long form, so link to the short form directly.
    for page in DIST.glob("*.html"):
        text = page.read_text().replace('href="index.html"', 'href="./"')
        if page.name in FILES + LEGAL:
            text = text.replace("</body>", COUNTER % CF_TOKEN)
        page.write_text(re.sub(r'((?:href|src)="(?![a-z]+:)[^"?#]+)\.html(?=["?#])', r'\1', text))
    files = [f for f in DIST.rglob("*") if f.is_file()]
    print(f"dist/: {len(files)} files, {sum(f.stat().st_size for f in files) / 1e6:.1f} MB")
    bad = problems()
    for b in bad:
        print("NOT READY:", b)
    sys.exit(bool(bad))


if __name__ == "__main__":
    main()
