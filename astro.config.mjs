import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// SITE_BASE is '/jha-impact-dashboard' while the site is served from the
// GitHub Pages project URL, and '/' once the custom domain is attached.
const base = process.env.SITE_BASE || '/';

// Every URL that existed on the Squarespace site keeps working.
const redirects = {
  '/home': '/',
  '/our-mission': '/about',
  '/team': '/about',
  '/tunji-soroye': '/stories/tunji',
  '/zikki-munyao': '/stories/zikki',
  '/projects-overview': '/our-work',
  '/water-wells': '/our-work/clean-water',
  '/project/school-improvements': '/our-work/education',
  '/dreams-tournament': '/events/dreams-tournament',
  '/jah-2023-projects': '/projects/2023',
  '/jah-2024-projects': '/projects/2024',
  '/jah-2025-projects': '/projects/2025',
  '/all-our-projects': '/projects',
  '/support-us': '/donate',
  '/2025-golf-registration': '/events/2026-golf-tournament',
  '/events/7fmk6u8dmjpdzxd5xlvzmog7hijma6': '/events/2025-evening-at-the-vault',
  '/events/common-house-happy-hour': '/events/2025-common-house',
  '/events/donor-appreciation-dinner': '/events/2025-donor-dinner',
  '/terms-privacy': '/terms',
  '/upcoming': '/fund',
  '/upcoming-projects': '/fund',
};

// Redirect targets need the base prefix too while the site lives under the project URL.
const prefix = base.replace(/\/$/, '');
const prefixedRedirects = Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, prefix + to]));

export default defineConfig({
  site: 'https://www.justhelpafrica.org',
  base,
  trailingSlash: 'ignore',
  redirects: prefixedRedirects,
  build: { format: 'directory' },
  integrations: [react()],
});
