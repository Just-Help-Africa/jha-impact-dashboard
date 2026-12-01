# Where things stand

*Updated 1 December 2026, after the first round of feedback.*

## Live

https://just-help-africa.github.io/jha-impact-dashboard/ deploys from `main` on every push. The whole new site is there: home, our work, projects ledger, fund a project, impact dashboard, stories, events, about, donate, store, contact, terms. Mobile tested. Every old Squarespace URL redirects.

## Decisions made

- Astro is the shell; React only for interactive pieces (the donate widget is the first).
- Adobe Fonts for Cubano and Fenwick. Kit id not yet provided.
- Store stays, linking to the Squarespace shop for now.
- Timeline starts May 2022. Basketball roots are mentioned without earlier dates.
- Zikki Munyao: Co-founder and Managing Director, from Nairobi. Tunji Soroye: Founder and Executive Director, from Ibadan. Only these two have bios.
- The former team member is removed everywhere; photographs are credited per image (`credit` field in `src/assets/photos/index.json`).
- Mbaikini Girls' High School, Wamunyu: lab 2024, dining facility August 2025.
- Stripe is the processor. Per-project giving is built and deployed in fallback mode.
- Feedback round one: "Fund a project" is now "Upcoming projects"; each upcoming project has a shareable page with photos, what the community needs and what donations pay for (`needs`, `paysFor` in `data/projects.json`, drafted, to be confirmed). Cost lines removed everywhere unless a real figure exists. Field videos page plus per-project video embeds (`data/videos.json`, YouTube or Vimeo links). Social links in the footer (Instagram and LinkedIn set; Facebook, YouTube, X slots empty), share buttons on every project page, link previews with the project photo. How to add content: `docs/CONTENT.md`.

## Paused here

The Stripe setup script has not been run. It needs a restricted key created in Stripe **test mode** with write access to Products, Prices and Payment Links. Steps are in `docs/DONATIONS.md`. The sequence is: run setup in test mode, deploy, make a $5 test gift with card 4242 4242 4242 4242, run the sync with a test read-only key, check `data/raised.json`, then repeat live and add the `STRIPE_SYNC_KEY` repository secret.

## Waiting on the founders

1. Adobe Fonts kit id → repository variable `ADOBE_FONTS_KIT`.
2. Stripe test-mode restricted key (above).
3. Photos of the Mbaikini dining facility.
4. Costs for each completed project; budgets for the four 2027 projects (`budget` in `data/projects.json`).
5. EIN, determination letter, Form 990 → `data/org.json` documents.
6. Arinkinkin: 7,000 or 10,000 people.
7. Confirm the per-photo credit list (95 credited to the photographer; the rest uncredited).
8. Whether any 2027 project is in Kenya rather than Nigeria.
9. Village photos and confirmed needs for each 2027 project, so the drafted lists can be replaced.
10. Facebook, YouTube or X links, if any; the first field videos (YouTube or Vimeo links).

## Next build steps, in order

1. Run Stripe setup (test, then live) and turn the nightly sync on.
2. Newsletter sign-up form once the email tool is chosen.
3. Custom domain: add CNAME, set `SITE_BASE` to `/` in the Pages workflow, move DNS from Squarespace, cancel Squarespace.
4. First twelve-month check-ins on the three wells, published on their project pages.

## How to resume

Open the repository in a new session on the `jha-impact-dashboard` cloud environment. Read this file, then `docs/VISION.md`, `docs/STYLE.md` and `docs/DONATIONS.md`. Work on the `claude/optimistic-hypatia-3o9qs6` branch or a new one; merge to `main` to deploy.
