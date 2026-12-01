# Content inventory: justhelpafrica.org on Squarespace

Fetched 1 December 2026 from the live site and its sitemap. The copy of every page is in `content/squarespace/*.md` with its source URL; every photo is listed in `content/squarespace/photos.json` (139 unique images, 100 with alt text, 18 logos or graphics).

There is **no blog** on the current site. What exists to migrate is: project write-ups, event listings, founder bios, programme pages, the store, and the photographs.

## Every current URL and where it goes on the new site

| Current URL | What is there | New home | Action |
|---|---|---|---|
| `/` | Hero, three focus areas, donate CTA | `/` | Rewrite |
| `/our-mission` | Mission, roots, "It starts with water" | `/about` | Migrate copy |
| `/team` | Six people, two countries | `/about#team` | Migrate, add board and documents |
| `/tunji-soroye` | Founder bio, first person | `/stories/tunji` | Migrate |
| `/zikki-munyao` | Managing Director bio | `/stories/zikki` | Migrate |
| `/projects` | Programme overview (wells, schools, Dreams Tournament, 2023 and 2024 galleries) | `/our-work` | Migrate copy, split galleries into project pages |
| `/water-wells` | Why water, how the solar boreholes work, training the community | `/our-work/clean-water` | Migrate |
| `/project/school-improvements` | Why schools, infrastructure, supplies, "lasting commitment" | `/our-work/education` | Migrate |
| `/dreams-tournament` | Tournament history since 2021, female athletes day | `/events/dreams-tournament` | Migrate |
| `/jah-2023-projects` | Arinkinkin borehole, I.M.G Primary School Eleta | `/projects/2023` and one page per project | Migrate into data |
| `/jah-2024-projects` | Amurire borehole, Araromi Aperin two classrooms, 2024 tournament | `/projects/2024` and one page per project | Migrate into data |
| `/jah-2025-projects` | Araromi Aperin full renovation, Lana borehole, 2025 tournament | `/projects/2025` and one page per project | Migrate into data |
| `/all-our-projects` | Duplicate of the 2025 page | `/projects` | Redirect only |
| `/events` | Five events 2024 to 2026 | `/events` | Migrate |
| `/events/2024-golf-tournament` | Club at Glenmore, Oct 2024 | `/events/2024-golf-tournament` | Migrate |
| `/events/donor-appreciation-dinner` | Old Metropolitan Hall, Mar 2025 | `/events/2025-donor-dinner` | Migrate |
| `/events/common-house-happy-hour` | May 2025, hosted by Tunji, Zikki and Eze | `/events/2025-common-house` | Migrate |
| `/events/7fmk6u8dmjpdzxd5xlvzmog7hijma6` | "An Evening to Support JHA", The Vault, May 2025 | `/events/2025-evening-at-the-vault` | Migrate |
| `/events/2026-golf-tournament` | Old Trail Golf Course, Crozet, 29 Oct 2026 | `/events/2026-golf-tournament` | Migrate |
| `/2025-golf-registration` | Registration product page ($125) | `/events/golf` | Decide: keep registration in the new payment flow |
| `/support-us`, `/donate` | Squarespace donation block: $10 to $100 presets, one-time / monthly / quarterly / annual, 3% fee cover | `/donate` | Rebuild on the new processor |
| `/store` and `/store/p/*` | Six products: golf registration, Borders tee, golf towel, handmade African clutch, logo hat, one more | `/store` or retire | Decision needed |
| `/contact` | Email only | `/contact` | Migrate |
| `/terms-privacy` | Legal | `/terms` | Migrate |
| `/cart`, `/home` | Squarespace system pages | | Redirect to `/` |

Redirects are permanent (301). The event with the random slug is the only URL whose new name is a judgement call.

## Facts learned that change the plan

- **Kenya is already live, not future.** The site names a lab project at Mbaikini Girls' High School in Wamunyu, Kenya, with the lab finished in 2024 and a dining facility completed in August 2025 (per the founders). The v1 dashboard says "all in Ibadan, Nigeria so far", which is wrong. Kenya needs its own project records and map pins.
- **The Dreams Tournament dates from 2021**, at Lekan Salami Stadium, Ibadan, with 30 to 40 players; a female athletes' day was added in the second year. The dashboard starts the youth programme at 2024.
- **Events are a real programme.** Annual charity golf tournament (2024 Glenmore, 2026 Old Trail), donor dinners, a Common House gathering. The 2026 golf page states the 2026 goal: new wells and "more than double our educational impact".
- **Arinkinkin people-served figure conflicts.** The 2023 projects page says a community of over 10,000; the water wells page says over 7,000 villagers. The new site needs one number with a source.
- **Team on the site:** Tunji Soroye (Founder and Executive Director), Zikki Munyao (Philanthropy Director on the team page, Managing Director on the bio page: pick one), Jennifer King (Board Member, USA), Eze Amos (Advocacy Director and Photographer), Olufemi Donald (Chief Engineer, Nigeria), Muhammed Nurudeen (Director of Site Selection and Community Engagement, Nigeria). The team page has a typo, "Dhotographer".
- **Legal line in use:** "Just Help is a 501c(3) Nonprofit Public Charity. © 2026. Just Help, Inc. All Rights Reserved. Photography: Eze Amos." No EIN is published anywhere on the site.
- **Donations** run through Squarespace's donation block. The processor underneath is Stripe or PayPal, set in the Squarespace commerce settings; it is not visible from outside. Donation history exports from there.
- **A "Founding Partners" graphic** on the home page shows Four Corners Real Estate Solutions. Confirm the partner list before it goes on the new site.
- **Newsletter** sign-up ("See Your Impact. Clear, honest progress. Sent occasionally.") is a Squarespace form block; the list lives in Squarespace Email Campaigns or wherever the form forwards. Needs confirming.
- **Fonts** are Cubano (headings, buttons, wordmark) and Fenwick (body, weight 300), via Adobe Fonts. See `docs/STYLE.md` for the licensing decision.

## Photos

139 unique images on the Squarespace CDN. The strongest sets are the project galleries: 22 images on the 2023 page, 27 on 2024, 32 on 2025, 11 on the water wells page, 9 on the Dreams Tournament page. Filenames are descriptive (for example `clean-water-solar-borehole-amurire-village-community-celebration-2024.JPG`), which makes mapping to projects straightforward. Originals are fetched from the manifest at build time and resized; they are not committed at full size.
