# FitFirst Home

Static Amazon affiliate website for small-space home organization.
Tagline: Measure first. Buy once.

## Before launch: replace these placeholders

1. **Amazon tracking ID:** `assets/config.js` already contains Waqas's selected Amazon.com tracking ID `waqasali087c-20`, verified in Associates Central on 2026-12-21. The JavaScript rewrites every `a[data-amazon]` link with that tag, and the same tag appears in hrefs so it is visible in source. A second linked store ID, `onamzwaqasa0b-20`, also exists; do not switch tags unless Waqas confirms.
2. **Domain and canonical URLs:** replace every `https://waqas307-tech.github.io/fitfirst-home` in HTML canonical tags, Open Graph URLs, JSON-LD, `robots.txt`, and `sitemap.xml` with the real domain after Waqas owns and connects it. Do not claim a domain is live before it is bought and connected.
3. **Contact email:** pending Waqas choosing a public inbox or email service. Until then `contact.html` routes corrections through the Pinterest profile. Do not sign up for an email service without his choice.
4. **Hosting:** deploy this folder to GitHub Pages, Netlify, or Vercel. No build step is required.
5. **Amazon Associates:** add the live website URL in the Associates account. Confirm the site list, payment, and tax information inside Amazon. Do not put Amazon links directly on Pinterest Pins as the main route. Use Pin to blog post to Amazon.
6. **Pinterest:** use the claimed Pinterest business account and upload ready 1000 x 1500 JPG pin graphics from `pins/` over several days.
7. **Search Console:** verify the domain, submit `sitemap.xml`, and check indexing for the three launch guides.
8. **Analytics:** GA4 `G-8RWMFXE7TK` and Search Console verification meta are in every page head (21 Dec 2026). After publishing, verify in Search Console, submit `sitemap.xml`, and confirm GA4 realtime. `privacy.html` names Google Analytics cookies/data.
9. **Product links:** current Amazon links are search URLs for exact product names because ASINs were not verified. Direct Amazon product links are pending verification of the exact product and dimensions; never invent ASINs, prices, ratings, or review counts. Keep `rel="sponsored nofollow noopener"`, `data-amazon`, tag `waqasali087c-20`, and visible amazon.com destination.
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

## Files

- `index.html` homepage
- `checklist.html` free 2-minute measurement checklist lead magnet (printable; email form disabled pending provider choice)
- `assets/fitfirst-measurement-checklist.pdf` 2-page A4 PDF of the same checklist
- `guides/` launch articles
- `assets/config.js` single Amazon tag config point
- `pins/` ready 1000 x 1500 JPG Pin graphics
- `assets/images/` licensed real Pexels lifestyle photos used for heroes, cards, and Pins
- `credits.html` photographer credits, source pages, created-visual disclosure
- `terms.html` simple terms of use
- `privacy.html` truthful privacy page: Google Analytics cookies/data and Search Console named, no email signup collecting addresses yet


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


## Conversion and trust template (audit fix, 2026-12-21)

Every guide, including daily posts, must include:

- Quick verdict immediately after title, short intro, byline and disclosure, before hero/jump cards/diagram, with a top-pick Amazon CTA and a reminder to confirm dimensions on the listing. No repeated sections, images or cards.
- Comparison table with an "Example pick" column linking product names to the same Amazon search links used in product cards.
- "Complete the setup" basket section before the FAQ: 2-3 existing product links in buy order, honest scope wording, no prices, no bundle claim, stop when the space works.
- Mobile sticky top-pick CTA bar only after about 45% scroll (dismissible, safe-area aware, body padding so it does not cover footer content; closing it hides it for the session). Desktop does not show it.
- Pinterest Save/Follow links in the lower article section, not before the quick verdict. No external Pinterest script.
- Author box: "Researched by FitFirst Home, an independent research project" with the measurement method. Organization author in schema and meta; no fake person, photo, or persona unless Waqas explicitly chooses a public author name.
- Article meta: `og:type=article`, published/modified time, author, section; schema Article with Organization author/publisher, datePublished, dateModified, hero image. Title tags under 60 characters where sensible without losing the keyword. Homepage canonical and sitemap use the trailing-slash root URL, not `index.html`. Manifest `start_url` and `scope` are `/fitfirst-home/`.
- Hero image `loading="eager"` and `fetchpriority="high"`; every other image lazy. Meaningful alt text on every image, no empty alt on content images.
- About/credits honesty: relevant real photos first; created commercial visuals where none found, disclosed in captions and credits, never exact brand product, never tested claim, never Amazon listing photos.
- Contact routes corrections via the Pinterest profile until Waqas chooses a public email. Privacy page stays truthful: Google Analytics cookies/data and Search Console are named, no email signup collecting addresses yet; update it before adding any further tool.
- Pins: each angle gets its own story image that tells that angle's problem at a glance. The blog hero matches the lead Pin image. Alt text must describe the actual Pin visual and topic; never copy another topic's alt text.
- Pending Waqas decisions, do not invent or sign up: email capture service, public contact email, direct Amazon product links after exact-product verification. Analytics/Search Console are set up, IDs in the analytics section below.

## Lead magnet and email capture (2026-12-21)

- `checklist.html` is the lead-magnet page: the free 2-minute small-space measurement checklist, usable on screen, printable (print CSS hides nav, footer and the email box), with a downloadable PDF at `assets/fitfirst-measurement-checklist.pdf` (2 pages, A4, same worksheet). The checklist is free with **no email required**.
- The email form on that page is **UI only and disabled on purpose**. No email service has been chosen or connected, so the form collects, sends and stores nothing; its `action` is a non-routable `example.invalid` placeholder so an accidental enable fails safe, and the page tells readers signup is opening soon. Full enable steps are in an HTML comment above the form.
- To go live, Waqas first chooses a provider (for example Kit, MailerLite or Buttondown). Then in one change: replace the placeholder action with the provider endpoint, remove the `disabled` attributes, turn on double opt-in, update `privacy.html` with provider, purpose and cookie wording **before** collecting any address, and test one real signup end to end. Never enable the form, or collect addresses any other way, before that. Until then `privacy.html` stays truthful about email: no addresses are collected; Google Analytics cookies/data are already named there.
- Next integration step (separate change, not done yet): link `checklist.html` from the homepage checklist section, guide measurement sections and the sitemap, and give the checklist its own fresh Pins. Track checklist Pin saves/outbound clicks and PDF downloads as the lead-magnet metric until email opens.

## Analytics and Search Console (added 21 Dec 2026)
- Google Analytics 4 Measurement ID: `G-8RWMFXE7TK`, gtag.js in the head of every HTML page, `anonymize_ip:true`, Google Signals and ad personalization signals disabled.
- Google Search Console verification meta on every page, homepage required: `google-site-verification` content `RbX7TGBkEXYfC0-6TdkkUG28byjnNK69r_0BnM_wIvs`. Verify in Search Console after publishing, then submit `sitemap.xml`.
- Events in `assets/main.js`: `amazon_click`, `pinterest_click`, `checklist_download`, `guide_view`, each with page path/title, guarded if gtag is absent.
- Privacy page names Google Analytics cookies/data and Search Console. No email signup collecting addresses yet.

