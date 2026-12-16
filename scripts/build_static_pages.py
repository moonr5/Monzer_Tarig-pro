"""Build the static, search-friendly pages from content/.

    python3 scripts/build_static_pages.py

Reads content/articles/*.md and content/cv.md and writes:
  public/articles/<slug>.html, public/articles/index.html, public/cv/index.html,
  public/sitemap.xml and src/data/articles.js (the list on the Writing page).

Content format: "key: value" lines (title, description, date), a line with "---",
then the body. In the body: "## " and "### " headings, "- " bullets, "1. " numbered
items, **bold**, *italic* and [text](url) links. Lines next to each other form one paragraph.
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://moonr5.github.io/Monzer_Tarig-pro"
NAME = "Monzer Tarig Abdalla"
PHOTO = SITE + "/monzer-tarig.png"

# Order on the Writing page; articles not listed here follow, by filename.
ORDER = [
    "enterprise-ai-delivery", "ai-agents-need-control-api", "multi-tenant-erp-architecture",
    "erp-for-indonesia", "why-i-built-dalama", "directing-ai-coding-agents",
    "document-ai-ledger-ocr", "iot-vehicle-telemetry-thesis", "siemens-legacy-iot",
    "autonomous-mobile-robot", "crm-audit-lessons", "executive-minutes-that-drive-decisions",
    "uu-pdp-for-saas", "iso-27001-27701-startups", "from-sudan-to-enterprise-ai",
]
# The app's own routes (/about, /work, ...) are left out of the sitemap: GitHub Pages
# serves them through 404.html, so they answer with HTTP 404 and Google won't index them.

NAV = ('<nav><div class="wrap"><a class="name" href="{up}">' + NAME + '</a>'
       '<a href="{up}about">About</a><a href="{up}cv/">Experience</a>'
       '<a href="{up}articles/">Writing</a><a href="{up}contact">Contact</a></div></nav>')

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="author" content="{name}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{ogtype}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{photo}">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="{up}articles/article.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
{nav}
<main class="wrap">{main}</main>
<footer><div class="wrap">© 2026 {name} · <a href="{up}">Portfolio</a> · <a href="{up}cv/">Experience</a> · <a href="{up}articles/">All articles</a> · <a href="https://www.linkedin.com/in/monzer-tarig-abdalla/">LinkedIn</a></div></footer>
</body>
</html>
"""


def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)", r"<em>\1</em>", text)
    return text


def to_html(body):
    out, para, items, kind = [], [], [], None

    def flush():
        nonlocal para, items, kind
        if para:
            out.append("<p>" + "<br>".join(inline(p) for p in para) + "</p>")
            para = []
        if items:
            out.append(f"<{kind}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{kind}>")
            items, kind = [], None

    for line in body.splitlines():
        s = line.strip()
        if not s:
            flush()
        elif s.startswith("### "):
            flush(); out.append(f"<h3>{inline(s[4:])}</h3>")
        elif s.startswith("## "):
            flush(); out.append(f"<h2>{inline(s[3:])}</h2>")
        elif s.startswith("- "):
            if para or kind == "ol": flush()
            kind = "ul"; items.append(s[2:])
        elif re.match(r"\d+\. ", s):
            if para or kind == "ul": flush()
            kind = "ol"; items.append(re.sub(r"^\d+\. ", "", s))
        else:
            if items: flush()
            para.append(s)
    flush()
    return "\n".join(out)


def read(path):
    head, body = path.read_text().split("\n---\n", 1)
    meta = dict(line.split(": ", 1) for line in head.splitlines() if ": " in line)
    return meta, body


def page(**kw):
    kw.setdefault("name", NAME)
    kw.setdefault("photo", PHOTO)
    kw["nav"] = NAV.format(up=kw["up"])
    for k in ("title", "desc"):
        kw[k] = html.escape(kw[k])
    return PAGE.format(**kw)


def person():
    return {"@type": "Person", "name": NAME, "url": SITE + "/"}


def main():
    pub = ROOT / "public"
    (pub / "articles").mkdir(parents=True, exist_ok=True)
    (pub / "cv").mkdir(parents=True, exist_ok=True)

    files = {p.stem: p for p in (ROOT / "content" / "articles").glob("*.md")}
    slugs = [s for s in ORDER if s in files] + sorted(s for s in files if s not in ORDER)
    articles = []
    for slug in slugs:
        meta, body = read(files[slug])
        url = f"{SITE}/articles/{slug}.html"
        ld = {"@context": "https://schema.org", "@type": "Article", "headline": meta["title"],
              "description": meta["description"], "datePublished": meta["date"], "url": url,
              "image": PHOTO, "author": person()}
        main_html = (
            f'<article><h1>{inline(meta["title"])}</h1>'
            f'<p class="meta">By <a href="../cv/">{NAME}</a> · {meta["date"]}</p>\n{to_html(body)}\n<hr>'
            f'<p class="meta"><strong>About the author.</strong> {NAME} is a technology delivery leader '
            'based in BSD City, Indonesia: Lead AI Engineer at Jasa AI, Strategic Project Manager at '
            'Stratcon Agara Global, and founder of DALAMA and Meridian Advisory Partners. '
            '<a href="../cv/">Full experience</a> · '
            '<a href="https://www.linkedin.com/in/monzer-tarig-abdalla/">LinkedIn</a>.</p></article>')
        (pub / "articles" / f"{slug}.html").write_text(page(
            title=f'{meta["title"]} – {NAME}', desc=meta["description"], url=url,
            ogtype="article", ld=json.dumps(ld), up="../", main=main_html))
        summary = re.sub(r"^" + re.escape(NAME) + r" (on|explains) ", "", meta["description"])
        articles.append({"slug": slug, "title": meta["title"],
                         "summary": summary[:1].upper() + summary[1:]})

    # Static list of every article.
    items = "".join(
        f'<div class="item"><a href="{a["slug"]}.html"><h3>{inline(a["title"])}</h3></a>'
        f'<p class="meta">{inline(a["summary"])}</p></div>' for a in articles)
    (pub / "articles" / "index.html").write_text(page(
        title=f"Articles by {NAME}",
        desc=f"Articles by {NAME} on enterprise AI, ERP, AI agents, cloud deployment, IoT, robotics and data protection.",
        url=f"{SITE}/articles/", ogtype="website", up="../",
        ld=json.dumps({"@context": "https://schema.org", "@type": "CollectionPage",
                       "name": f"Articles by {NAME}", "author": person()}),
        main=f'<h1>Articles by {NAME}</h1><div class="list">{items}</div>'))

    # Full experience page.
    meta, body = read(ROOT / "content" / "cv.md")
    ld = {"@context": "https://schema.org", "@type": "ProfilePage",
          "mainEntity": {**person(), "image": PHOTO, "jobTitle": "Lead AI Engineer",
                         "sameAs": ["https://www.linkedin.com/in/monzer-tarig-abdalla/",
                                    "https://www.researchgate.net/profile/Monzer-Abdalla-2",
                                    "https://github.com/moonr5"]}}
    (pub / "cv" / "index.html").write_text(page(
        title=meta["title"], desc=meta["description"], url=f"{SITE}/cv/", ogtype="profile",
        up="../", ld=json.dumps(ld),
        main=(f'<header class="hero"><img src="../monzer-tarig.png" alt="Portrait of {NAME}" '
              f'width="150" height="200"><div><h1>{NAME}</h1></div></header>\n{to_html(body)}')))

    urls = ([SITE + "/", f"{SITE}/cv/", f"{SITE}/articles/"] + [f"{SITE}/articles/{a['slug']}.html" for a in articles])
    (pub / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n")

    (ROOT / "src" / "data" / "articles.js").write_text(
        "/** Generated by scripts/build_static_pages.py from content/articles/. Do not edit by hand. */\n"
        "export const articles = " + json.dumps(articles, indent=2, ensure_ascii=False) + ";\n")
    print(f"{len(articles)} articles, cv page, {len(urls)} sitemap URLs")


if __name__ == "__main__":
    main()
