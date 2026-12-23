# FitFirst Blog System + Admin Portal

Naya blog coding se nahi banta. Do tareeqay hain:

## 1. Admin portal (Waqas ke liye)

1. `https://waqas307-tech.github.io/fitfirst-home/admin/` kholo.
2. **Sign in with Token** chuno aur GitHub fine-grained personal access
   token paste karo. Token sirf `waqas307-tech/fitfirst-home` repo ke liye
   ho, permission sirf **Contents: Read and write**. Token share mat karo.
3. **Blog Guides > New** dabao, fields bharo (title, slug, description,
   hero image, sections, products, FAQs), **Publish** dabao.
4. Publish par `content/guides/<slug>.json` commit hota hai. GitHub
   Actions (`.github/workflows/build-site.yml`) build chala kar guide page,
   homepage card, guides card aur sitemap update kar deta hai, phir
   GitHub Pages deploy kar deta hai. Takreeban 1-2 minute mein blog live.

Rules: slug choti abc + hyphen. Hero image primary Pin wali, caption mein
created-visual disclosure lazmi. Product mein ya Amazon search words
(tag `waqasali087c-20` khud lagta hai) ya exact URL wohi tag ke sath.
Price haath se kabhi nahi, tested dawa kabhi nahi. Build fail ho to
GitHub Actions tab mein wajah ayegi.

Purani 8 guides `generate: false` hain, un ki HTML overwrite nahi hoti.
Admin mein un par Generate switch OFF rakho.

## 2. Content file se (Muse ke liye)

`content/guides/<slug>.json` banao, phir:

```bash
python3 tools/blog-system/build.py
python3 tools/blog-system/build.py --check
```

## Files

- `admin/index.html` + `admin/config.yml` — Sveltia CMS portal
- `content/guides/*.json` — har guide ki ek content file
- `tools/blog-system/build.py` — builder, Python stdlib only
- `tools/blog-system/templates/guide.html` — guide template
- `.github/workflows/build-site.yml` — publish par auto-build, loop-safe

GENERATED GUIDE CARDS markers delete mat karna. Strategy files repo mein
kabhi nahi jati.
