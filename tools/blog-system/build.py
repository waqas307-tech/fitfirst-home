#!/usr/bin/env python3
"""FitFirst Home blog builder. Python standard library only.

Ek content JSON file = ek guide page + homepage card + guides card + sitemap entry.
Existing guides (generate=false) kabhi overwrite nahi hotay, sirf un ke cards
aur sitemap metadata use hotay hain.
"""
import argparse
import base64
import html
import json
import re
import sys
from datetime import date, datetime, timezone

from email.utils import format_datetime
from pathlib import Path
from urllib.parse import quote_plus, urlparse, parse_qs

ROOT = Path(__file__).resolve().parent          # tools/blog-system/
SITE = ROOT.parent.parent                        # repo root = site root
CONTENT_DIR = SITE / "content" / "guides"
TEMPLATE = ROOT / "templates" / "guide.html"
BASE_URL = "https://fitfirsthome.app"
AMAZON_TAG = "waqasali087c-20"
GA4_ID = "G-8RWMFXE7TK"
BEGIN = "<!-- BEGIN GENERATED GUIDE CARDS -->"
INFOGRAPHIC = "assets/images/measure-5-things-before-you-buy-storage.jpg"
INFOGRAPHIC_B64 = ROOT / "assets" / "measure-5-things-before-you-buy-storage.jpg.b64"
END = "<!-- END GENERATED GUIDE CARDS -->"

# Static pages jo guides nahi hain. Sitemap in se + guide metadata se banta hai,
# taake sample/delete ke baad purani entry na reh jaye.
STATIC_PAGES = [
    ("", "2026-12-26"),
    ("guides/index.html", "2026-12-26"),
    ("about.html", "2026-12-26"),
    ("affiliate-disclosure.html", "2026-12-26"),
    ("privacy.html", "2026-12-26"),
    ("contact.html", "2026-12-26"),
    ("credits.html", "2026-12-26"),
    ("terms.html", "2026-12-26"),
    ("checklist.html", "2026-12-26"),
    ("ask.html", "2026-12-26"),
    ("method.html", "2026-12-26"),
]

REQUIRED = ["slug", "title", "description", "summary", "category",
            "read_minutes", "published", "updated", "card_image", "card_alt"]
REQUIRED_NEW = ["lede", "short_answer", "hero_image", "hero_alt",
                "hero_caption", "sections", "products", "faqs"]


def esc(value):
    return html.escape(str(value), quote=True)


def inline(value):
    """Escape, phir **bold** aur [text](guide.html) internal links ko HTML mein badlo.

    Sirf relative guide links allow hain (slug.html), taake content JSON se
    koi external ya script link na ghus sake. Broken targets build ka
    check_links() pakad leta hai.
    """
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", esc(value))
    return re.sub(r"\[([^\]]+)\]\(((?:\.\./)?[a-z0-9-]+(?:\.html|/))\)",
                  r'<a href="\2">\1</a>', out)


def long_date(iso):
    return date.fromisoformat(iso).strftime("%B %-d, %Y")


def guide_path(g):
    return f"guides/{g['slug']}/" if g.get("clean_url") else f"guides/{g['slug']}.html"


def guide_prefix(g):
    return "../../" if g.get("clean_url") else "../"


def amazon_url(product, slug):
    has_search = bool(product.get("amazon_search"))
    has_url = bool(product.get("amazon_url"))
    if has_search == has_url:
        raise ValueError(f"{slug}: product '{product.get('name')}' mein "
                         "amazon_search ya amazon_url mein se sirf ek do")
    if has_search:
        return ("https://www.amazon.com/s?k="
                + quote_plus(product["amazon_search"])
                + f"&tag={AMAZON_TAG}")
    url = product["amazon_url"]
    parsed = urlparse(url)
    if parsed.netloc not in ("www.amazon.com", "amazon.com"):
        raise ValueError(f"{slug}: amazon_url amazon.com par nahi hai: {url}")
    tags = parse_qs(parsed.query).get("tag", [])
    if tags != [AMAZON_TAG]:
        raise ValueError(f"{slug}: amazon_url par tag={AMAZON_TAG} lazmi hai: {url}")
    return url


def load_guides():
    guides = []
    for path in sorted(CONTENT_DIR.glob("*.json")):
        if path.name.startswith("_"):
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            raise ValueError(f"{path.name}: JSON ghalat hai: {e}")
        data["_file"] = path.name
        guides.append(data)
    return guides


def validate(guides):
    errors = []
    slugs, orders = set(), set()
    for g in guides:
        name = g.get("_file", "?")
        for field in REQUIRED:
            if not g.get(field):
                errors.append(f"{name}: '{field}' missing hai")
        if errors and not g.get("slug"):
            continue
        slug = g.get("slug", "")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug or ""):
            errors.append(f"{name}: slug sirf choti abc, number aur hyphen ho")
        if name != f"{slug}.json":
            errors.append(f"{name}: file ka naam slug se match kare: {slug}.json")
        if slug in slugs:
            errors.append(f"{name}: duplicate slug '{slug}'")
        slugs.add(slug)
        order = g.get("order", 999)
        if order in orders:
            errors.append(f"{name}: duplicate order {order}")
        orders.add(order)
        try:
            pub, upd = date.fromisoformat(g["published"]), date.fromisoformat(g["updated"])
            if upd < pub:
                errors.append(f"{name}: updated, published se pehle nahi ho sakta")
        except (ValueError, KeyError, TypeError):
            errors.append(f"{name}: published/updated YYYY-MM-DD format mein hon")
        if not isinstance(g.get("read_minutes"), int) or g["read_minutes"] < 1:
            errors.append(f"{name}: read_minutes positive number ho")
        if len(g.get("title", "")) > 60:
            errors.append(f"{name}: title 60 harf se zyada hai ({len(g['title'])})")
        seo_title = g.get("seo_title") or g.get("title", "")
        if len(seo_title) + len(" | FitFirst Home") > 60:
            errors.append(f"{name}: seo_title suffix ke sath 60 harf se zyada hai "
                          f"({len(seo_title) + len(' | FitFirst Home')}), seo_title chhota karo")
        for img_field in ("card_image", "hero_image"):
            img = g.get(img_field)
            if img and not (SITE / img).exists():
                errors.append(f"{name}: {img_field} file nahi mili: {img}")
        if g.get("generate", True):
            for field in REQUIRED_NEW:
                if not g.get(field):
                    errors.append(f"{name}: naye guide ke liye '{field}' lazmi hai")
            for p in g.get("products", []):
                for field in ("name", "best_for", "first_check", "skip_if",
                              "description", "pros", "cons"):
                    if not p.get(field):
                        errors.append(f"{name}: product mein '{field}' missing hai")
                try:
                    amazon_url(p, slug)
                except ValueError as e:
                    errors.append(str(e))
                if p.get("specs") is not None and not isinstance(p["specs"], str):
                    errors.append(f"{name}: product '{p.get('name')}' specs text ho")
                images = p.get("images")
                if images is not None:
                    if not isinstance(images, list) or not images:
                        errors.append(f"{name}: product '{p.get('name')}' images "
                                      "non-empty list ho")
                    else:
                        for img in images:
                            src = img.get("src") if isinstance(img, dict) else img
                            if not isinstance(src, str) or not src:
                                errors.append(f"{name}: product '{p.get('name')}' "
                                              "har image ka src lazmi hai")
                            elif not (SITE / src).exists():
                                errors.append(f"{name}: product image nahi mili: {src}")
                            if isinstance(img, dict) and img.get("alt") is not None \
                                    and not isinstance(img["alt"], str):
                                errors.append(f"{name}: product '{p.get('name')}' "
                                              "image alt text ho")
            for s in g.get("sections", []):
                if not s.get("heading") or not s.get("id"):
                    errors.append(f"{name}: har section mein heading aur id lazmi hai")
                img = s.get("image")
                if img and not (SITE / img).exists():
                    errors.append(f"{name}: section image nahi mili: {img}")
            for faq in g.get("faqs", []):
                if not faq.get("q") or not faq.get("a"):
                    errors.append(f"{name}: har FAQ mein q aur a lazmi hai")
        else:
            existing = (SITE / "guides" / slug / "index.html") if g.get("clean_url") else (SITE / "guides" / f"{slug}.html")
            if not existing.exists():
                errors.append(f"{name}: generate=false hai lekin {existing.relative_to(SITE)} maujood nahi")
    for g in guides:
        for rel in g.get("related", []):
            if rel == g.get("slug"):
                errors.append(f"{g['_file']}: related mein apna slug nahi ho sakta")
            elif rel not in slugs:
                errors.append(f"{g['_file']}: related slug '{rel}' maujood nahi")
    if errors:
        raise ValueError("Validation fail:\n- " + "\n- ".join(errors))
    return sorted(guides, key=lambda g: (g.get("order", 999), g["slug"]))


def img_dims(rel):
    """JPEG/PNG size stdlib se, CLS rokne ke liye width/height attributes."""
    path = SITE / rel
    try:
        data = path.read_bytes()[:65536]
    except OSError:
        return ""
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        import struct
        w, h = struct.unpack(">II", data[16:24])
        return f' width="{w}" height="{h}"'
    if data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(data):
            if data[i] != 0xFF:
                break
            marker = data[i + 1]
            length = int.from_bytes(data[i + 2:i + 4], "big")
            if marker in (0xC0, 0xC1, 0xC2):
                h = int.from_bytes(data[i + 5:i + 7], "big")
                w = int.from_bytes(data[i + 7:i + 9], "big")
                return f' width="{w}" height="{h}"'
            i += 2 + length
    return ""


def card_html(g, prefix):
    href = f"{prefix}{guide_path(g)}"
    title = g["title"]
    return (f'<article class="card guide-card"><img class="card-photo" src="{prefix}{esc(g["card_image"])}" '
            f'alt="{esc(g["card_alt"])}" loading="lazy" decoding="async"{img_dims(g["card_image"])}><span class="tag">{esc(g["category"])}</span>'
            f'<a class="title" href="{href}">{esc(title)}</a><p class="card-summary">{esc(g["summary"])}</p>'
            f'<div class="badges"><span class="badge">{g["read_minutes"]} min read</span>'
            f'<span class="badge">Checklist</span></div><a href="{href}">Read the guide &#8594;</a></article>')


def replace_between(path, new_inner, label):
    text = path.read_text(encoding="utf-8")
    if BEGIN not in text or END not in text:
        raise ValueError(f"{path.name}: GENERATED GUIDE CARDS markers nahi mile ({label})")
    pattern = re.compile(re.escape(BEGIN) + r".*?" + re.escape(END), re.S)
    new_text = pattern.sub(BEGIN + new_inner + END, text, count=1)
    if new_text != text:
        path.write_text(new_text, encoding="utf-8")
        return True
    return False


def update_cards(guides):
    changed = []
    home_cards = "".join(card_html(g, "") for g in guides)
    if replace_between(SITE / "index.html", home_cards, "homepage"):
        changed.append("index.html (homepage cards)")
    guide_cards = "".join(card_html(g, "../") for g in guides)
    guides_index = SITE / "guides" / "index.html"
    if replace_between(guides_index, guide_cards, "guides index"):
        changed.append("guides/index.html (cards)")
    # Guide count aur filter categories bhi content se sync rakho.
    text = guides_index.read_text(encoding="utf-8")
    new_text = re.sub(r'(<p id="guide-count"[^>]*>).*?(</p>)',
                      rf"\g<1>{len(guides)} guides for your space\g<2>", text, count=1)
    categories = []
    for g in guides:
        if g["category"] not in categories:
            categories.append(g["category"])
    options = '<option value="">All spaces</option>' + "".join(
        f'<option value="{esc(c)}">{esc(c)}</option>' for c in categories)
    new_text = re.sub(r'(<select id="guide-filter"[^>]*>).*?(</select>)',
                      rf"\g<1>{options}\g<2>", new_text, count=1)
    if new_text != text:
        guides_index.write_text(new_text, encoding="utf-8")
        changed.append("guides/index.html (count/filter)")
    return changed


def update_sitemap(guides):
    # lastmod kabhi peeche nahi jata: content/static date aur maujooda
    # sitemap date mein se jo nayi ho wahi rehti hai, taake site-wide fix
    # ke baad agli build purani stale date wapas na le aaye.
    target = SITE / "sitemap.xml"
    existing = {}
    if target.exists():
        existing = dict(re.findall(
            r"<loc>([^<]+)</loc><lastmod>(\d{4}-\d{2}-\d{2})</lastmod>",
            target.read_text(encoding="utf-8")))

    def fresh(loc, lastmod):
        return max(lastmod, existing.get(loc, lastmod))

    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path, lastmod in STATIC_PAGES:
        loc = f"{BASE_URL}/{path}"
        lines.append(f"<url><loc>{loc}</loc><lastmod>{fresh(loc, lastmod)}</lastmod></url>")
    for g in guides:
        loc = f"{BASE_URL}/{guide_path(g)}"
        lines.append(f"<url><loc>{loc}</loc>"
                     f"<lastmod>{fresh(loc, g['updated'])}</lastmod></url>")
    lines.append("</urlset>")
    content = "\n".join(lines) + "\n"
    if not target.exists() or target.read_text(encoding="utf-8") != content:
        target.write_text(content, encoding="utf-8")
        return True
    return False


def update_feed(guides):
    """RSS 2.0 feed.xml guides se, taake Feedspot/Blogarama type listings chal saken."""
    items = sorted(guides, key=lambda g: g["published"], reverse=True)
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
             "<channel>",
             "<title>FitFirst Home</title>",
             f"<link>{BASE_URL}/</link>",
             "<description>Small-space home organization guides built on one rule: measure first, buy once. "
             "Storage systems for renters and small apartments, with exact dimensions before any product.</description>",
             "<language>en-us</language>",
             f'<atom:link href="{BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>']
    for g in items:
        url = f"{BASE_URL}/{guide_path(g)}"
        pub = format_datetime(datetime.fromisoformat(g["published"]).replace(hour=9, tzinfo=timezone.utc))
        lines += ["<item>",
                  f"<title>{esc(g['title'])}</title>",
                  f"<link>{url}</link>",
                  f'<guid isPermaLink="true">{url}</guid>',
                  f"<pubDate>{pub}</pubDate>",
                  f"<category>{esc(g['category'])}</category>",
                  f"<description>{esc(g['description'])}</description>",
                  "</item>"]
    lines += ["</channel>", "</rss>"]
    content = "\n".join(lines) + "\n"
    target = SITE / "feed.xml"
    if not target.exists() or target.read_text(encoding="utf-8") != content:
        target.write_text(content, encoding="utf-8")
        return True
    return False


def section_html(s, prefix="../"):
    out = [f'<h2 id="{esc(s["id"])}">{esc(s["heading"])}</h2>']
    if s.get("image"):
        caption = s.get("image_caption", "")
        if "created" in caption.lower():
            caption = "Created visual"
        out.append(f'<figure class="photo-break"><img loading="lazy" src="{prefix}{esc(s["image"])}" '
                   f'alt="{esc(s.get("image_alt", ""))}" decoding="async" width="1600" height="1000">'
                   f'<figcaption>{inline(caption)} &middot; '
                   f'<a href="{prefix}credits.html">Image credits</a></figcaption></figure>')
    for p in s.get("paragraphs", []):
        out.append(f"<p>{inline(p)}</p>")
    if s.get("checklist"):
        items = "".join(f"<label><input type=\"checkbox\"> {esc(i)}</label>" for i in s["checklist"])
        out.append(f'<div class="mini-check"><p class="mini-head">Tick as you measure</p>{items}'
                   f'<div class="progress"><span></span></div>'
                   f'<p data-progress>0 of {len(s["checklist"])} done</p></div>'
                   f'<p>Use the <a href="{prefix}checklist.html">free 2-minute measurement checklist</a> '
                   'and write the numbers down before shopping.</p>' + save_checklist_html(prefix))
    if s.get("steps"):
        out.append('<ol class="steps">' + "".join(f"<li>{inline(i)}</li>" for i in s["steps"]) + "</ol>")
    if s.get("bullets"):
        out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in s["bullets"]) + "</ul>")
    return "".join(out)


def carousel_html(p, prefix):
    """Product images swipeable carousel mein; JS na ho to bhi scroll chalti hai."""
    images = p.get("images") or []
    if not images:
        return ""
    slides, dots = [], []
    for n, img in enumerate(images, 1):
        src = img.get("src") if isinstance(img, dict) else img
        alt = (img.get("alt") if isinstance(img, dict) else None) \
            or f'{p["name"]}, view {n} of {len(images)}'
        slides.append(f'<img class="carousel-slide" loading="lazy" decoding="async" '
                      f'src="{prefix}{esc(src)}" alt="{esc(alt)}"{img_dims(src)}>')
        dots.append(f'<button type="button" class="carousel-dot" data-carousel-dot '
                    f'aria-label="Show image {n} of {len(images)}"'
                    f'{" aria-current=\"true\"" if n == 1 else ""}></button>')
    buttons = meta = ""
    if len(images) > 1:
        buttons = (
            '<button type="button" class="carousel-btn carousel-prev" data-carousel-prev '
            'aria-label="Previous image">&#8249;</button>'
            '<button type="button" class="carousel-btn carousel-next" data-carousel-next '
            'aria-label="Next image">&#8250;</button>')
        meta = (f'<div class="carousel-meta"><span class="carousel-counter" '
                f'data-carousel-counter aria-live="polite">1 / {len(images)}</span>'
                f'<span class="carousel-dots">{"".join(dots)}</span></div>')
    return (f'<figure class="product-carousel" data-carousel><div class="carousel-stage">'
            f'<div class="carousel-viewport" data-carousel-viewport tabindex="0" '
            f'role="region" aria-roledescription="carousel" '
            f'aria-label="{esc(p["name"])} images">'
            f'<div class="carousel-track">{"".join(slides)}</div></div>{buttons}</div>{meta}'
            '<figcaption>Created product visuals, not copied listing photos, '
            'and not hands-on tested.</figcaption></figure>')


def products_html(g, prefix="../"):
    rows, cards = [], []
    for i, p in enumerate(g["products"], 1):
        url = esc(amazon_url(p, g["slug"]))
        rows.append(f'<tr><td><a data-amazon href="{url}" target="_blank" rel="sponsored nofollow noopener">'
                    f'{esc(p["name"])}</a></td><td>{esc(p["best_for"])}</td>'
                    f'<td>{esc(p["first_check"])}</td><td>{esc(p["skip_if"])}</td></tr>')
        pros = "".join(f"<li>{esc(x)}</li>" for x in p["pros"])
        cons = "".join(f"<li>{esc(x)}</li>" for x in p["cons"])
        specs = (f'<p class="product-specs"><strong>Specs:</strong> {esc(p["specs"])}</p>'
                 if p.get("specs") else "")
        cards.append(
            f'<article class="product" id="pick-{i}"><span class="tag">{esc(p["best_for"])}</span>'
            f'<h3>{esc(p["name"])}</h3>{specs}{carousel_html(p, prefix)}'
            f'<p>{inline(p["description"])}</p><div class="proscons">'
            f'<div class="pros"><h4>Why it can work</h4><ul>{pros}</ul></div>'
            f'<div class="cons"><h4>Watch out</h4><ul>{cons}</ul></div></div>'
            f'<p><strong>Skip it if:</strong> {esc(p["skip_if"])}</p>'
            f'<p><a class="btn btn-amazon" data-amazon href="{url}" target="_blank" '
            f'rel="sponsored nofollow noopener">Check price on Amazon</a></p></article>')
    heading = g.get("products_heading", "Best options, compared")
    return (f'<h2 id="picks">{esc(heading)}</h2><p class="spec-line">Options to compare '
            f'on Amazon, checked {long_date(g["updated"])}. Confirm the size and variant on '
            'the listing before you buy. Each pick earns its place only if your '
            'measurements support it.</p>'
            '<div class="table-wrap" tabindex="0"><table><thead><tr><th>Pick</th>'
            '<th>Best for</th><th>First check</th><th>Skip if</th></tr></thead><tbody>'
            + "".join(rows) + "</tbody></table></div>" + "".join(cards))


def body_html(g, by_slug):
    prefix = guide_prefix(g)
    parts = [section_html(s, prefix) for s in g["sections"]]
    parts.append(products_html(g, prefix))
    if g.get("setup_steps"):
        parts.append('<h2 id="setup">Setup in one session</h2><ol class="steps">'
                     + "".join(f"<li>{inline(i)}</li>" for i in g["setup_steps"]) + "</ol>")
    if g.get("mistakes"):
        parts.append('<h2 id="mistakes">Mistakes that waste money</h2><ul>'
                     + "".join(f"<li>{inline(i)}</li>" for i in g["mistakes"]) + "</ul>")
    faqs = "".join(f"<details><summary>{esc(f['q'])}</summary><p>{inline(f['a'])}</p></details>"
                   for f in g["faqs"])
    parts.append(f'<h2>Frequently asked questions</h2><div class="faq">{faqs}</div>')
    parts.append('<aside class="author-box"><p class="author-box-title">Researched and written by Waqas Ali</p>'
                 '<p>FitFirst Home is my independent research project, built from listed dimensions and fit checks. Method: constraint '
                 'first, measure usable space, compare product types, name who should skip each. '
                 f'Published {long_date(g["published"])}. Updated {long_date(g["updated"])}.</p></aside>')
    related = [by_slug[s] for s in g.get("related", [])]
    if related:
        links = "".join(f'<li><a href="{prefix}{guide_path(r)}">{esc(r["title"])}</a></li>'
                        for r in related)
        parts.append('<nav class="cluster-links" aria-label="Related measured guides">'
                     f'<h2>Related measured guides</h2><ul>{links}'
                     f'<li><a href="{prefix}checklist.html">Free measurement checklist</a></li></ul></nav>')
        cards = "".join(
            f'<article class="card guide-card"><img class="card-photo" src="{prefix}{esc(r["card_image"])}" '
            f'alt="{esc(r["card_alt"])}" loading="lazy" decoding="async"{img_dims(r["card_image"])}><span class="tag">{esc(r["category"])}</span>'
            f'<a class="title" href="{prefix}{guide_path(r)}">{esc(r["title"])}</a>'
            f'<p>{esc(r["summary"])}</p></article>' for r in related[:3])
        parts.append(f'<h2>Keep solving the small-space puzzle</h2><div class="grid3">{cards}</div>')
    return "".join(parts)


def toc_html(g):
    items = [(s["id"], s.get("toc_label") or s["heading"]) for s in g["sections"]]
    items.append(("picks", g.get("products_heading", "Best options, compared")))
    if g.get("setup_steps"):
        items.append(("setup", "Setup"))
    if g.get("mistakes"):
        items.append(("mistakes", "Mistakes"))
    return "".join(f'<li><a href="#{esc(i)}">{esc(label)}</a></li>' for i, label in items)


def json_ld(g):
    canonical = f"{BASE_URL}/{guide_path(g)}"
    data = [
        {"@context": "https://schema.org", "@type": "Article", "headline": g["title"],
         "description": g["description"],
         "author": {"@type": "Person", "name": "Waqas Ali", "url": "https://fitfirsthome.app/about.html", "image": "https://fitfirsthome.app/assets/author-waqas.jpg", "jobTitle": "Founder and writer, FitFirst Home", "description": "Software engineering student in Pakistan researching measurement-first small-space organization guides from listed dimensions and fit checks. Products are not claimed as hands-on tested.", "sameAs": ["https://www.pinterest.com/fitfirsthomeideas/"]},
         "publisher": {"@type": "Organization", "name": "FitFirst Home"},
         "mainEntityOfPage": canonical, "datePublished": g["published"],
         "dateModified": g["updated"], "image": f"{BASE_URL}/{g['hero_image']}"},
        {"@context": "https://schema.org", "@type": "BreadcrumbList",
         "itemListElement": [
             {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL + "/"},
             {"@type": "ListItem", "position": 2, "name": "Guides", "item": BASE_URL + "/guides/index.html"},
             {"@type": "ListItem", "position": 3, "name": g["title"], "item": canonical}]},
        {"@context": "https://schema.org", "@type": "FAQPage",
         "mainEntity": [{"@type": "Question", "name": f["q"],
                         "acceptedAnswer": {"@type": "Answer", "text": f["a"]}}
                        for f in g["faqs"]]},
    ]
    return json.dumps(data, ensure_ascii=False)



def pin_create_url(page_url, media_url, description):
    return ("https://www.pinterest.com/pin/create/button/?url=" + quote_plus(page_url)
            + "&media=" + quote_plus(media_url)
            + "&description=" + quote_plus(description))


def pin_save_html(g):
    url = pin_create_url(f"{BASE_URL}/{guide_path(g)}",
                         f"{BASE_URL}/{g['hero_image']}",
                         f"{g['title']} - Measure first, buy once. FitFirst Home")
    return (f'<p class="pin-save"><a class="btn btn-pin" href="{esc(url)}" target="_blank" '
            'rel="noopener">Save this guide on Pinterest</a></p>')


def save_checklist_html(prefix="../"):
    url = pin_create_url(f"{BASE_URL}/checklist.html", f"{BASE_URL}/{INFOGRAPHIC}",
                         "Measure these 5 things before you buy storage - "
                         "free 2-minute checklist. FitFirst Home")
    return ('<aside class="save-checklist"><img src="' + prefix + INFOGRAPHIC.replace('.jpg', '.svg') + '" '
            'alt="Measure these 5 things before you buy storage infographic" '
            'loading="lazy" width="1000" height="1500"><div>'
            '<p>Save the 5-measurement checklist for your next shop.</p>'
            f'<a class="btn btn-pin" href="{esc(url)}" target="_blank" rel="noopener">'
            'Save on Pinterest</a></div></aside>')


def ensure_infographic():
    """Binary JPG text snapshot se nahi ja sakta, is liye base64 source
    tools/blog-system/assets/*.jpg.b64 mein hai aur build har aik ko
    assets/images/*.jpg mein badal deta hai."""
    changed = False
    for b64 in sorted((ROOT / "assets").glob("*.jpg.b64")):
        data = base64.b64decode(b64.read_text(encoding="utf-8"))
        target = SITE / "assets" / "images" / b64.name[:-4]
        if target.exists() and target.read_bytes() == data:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        changed = True
    return changed


def render_guide(g, by_slug):
    top = g["products"][0]
    top_cta = (f'<p class="verdict-cta"><a class="btn btn-amazon" data-amazon '
               f'href="{esc(amazon_url(top, g["slug"]))}" target="_blank" '
               f'rel="sponsored nofollow noopener">Check the top pick on Amazon</a>'
               f'<span>{esc(top["best_for"])}: {esc(top["name"])}.</span></p>')
    ask_q = g.get("ask_question") or f"Help me organize my {g['category'].lower()} in a small space"
    values = {
        "TITLE": esc(g["title"]), "SEO_TITLE": esc(g.get("seo_title") or g["title"]),
        "DESCRIPTION": esc(g["description"]),
        "CANONICAL": f"{BASE_URL}/{guide_path(g)}",
        "OG_IMAGE": f"{BASE_URL}/{g['hero_image']}",
        "PUBLISHED": g["published"], "UPDATED": g["updated"],
        "PUBLISHED_LONG": long_date(g["published"]), "UPDATED_LONG": long_date(g["updated"]),
        "CATEGORY": esc(g["category"]), "LEDE": inline(g["lede"]),
        "READ_MINUTES": g["read_minutes"], "HERO_IMAGE": esc(g["hero_image"]),
        "HERO_ALT": esc(g["hero_alt"]), "HERO_CAPTION": inline(g["hero_caption"]),
        "SHORT_ANSWER": inline(g["short_answer"]), "TOP_PICK_CTA": top_cta,
        "TOC": toc_html(g), "BODY": body_html(g, by_slug), "JSON_LD": json_ld(g),
        "PIN_SAVE": pin_save_html(g), "ASK_Q": quote_plus(ask_q), "ASK_CONTEXT": quote_plus(f"FitFirst {g['category']} guide"),
    }
    text = TEMPLATE.read_text(encoding="utf-8")
    for key, value in values.items():
        text = text.replace("{{" + key + "}}", str(value))
    if g.get("clean_url"):
        body = values["BODY"]
        text = text.replace(body, "@@BODY@@").replace("../", "../../").replace("@@BODY@@", body)
        text = text.replace('href="index.html">Guides</a>', 'href="../../guides/index.html">Guides</a>')
    leftover = re.findall(r"{{[A-Z_]+}}", text)
    if leftover:
        raise ValueError(f"{g['slug']}: template placeholders reh gaye: {leftover}")
    if GA4_ID not in text or AMAZON_TAG not in text:
        raise ValueError(f"{g['slug']}: GA4 ya Amazon tag generated page mein nahi")
    return text


def check_links():
    """Site ke tamam HTML mein local href/src check karo."""
    broken = []
    for page in sorted(SITE.rglob("*.html")):
        if page.relative_to(SITE).parts[0] in ("tools", "admin"):
            continue  # template aur CMS portal, public pages nahi
        text = page.read_text(encoding="utf-8", errors="ignore")
        for attr in re.findall(r'(?:href|src)="([^"]+)"', text):
            if attr.startswith(("http://", "https://", "mailto:", "tel:", "#", "data:")):
                continue
            target = attr.split("#")[0].split("?")[0]
            if not target:
                continue
            resolved = (SITE / target.lstrip("/")).resolve() if target.startswith("/") else (page.parent / target).resolve()
            if resolved.is_dir():
                resolved = resolved / "index.html"
            if not resolved.exists():
                broken.append(f"{page.relative_to(SITE)} -> {attr}")
        for url in re.findall(r'href="(https://(?:www\.)?amazon\.com[^"]*)"', text):
            tags = parse_qs(urlparse(html.unescape(url)).query).get("tag", [])
            if tags != [AMAZON_TAG]:
                broken.append(f"{page.relative_to(SITE)} -> Amazon link par sahi tag nahi: {url}")
    return broken


def main():
    parser = argparse.ArgumentParser(description="FitFirst blog builder")
    parser.add_argument("--check", action="store_true",
                        help="sirf validation aur broken-link check, kuch likho mat")
    args = parser.parse_args()
    ensure_infographic()  # b64 images pehle decode, validation unhen dhondti hai
    try:
        guides = validate(load_guides())
    except ValueError as e:
        print(e, file=sys.stderr)
        return 1
    by_slug = {g["slug"]: g for g in guides}
    print(f"Guides: {len(guides)} "
          f"({sum(1 for g in guides if not g.get('generate', True))} existing, "
          f"{sum(1 for g in guides if g.get('generate', True))} generated)")
    if args.check:
        broken = check_links()
        if broken:
            print("Broken links:\n- " + "\n- ".join(broken), file=sys.stderr)
            return 1
        print("Check pass: validation theek, broken links 0, Amazon tags theek.")
        return 0
    changed = []
    if ensure_infographic():
        changed.append(INFOGRAPHIC + " (decoded)")
    for g in guides:
        if not g.get("generate", True):
            continue  # existing guide HTML kabhi overwrite nahi
        out = (SITE / "guides" / g["slug"] / "index.html") if g.get("clean_url") else (SITE / "guides" / f"{g['slug']}.html")
        out.parent.mkdir(parents=True, exist_ok=True)
        content = render_guide(g, by_slug)
        if not out.exists() or out.read_text(encoding="utf-8") != content:
            out.write_text(content, encoding="utf-8")
            changed.append(f"{out.relative_to(SITE)} (generated)")
    changed += update_cards(guides)
    if update_sitemap(guides):
        changed.append("sitemap.xml")
    if update_feed(guides):
        changed.append("feed.xml")
    broken = check_links()
    if broken:
        print("Broken links:\n- " + "\n- ".join(broken), file=sys.stderr)
        return 1
    print("Changed: " + (", ".join(changed) if changed else "kuch nahi, sab up to date"))
    print("QA pass: broken links 0, Amazon tags theek.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
