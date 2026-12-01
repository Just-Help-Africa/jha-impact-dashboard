# Just Help Africa style guide

Extracted from the live Squarespace site (justhelpafrica.org, template 7.1) on 1 December 2026, plus the founders' direction for the new site. This is the contract every new page is checked against.

## 1. Typography

The site uses two Adobe Fonts (Typekit) families, licensed today through Squarespace's Adobe Fonts bundle.

| Role | Family | Weight | Style | Notes |
|---|---|---|---|---|
| Headings, buttons, site title, the wordmark | **Cubano** | 400 | normal | Heavy rounded display face. The "JUST HELP" in the logo is Cubano. Always uppercase or title case, never italic. |
| Body copy, navigation, forms | **Fenwick** | 300 | normal | Light geometric sans. Letter-spacing 0.05em, line-height 1.5. |
| Meta text (dates, captions, labels) | **Fenwick** | 400 | normal | Letter-spacing 0.01em, line-height 1. |

Sizes on the current site, from a 16px base:

| Token | Size |
|---|---|
| Heading 1 | 3.5rem (56px) |
| Heading 2 | 1.6rem (25.6px) |
| Heading 3 | 1rem |
| Heading 4 | 0.8rem |
| Body | 0.9rem (14.4px) |
| Primary and secondary buttons | 1rem, Cubano |
| Tertiary button | 0.5rem, Cubano |

**Licensing at migration.** Cubano and Fenwick reach the current site through a Squarespace-owned Adobe Fonts kit. Leaving Squarespace means that kit goes away. Two options, decision needed from the founders:

1. An Adobe Fonts subscription (included in any Creative Cloud plan) with a web project that serves both families to justhelpafrica.org. Zero file handling, pageviews are unlimited on current plans.
2. Buy web licences for Cubano (Chandler Van De Water) and Fenwick (Studio K) and self-host the WOFF2 files in this repo. One-time cost, no dependency.

Until that is settled, development uses the closest open stand-ins so layout work is not blocked: **Lilita One** for Cubano and **Nunito** at weight 300/400 for Fenwick. They are declared as fallbacks in the font stack so swapping in the real families is a one-line change.

```css
--font-heading: "cubano", "Lilita One", system-ui, sans-serif;
--font-body: "fenwick", "Nunito", system-ui, sans-serif;
```

## 2. Colour

The founders' direction for the new site: **black and white only. Photography carries the colour.**

| Token | Value | Use |
|---|---|---|
| `--ink` | `#000000` | Text, header, footer, primary buttons |
| `--paper` | `#f3f5f7` | Page background (the current site's "white", a cool off-white) |
| `--white` | `#ffffff` | Cards, reversed text on ink |
| `--ink-60` | `rgba(0,0,0,.6)` | Secondary text, captions |
| `--ink-20` | `rgba(0,0,0,.2)` | Rules, borders, chart gridlines |
| `--ink-8` | `rgba(0,0,0,.08)` | Subtle backgrounds, table stripes |

For reference, the current Squarespace theme also defines an accent steel blue `#416281`, a dark olive `#3f4931` and a grey-green `#94968a`. These are **not** carried over. The lime `#b6e722` in the v1 dashboard was never a site colour and is retired.

Charts follow the same rule: one ink series on paper, with pattern fills or value labels, not hue, to separate categories. Focus areas (water, education, healthcare) are distinguished by an icon and a label.

## 3. Logo

Files in `brand/`:

- `logo-white.png` (1500 x 466, transparent): the primary mark, for use on black or on photography.
- `logo-black.png`: the same mark in ink, for use on paper and white.
- `favicon.png` (600 x 600): the current favicon.

Rules:

- The mark is "JUST" + Africa silhouette + "HELP", set in Cubano. Do not retype it, re-space it, or set it in any other face.
- Minimum clear space around the mark: the height of the letter J on every side.
- Minimum width: 140px on screen.
- Never place the white mark on a light photo without a black overlay behind it, and never recolour it.
- "Just Help Africa" in running text is written as three words with capitals. "JHA" is fine after the first use. The short form on its own is "Just Help".

## 4. Voice

Taken from the copy that already works on the site.

- **The mantra is the brand.** "Just Help is our name, but it is also our mantra." Close sections with it: *Just help.*
- **Short declaratives.** "We listen first. We build what's needed. And we stay involved long after the project is complete."
- **Specific over grand.** Name the village, the number of pupils, the year. "No shortcuts. No assumptions. Just help."
- **First person where a founder speaks**, third person for the organisation.
- **Honest about gaps.** If a number is not published, write "not stated". Never estimate silently.
- Signature lines to keep: "Every Drop. Every Brick. Every Child." · "When a little goes a long way, you just help." · "A little goes a long way." · "Secure donations. Full transparency. Real impact."

Spelling: US English on the site (the organisation is a US charity). Numbers over 999 take a comma.

## 5. Layout

- Content column max 1140px, 20px side gutters, 16px on phones. No horizontal scroll at any width.
- Section rhythm: kicker (meta, uppercase, 0.05em tracking) → heading (Cubano) → one lead paragraph → content.
- One call to action per screen. The primary button is ink on paper or paper on ink, Cubano, uppercase.
- Photos: 3:2 for cards, full-bleed for section openers. Alt text names the place and the year.
- No carousels, no stock imagery, no pop-ups, no auto-playing video.

## 6. Checklist for every new page

1. Headings in Cubano, body in Fenwick at 300.
2. Only ink, paper and white in the UI.
3. The logo file from `brand/`, untouched.
4. Every statistic links to its source or says "not stated".
5. Renders at 375px wide with no horizontal scroll.
6. One primary call to action.
