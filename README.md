# Prashant Mishra — Personal Academic & Engineering Portfolio

Static personal homepage and research portfolio for **Prashant Mishra** (M.Tech in Electronics & Signal Processing, IIT Indore), hosted on Vercel at [https://prashantmishra-homepage.vercel.app/](https://prashantmishra-homepage.vercel.app/).

## Architecture

This repository uses a **zero-build static web stack** (no Node.js bundler, no framework compilation step, no `package.json`):

- **Semantic HTML5** across six clean-routed pages (`index.html`, `research.html`, `projects.html`, `about.html`, `achievements.html`, `contact.html`)
- **Modular CSS3** built on Material 3 / Google Research design tokens (`css/tokens.css`) and light/dark responsive styles (`css/style.css`)
- **Deferred Vanilla JS** consuming a single verified data source (`js/data/portfolio-data.js` exporting `window.PORTFOLIO_DATA`) via lightweight core and section renderer modules (`js/core/*`, `js/renderers/*`, `js/main.js`)
- **SEO & Brand Assets**: `assets/favicon.svg`, `robots.txt`, and `sitemap.xml`

## Vercel Clean URLs

`vercel.json` configures:

- `"cleanUrls": true` and `"trailingSlash": false`, serving:
  - `/` (`index.html`)
  - `/research` (`research.html`)
  - `/projects` (`projects.html`)
  - `/about` (`about.html`)
  - `/achievements` (`achievements.html`)
  - `/contact` (`contact.html`)
- Security response headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`)

HTML navigation links keep `.html` suffixes so local static servers work without rewrite rules, while Vercel serves clean paths and the JS nav module normalizes both forms when highlighting active routes.

## Editing Portfolio Content

All structured portfolio content (profile metadata, metrics, news, research pillars, publications, engineering systems, teaching/service, timeline, achievements, skills, and navigation) lives in:

- **`js/data/portfolio-data.js`** (`window.PORTFOLIO_DATA`)

Common updates:

1. **Profile portrait**: Place an image at `assets/profile.jpg` and update `profile.profileImage` from `null` to `'assets/profile.jpg'`. While `null`, the UI displays a geometric `PM` monogram.
2. **Academic profiles & email**: Populate `profile.scholarUrl`, `profile.orcidUrl`, or `profile.institutionalEmail` when verified. Verify `profile.email` (`prashant56m@gmail.com` vs `prashant66m@gmail.com` noted inline).
3. **Publications & BibTeX**: Fill in optional `year`, `venue`, `doi`, `links`, and `bibtex` fields in `publications` as manuscripts are accepted or archival metadata becomes available. Fields left `null` are omitted cleanly in the UI.
4. **Projects & Teaching**: Append entries to `projects` or `teachingAndService` (set `verified: true` for active teaching/service items).

## Local Preview & Verification

Serve the repository directly with any static file server and validate JavaScript syntax with Node:

```bash
# Syntax-check the data module
node --check js/data/portfolio-data.js

# Serve locally on http://localhost:8000
python3 -m http.server 8000
```
