# justhelpafrica.org

The website of [Just Help Africa](https://www.justhelpafrica.org), a 501(c)(3) delivering clean water, safe schools and healthcare in Nigeria and Kenya. The site is a public ledger: every project since 2021 with its photos, its people and its cost, and a marketplace for funding the next one.

**Preview (GitHub Pages):** https://just-help-africa.github.io/jha-impact-dashboard/

## Read first

- `docs/VISION.md`: what we are building and why, donor questions, the project lifecycle, phases, open decisions.
- `docs/STYLE.md`: fonts (Cubano, Fenwick via Adobe Fonts), the black-and-white palette, logo rules, voice.
- `docs/CONTENT-INVENTORY.md`: every old Squarespace URL and where it now redirects.
- `docs/DONATIONS.md`: how per-project giving works on Stripe and how to switch it on.

## How the site is built

Astro, static output, no server. Pages render from JSON in `data/`:

| File | What it holds |
|---|---|
| `data/projects.json` | One record per project: year, area, place, people, cost, stage, story, photos, source, check-ins. Also the 2027 proposed projects. |
| `data/org.json` | Legal line, contact, founders and their bios, team, documents. |
| `data/events.json` | Events, past and upcoming. |
| `data/goals.json` | 2027 targets by area. |
| `data/giving.json` | Funds, preset amounts and frequencies for the donate page. |
| `data/stripe-links.json` | Stripe Payment Links, written by `scripts/stripe-setup.mjs`. |
| `data/raised.json` | Totals per fund, written nightly by the Stripe sync workflow. |

Photos live in `src/assets/photos/` (resized to 1800px) and are referenced by file name from the JSON. `src/assets/photos/index.json` lists every photo with its original Squarespace URL and the page it came from. Astro resizes and converts them at build time.

To add a project: add a record to `data/projects.json`, drop its photos in `src/assets/photos/`, push. The ledger, the dashboard, the map, the year pages and the fund page all update.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
```

Environment variables:

- `SITE_BASE`: `/jha-impact-dashboard` while served from the GitHub Pages project URL, `/` once the custom domain is attached. The workflow sets it.
- `PUBLIC_ADOBE_FONTS_KIT`: the Adobe Fonts web project id that serves Cubano and Fenwick. Without it the site falls back to Lilita One and Nunito. Set it as the repository variable `ADOBE_FONTS_KIT`.

Every push to `main` builds and deploys to GitHub Pages.

## Migration status

- [x] Content, photos and copy exported from Squarespace (`content/squarespace/`)
- [x] New site: home, our work, projects ledger and project pages, fund a project, impact dashboard, stories, events, about, donate, store, contact, terms
- [x] Redirects for every old URL
- [ ] Adobe Fonts kit id
- [ ] Project costs, 2027 budgets, EIN and documents from the founders
- [x] Per-project giving on Stripe: donate widget, setup script, nightly totals sync (see `docs/DONATIONS.md`)
- [ ] Run the Stripe setup in test mode, then live, and add the `STRIPE_SYNC_KEY` secret
- [ ] Newsletter sign-up form
- [ ] Custom domain and DNS cutover

Photographs are credited per image in `src/assets/photos/index.json`.
