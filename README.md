# Just Help Africa — Impact Dashboard

Public impact dashboard for [Just Help Africa](https://www.justhelpafrica.org), a 501(c)(3) delivering clean water, safe schools, and lasting change in underserved communities across Africa.

**Live site:** https://just-help-africa.github.io/jha-impact-dashboard/

## What it shows
- Every completed project since 2023, with photos, people served, and a link to its source page
- Impact year over year, with a 2027 goals column
- Where the work is (map)
- A gift translator (dollars to people served)
- 2027 goals by focus area: clean water, education, healthcare
- Community pulse (newsletter and giving signals, once connected)

## How it works
`index.html` is a single self-contained page. All project data lives in the `DATA` block near the bottom of the file; edit that block (or, in the next version, `data.json`) and the page redraws itself. No build step. Every push to `main` deploys to GitHub Pages.

## Roadmap
1. Move `DATA` to `data.json` and add real project costs and 2027 targets
2. Nightly GitHub Action: pull Stripe totals and newsletter stats
3. Donor sign-in: each donor sees the project their gift funded
4. Custom domain: impact.justhelpafrica.org

Photos by Eze Amos. Brand colours and typography follow justhelpafrica.org.
