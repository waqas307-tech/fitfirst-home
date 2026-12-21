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

Blog heroes, cards, and Pinterest Pins use professional real lifestyle photography from Pexels, with the same photo theme in the Pin and linked blog. Do not replace them with AI-made images, Amazon listing photos, or random Google or Pinterest images. Lifestyle photos illustrate the space and problem, not the exact linked Amazon product unless a caption clearly says otherwise. Keep `credits.html` linked in the footer and add every future photo source there.
