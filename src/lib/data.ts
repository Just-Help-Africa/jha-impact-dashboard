import projectsJson from '../../data/projects.json';
import orgJson from '../../data/org.json';
import eventsJson from '../../data/events.json';
import goalsJson from '../../data/goals.json';
import givingJson from '../../data/giving.json';
import stripeLinksJson from '../../data/stripe-links.json';
import raisedJson from '../../data/raised.json';
import videosJson from '../../data/videos.json';
import type { ImageMetadata } from 'astro';

export type AreaKey = 'water' | 'education' | 'youth' | 'health';
export type Stage = 'proposed' | 'funding' | 'in-progress' | 'launched' | 'verified';

export interface Project {
  slug: string;
  year: number;
  area: AreaKey;
  stage: Stage;
  name: string;
  place: string;
  country: string;
  lat: number | null;
  lng: number | null;
  people: number | null;
  peopleNote: string;
  cost: number | null;
  /** True when the cost is a round figure; the page then says "About". */
  costApprox?: boolean;
  /** Replaces "Total project cost" under the figure, e.g. to say whose figure it is. */
  costNote?: string;
  budget?: number | null;
  raised?: number;
  summary: string;
  story: string[];
  note?: string;
  hero: string | null;
  photos: string[];
  photoNote?: string;
  source: string | null;
  checkins: { date: string; note: string; photo?: string }[];
  needs?: string[];
  paysFor?: string[];
  videos?: string[];
  stageNote?: string;
  /** Listed, but left out of the totals until the team confirms the details. */
  detailsPending?: boolean;
  sourceNote?: string;
  figures?: { file: string; alt: string; caption: string }[];
}

export const org = orgJson;
export const events = eventsJson;
export const goals = goalsJson;
export const areas = projectsJson.areas as Record<AreaKey, { label: string; plural: string; icon: string }>;

// Giving configuration, Stripe payment links and nightly totals.
export const giving = givingJson;
export const stripeLinks = stripeLinksJson as { mode: string | null; generatedAt: string | null; siteUrl: string | null; links: Record<string, string> };
export const raised = raisedJson as { updatedAt: string | null; mode: string | null; totals: Record<string, { amount: number; gifts: number; donors: number }> };
export const stripeReady = Object.keys(stripeLinks.links).length > 0;
export const videos = videosJson as { intro: string; videos: { title: string; date?: string; url: string; project?: string; note?: string }[] };
export const social = (org as any).social as Record<string, string | null>;
export const socialLinks = Object.entries(social).filter(([, v]) => v) as [string, string][];

// Absolute URL for a page, for sharing and link previews.
// While the site is served from the GitHub Pages project URL the origin is github.io; after cutover it is the custom domain.
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
export const siteUrl: string = import.meta.env.PUBLIC_SITE_URL || (basePath ? 'https://just-help-africa.github.io' : 'https://www.justhelpafrica.org');
export const absolute = (path: string) => siteUrl + basePath + path;

// Projects, with raised totals merged from the nightly Stripe sync (amounts in dollars).
export const projects = (projectsJson.projects as Project[]).map((p) => {
  const t = raised.totals[p.slug];
  return t ? { ...p, raised: Math.round(t.amount / 100), gifts: t.gifts, donors: t.donors } : p;
}) as (Project & { gifts?: number; donors?: number })[];
export const rates = projectsJson.rates;
export const asOf = projectsJson.asOf;
export const firstYear: number = projectsJson.firstYear;
export const milestones = projectsJson.milestones as { year: number; title: string; text: string }[];

import photoIndex from '../assets/photos/index.json';
const credits: Record<string, string | null> = Object.fromEntries(photoIndex.map((r: any) => [r.file, r.credit ?? null]));
export const photoCredit = (name: string | null | undefined) => (name ? credits[name] || null : null);

export const completed = projects.filter((p) => p.stage !== 'proposed' && p.stage !== 'funding');
export const proposed = projects.filter((p) => p.stage === 'proposed' || p.stage === 'funding');
export const years = [...new Set(completed.map((p) => p.year))].sort();

const counted = completed.filter((p) => !p.detailsPending);
export const totals = {
  people: counted.reduce((a, p) => a + (p.people || 0), 0),
  boreholes: counted.filter((p) => p.area === 'water').length,
  schools: counted.filter((p) => p.area === 'education').length,
  tournaments: counted.filter((p) => p.area === 'youth').length,
  communities: new Set(counted.filter((p) => p.area !== 'youth').map((p) => p.place)).size,
  countries: new Set(counted.map((p) => p.country)).size,
  firstYear: projectsJson.firstYear as number,
  lastYear: Math.max(...counted.map((p) => p.year)),
};

// Every photo in src/assets/photos, keyed by file name, as Astro image metadata.
const glob = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.jpg', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(glob).map(([path, mod]) => [path.split('/').pop() as string, mod.default]),
);
export const photo = (name: string | null | undefined) => (name ? photos[name] : undefined);

export const fmt = (n: number | null | undefined) => (n == null ? 'not stated' : n.toLocaleString('en-US'));
export const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export const stageLabel: Record<Stage, string> = {
  proposed: 'Proposed',
  funding: 'Funding',
  'in-progress': 'In progress',
  launched: 'Launched',
  verified: 'Verified',
};
export const fmtDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
