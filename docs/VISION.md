# Just Help Africa: from a website to a proof-of-work platform

*Working brief, December 2026. Written to be argued with. Edit freely.*

## 1. What we are building, in one paragraph

Just Help Africa (JHA) is a 501(c)(3) founded by two children of Africa: Tunji Soroye, who grew up in Ibadan, Nigeria and played his way from a local tournament to the University of Virginia, and Zikki Munyao, who came to the US from Kenya, served in the US Army and has built teams and nonprofits since. Since 2021 JHA has run the Dreams basketball tournament in Ibadan; since 2023 it has put solar boreholes, renovated classrooms and school supplies into communities around Ibadan, and a science lab (2024) and dining facility (2025) into Mbaikini Girls' High School in Wamunyu, Kenya, with the founders on the ground at every launch. The new justhelpafrica.org turns that record into the organisation's core asset: a public, running ledger that shows every project funded, what it cost, who it reached, and whether it is still working, and that lets a donor fund the *next* well, school or clinic directly and watch it happen. The site replaces Squarespace, keeps the black-and-white identity and the Squarespace typefaces, and lets photography carry the colour.

The thesis: **a small nonprofit that shows its work beats a large one that describes it.** Trust is the product. Projects are the proof.

## 2. The questions donors are really asking

Everything on the site should answer one of these. If a page does not answer a donor question, it is decoration.

### Corporate and foundation donors (the five- and six-figure gifts)

1. **Are you real and are you compliant?** 501(c)(3) determination letter, EIN, latest Form 990, board list, conflict-of-interest and child-safeguarding policies, all one click from the footer.
2. **What fraction of my dollar reaches the ground?** Programme vs. overhead split, shown per year and per project, with the founders' own travel named rather than hidden.
3. **Can we restrict our gift to one project, and can we put our name on it?** A funded well becomes "the X Foundation borehole at Lana Village" on the plaque, on the project page and in the annual report.
4. **What are the outcomes, not the outputs?** Not "one borehole" but "10,000 people, 0 waterborne-illness clinic visits in month 6, girls' attendance up". Even a rough baseline beats none.
5. **Will it still work in three years?** Maintenance plan, who owns the asset, who is trained, what the repair fund is. A 12-month "still flowing" check-in on every water project is the single most persuasive thing we can publish.
6. **What will we get back?** A dated report with photos, a site visit option, a line in their CSR report they can copy. Matching-gift eligibility (Benevity, Double the Donation) is a yes/no they look for.
7. **What is your theory of change and why these three areas?** Water first (health and time), then school (the time freed goes to learning), now healthcare (the clinic closes the loop). One paragraph, one diagram.

### Individual donors (the $100 to $10,000 gifts)

1. **Where exactly does my money go?** A project, a place on a map, a face, a date.
2. **Can I fund a specific thing, and will I know when it is done?** Yes: pick a project, see the bar fill, get the launch photos.
3. **Who are you, really?** The founders' story, told in the first person, with the communities they come from.
4. **Is it tax-deductible and will I get a receipt?** Instantly, with the EIN on it.
5. **What happened to last year's gift?** The ledger answers this without anyone writing an email.
6. **Can I give monthly, in honour of someone, or as a gift?** Three toggles on one donate form.
7. **Why you and not a big charity?** Because the founders go themselves, because there is no field office to fund, because every number here links to its source.

### Friends, diaspora and the curious (the $25 gifts and the shares)

1. **What does $50 actually do?** The gift translator, with real costs.
2. **Can I follow along?** Field notes, Instagram, newsletter, event dates.
3. **Can I come?** Launch trips and the annual basketball tournament are invitations, not just reports.
4. **Can I bring my company, church, school or team?** A "fund a project together" page with a shareable progress bar.

## 3. The proof mechanic: a project lifecycle every donor can see

Each project moves through visible stages, and each stage publishes something.

| Stage | What the site shows | Source of truth |
|---|---|---|
| Proposed | Need statement, community, budget, target date, what "done" means | Founders' project sheet |
| Funding | Progress bar, donor count, days to target | Payment processor totals, synced nightly |
| In progress | Dated field photos, spend to date vs budget | Field team posts |
| Launched | Launch-day photos and video, community testimony, cost breakdown (materials, labour, transport, contingency) | Launch report |
| Verified | 6- and 12-month check-ins: still working, people using it, repairs made | Field visit or local caretaker call |

"Verified" is the stage no other small nonprofit publishes. It is also cheap: one phone call and one photo per project per year.

## 4. Site map

```
justhelpafrica.org
├── Home            Mission, one running total, the three focus areas, the next projects to fund
├── Our work
│   ├── Clean water     Why, how a solar borehole works, every well, the 12-month check-ins
│   ├── Education       Why, every school in Nigeria and Kenya, pupils reached
│   └── Healthcare      New for 2027: the case, the plan, the first clinic
├── Projects        The ledger. Filter by year (2023 to 2026) and area. One page per project.
├── Fund a project  The 2027 marketplace: Well 1, Well 2, a school, a medical facility, each with target, raised, place and plan
├── Impact          The dashboard (this repo today), rebuilt in black and white
├── Stories         Founders' story, community voices, field notes from launch trips
├── Events          Dreams Tournament, annual golf tournament, donor dinners, launch trips
├── Store           Merchandise and golf registration, if kept (decision needed)
├── About           Team, board, 501(c)(3) documents, financials, policies, FAQ
└── Donate          One form: one-time or monthly, choose a project or "where most needed", honour gift
```

Every existing Squarespace URL gets a permanent redirect; the full map is in `docs/CONTENT-INVENTORY.md`. There is no blog to migrate. The project write-ups, events, bios, programme pages and 139 photographs are the migration.

## 5. Design direction

- **Black and white only.** Ink on paper. No brand accent colour. The current dashboard's lime and the four area colours go; area is shown by an icon and a label.
- **Photography is the colour.** Full-bleed, unretouched field photos, each credited to its photographer. Every project card leads with a photo.
- **The typefaces, kept.** Cubano for headings, buttons and the wordmark; Fenwick at weight 300 for body. Both are Adobe Fonts served today through Squarespace, so the new site needs its own licence (see `docs/STYLE.md`). The logo is never retyped.
- **Numbers are large and sourced.** Every statistic carries a footnote link. Where a figure is not published, the page says "not stated" rather than estimating.
- **Simple, fast, honest.** No carousels, no stock imagery, no pop-ups. One call to action per screen.

## 6. Technical plan

Principle: a two-founder organisation should not run servers. Everything below is static files, free hosting and one payment processor.

- **One repository.** The whole site is built here, in `Just-Help-Africa/jha-impact-dashboard`, which already deploys to GitHub Pages from `main`. The dashboard becomes the `/impact` page of the new site rather than a separate product. The repository can be renamed (for example to `justhelpafrica.org`) at cutover; GitHub redirects the old name.

- **Content as data.** `data/projects.json` (one record per project: year, area, place, coordinates, people, cost, budget, stage, photos, sources, check-ins), `data/goals.json` (2027 targets), `data/org.json` (EIN, board, documents). Pages render from these files.
- **Static site generator.** Astro, building to plain HTML on GitHub Pages at the custom domain. Shared layouts, one template per project, built-in image optimisation. Decided December 2026: Astro stays as the shell for the whole site; React comes in, as Astro islands, when the donation and project-funding flow is built. No full React app unless the site grows a logged-in donor experience that needs a database.
- **Donations.** Stripe Checkout with one Payment Link per fundable project plus a general fund; recurring and honour gifts are native. A nightly GitHub Action reads Stripe totals and writes `data/raised.json`, so progress bars update without anyone touching the site. (If JHA already uses another processor, we read from that instead.)
- **Photos and updates.** Field team drops dated photos and a short note into a folder or form; a small script adds them to the project record.
- **Newsletter.** Keep whichever tool is in use; the site embeds its sign-up and reads subscriber counts nightly for the community pulse.
- **No donor logins yet.** Receipts link straight to the project page the gift funded. A sign-in area comes only when there is something a public page cannot show.

## 7. Phases

| Phase | Outcome | Rough effort |
|---|---|---|
| 0. Foundation | Cloud environment, content inventory of justhelpafrica.org, answers to the open questions below | Days |
| 1. Data | Every 2023 to 2026 project in `data/projects.json` with costs, people, photos, sources; 2027 projects with targets | 1 to 2 weeks (mostly founders supplying numbers) |
| 2. Site | New site built and previewed on GitHub Pages, redirects mapped, black-and-white design system | 2 to 3 weeks |
| 3. Marketplace | Fund-a-project live with Stripe links, nightly totals, receipts linking to project pages | 1 week |
| 4. Cutover | Domain moved from Squarespace, redirects live, Squarespace cancelled | Days |
| 5. Proof loop | First 12-month check-ins published, annual report generated from the ledger | Ongoing |

## 8. Decisions and facts needed from the founders

1. Fonts: Adobe Fonts subscription or buy Cubano and Fenwick web licences outright (see `docs/STYLE.md`).
2. The processor under the Squarespace donation block (Stripe or PayPal, visible in Squarespace commerce settings), and an export of 2023 to 2026 donations.
3. EIN, 501(c)(3) determination letter, latest Form 990, board members.
4. Cost of each completed project (even approximate) so the gift translator uses real rates.
5. 2026 projects completed or underway, with photos. Mbaikini Girls' High School: cost and pupils for the lab (2024) and the dining facility (August 2025), plus photos of the dining facility.
6. 2027 targets and budgets: Well 1, Well 2, the school, the medical facility; locations if known.
7. GPS points for every completed project.
8. Who owns the domain registration and the Squarespace account.
9. Newsletter tool in use and roughly how many subscribers.
10. Photo rights: confirm the per-photo credits in src/assets/photos/index.json are right and that each credited photographer has agreed to use on the new site.
11. Arinkinkin: 7,000 or 10,000 people (the site says both).
12. Zikki's title: Philanthropy Director or Managing Director (the site says both).
13. Keep the store? Keep golf registration online, and through which processor?
14. The founding partners list for the home page.

## 9. What success looks like in twelve months

A corporate giving officer lands on justhelpafrica.org, finds the 990 and the board in two clicks, funds the second 2027 borehole in the company's name, receives dated photos at launch without asking, and twelve months later sees a "still flowing" check-in on the same page. That officer renews without a pitch meeting. That is the whole strategy.
