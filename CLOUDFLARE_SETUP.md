# standarddeviationcalculatorlab.com: build and deploy notes

## What this build contains
- Astro 5 static site with 13 calculators in 4 silos (Standard Deviation, Averages, Spread, Advanced), a shared stats engine (build-time default example + live in-browser results), generated SVG charts, a methodology page and trust pages (About, Author, Editorial Policy, Disclaimer, Privacy, Terms, Contact, 404).
- 30 guides: 10 live at launch and 20 scheduled two per day (exact times in PUBLISH_SCHEDULE.md).
- Logo, favicons, OG and featured images, sitemap index + pages + guides, llms.txt, robots.txt, `_headers`, `_redirects` (cannibalization redirects).

## Deploy
1. Push to GitHub (never commit `.env`).
2. Cloudflare Pages: Framework Astro, build `npm run build`, output `dist`, Node 20+.
3. Env vars: PUBLIC_WEB3FORMS_KEY (Web3Forms key for the contact destination email), optional PUBLIC_TURNSTILE_SITEKEY.
4. Custom domain standarddeviationcalculatorlab.com (apex primary, www to apex 301).
5. Pages > Settings > Builds > Deploy hooks: create a hook, save the URL as GitHub secret CLOUDFLARE_DEPLOY_HOOK.
6. Submit https://standarddeviationcalculatorlab.com/sitemap.xml in Google Search Console and Bing Webmaster.

## Scheduled publishing
Each guide has an exact `pubDate` (ISO date-time with +05:00). A build only includes guides whose time has passed. The workflow `.github/workflows/daily-build.yml` runs hourly, compares the guides due now with the guides in the live sitemap, and only triggers the deploy hook when something is due (about 2 builds per day). Manual run: Actions > Scheduled publish > Run workflow (tick "force" to rebuild anyway). To move or add a guide, edit its `pubDate` in `src/content/guides/*.md`.

## Checks
`npm install && npm run build && npm run verify` must finish with `problems: 0`. `npm run build` also copies the 404 page to `/404/` (postbuild).

## Known limits
Quartiles use the median-of-halves method (median excluded when n is odd). Excel's QUARTILE.INC can differ; the methodology page and the Excel guide say so.
