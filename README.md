# FitFirst Home

Static Amazon affiliate website for small-space home organization.
Tagline: Measure first. Buy once.

## Before launch: replace these placeholders

1. **Amazon tracking ID:** `assets/config.js` already contains Waqas's selected Amazon.com tracking ID `waqasali087c-20`, verified in Associates Central on 2026-12-21. The JavaScript rewrites every `a[data-amazon]` link with that tag, and the same tag appears in hrefs so it is visible in source. A second linked store ID, `onamzwaqasa0b-20`, also exists; do not switch tags unless Waqas confirms.
2. **Domain and canonical URLs:** replace every `https://waqas307-tech.github.io/fitfirst-home` in HTML canonical tags, Open Graph URLs, JSON-LD, `robots.txt`, and `sitemap.xml` with the real domain after Waqas owns and connects it. Do not claim a domain is live before it is bought and connected.
3. **Contact email:** add a real public inbox to `contact.html` when Waqas chooses one; the live page currently says the inbox is being set up.
4. **Hosting:** deploy this folder to GitHub Pages, Netlify, or Vercel. No build step is required.
5. **Amazon Associates:** add the live website URL in the Associates account. Confirm the site list, payment, and tax information inside Amazon. Do not put Amazon links directly on Pinterest Pins as the main route. Use Pin to blog post to Amazon.
6. **Pinterest:** create or use a Pinterest business account, claim the website/domain, create boards from `pinterest-pin-pack.md`, and upload the ready 1000 x 1500 JPG pin graphics in `pins/`.
7. **Search Console:** verify the domain, submit `sitemap.xml`, and check indexing for the three launch guides.
8. **Analytics:** no analytics is connected in this version. If adding analytics, update `privacy.html` first with provider and purpose.
9. **Product links:** current Amazon links are search URLs for exact product names because ASINs were not verified. After the tracking ID is added, Waqas may replace search URLs with direct product URLs from Amazon Associates SiteStripe or the Associates dashboard. Keep `rel="sponsored nofollow noopener"` and visible amazon.com destination.
10. **Disclosure check:** confirm this sentence remains prominent on articles and footer: As an Amazon Associate I earn from qualifying purchases.

## Launch checklist

- Replace tracking ID, domain, canonical URLs, sitemap, robots, and contact email.
- Click every Amazon button and confirm the tag appears in the URL.
- Confirm no prices, ratings, or review counts are shown unless freshly verified.
- Confirm dimensions on each Amazon listing still match the guide.
- Test homepage and articles on mobile.
- Claim Pinterest domain and publish the first 12 Pins over several days, not all at once.
- Submit sitemap in Google Search Console and Bing Webmaster Tools.
- Add the live site in Amazon Associates before sending traffic.
- Track outbound Pinterest clicks, blog sessions, Amazon clicks, orders, and earnings per click weekly.

## Files

- `index.html` homepage
- `guides/` launch articles
- `assets/config.js` single Amazon tag config point
- `content-calendar.md` 30 daily topics
- `pinterest-pin-pack.md` 12 ready Pins
- `pins/` 12 ready 1000 x 1500 JPG real-photo Pin graphics
- `assets/images/` licensed real Pexels lifestyle photos used for heroes, cards, and Pins
- `credits.html` photographer credits, Pexels source pages, and photo-use note


## Photography rule

Blog heroes, cards, and Pinterest Pins use the same visual in Pin and linked blog. Use relevant licensed real photography first; if no relevant real photo exists, create a professional commercial product-style visual and caption it as created. Never use generic stock, Amazon listing photos, or random Google/Pinterest images. Images illustrate the space, problem and product type, not the exact linked Amazon product unless a caption clearly says otherwise. Keep `credits.html` linked in the footer and add every future image source there.

## Editorial design standard (2026-12-21 redesign)

Waqas rejected text-heavy articles with one hero image. Every article, including daily posts, must follow this template, inspired by The Spruce, Apartment Therapy and Wirecutter-style roundups:

- Hero image is the exact same real source photo used as the base photo in that article's Pinterest Pins, so a Pin click lands on the same image. Homepage and guide cards for the article use that same hero photo. If a hero ever changes, regenerate that article's Pin graphics from the new hero.
- Images spread through the whole article, tied to sections: problem, measuring, product types, setup, mistakes, result. No long text-only stretch. Target 8-11 photos per article including product cards and related guides.
- Byline with date and read time, affiliate disclosure near the top, "Jump to the picks" box linking to product cards.
- Product cards are shoppable at a glance: large real lifestyle photo, badge (Best for...), specs chips, pros/cons, skip-if line, Amazon CTA. Lifestyle photos are never presented as the exact product.
- Photo break with a helpful caption before major sections, pull-quote band, table of contents as a slim sticky sidebar beside the article on desktop (never floating over content or images), static compact chips in-flow on tablet/mobile, FAQ accordions, Pinterest follow band, related guides with photo cards.
- Relevant real photography first (Pexels/Unsplash/CC licensed, credited on credits.html). If not found, create a professional commercial image with commercial value that tells the story; caption it as a created visual. No generic stock, no Amazon listing photos. Lazy-load all images except the hero, alt text on every image, compress to roughly 1200-1600px wide.

## Image standard (hard rule, 2026-12-21)
Image must tell the story: a reader seeing only the image plus headline must understand the problem, product type or result. Relevance test for every placement. Generic stock banned, however professional. Relevant licensed real photo first (Pexels/Unsplash or CC-licensed with credit). If no relevant real photo can be found, create a professional commercial product-style visual for FitFirst Home that shows the exact problem/product in use, no text, logos or people, visually checked for product nonsense, and caption it honestly as a created visual, never as an exact brand product or tested item. Hero image = exact same visual as the article Pinterest Pin base image. Never copy Amazon/brand listing photos. Measuring/mistake sections may use annotated real photos or original diagrams where they teach better.

UI standard: article pages use a two-column editorial layout at 1100px and above, content column max 800px with a 248px TOC sidebar on the side. The TOC sidebar never overlays content or images at any width. Below 1100px the TOC is static in-flow compact chips. Anchor headings use scroll-margin-top below the sticky header. No horizontal overflow at 360px, 768px or 1280px.
