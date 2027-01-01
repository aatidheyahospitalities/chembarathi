import { STAYS } from './resort';

/**
 * Every page of the site, grouped as in the footer. The footer, the site map
 * page, sitemap.xml and llms.txt are all built from this list, so a new page
 * only has to be added here.
 */

export type SitePage = {
  label: string;
  href: string;
  /** What a visitor finds there, in a sentence. */
  note: string;
};

export type SiteSection = { title: string; pages: SitePage[] };

const { villa, suite, poolMountain, mountain, forest, lawn } = STAYS;

export const SITE_SECTIONS: SiteSection[] = [
  {
    title: 'Suites & Cottages',
    pages: [
      {
        label: villa.name,
        href: villa.path,
        note: 'A villa for two with its own pool.',
      },
      {
        label: suite.name,
        href: suite.path,
        note: 'A four-poster bed and a private jacuzzi.',
      },
      {
        label: poolMountain.name,
        href: poolMountain.path,
        note: 'Looks out on the shared infinity pool and the mountain.',
      },
      {
        label: mountain.name,
        href: mountain.path,
        note: 'A balcony facing the mountain.',
      },
      {
        label: forest.name,
        href: forest.path,
        note: 'On the forest side of the resort.',
      },
      {
        label: lawn.name,
        href: lawn.path,
        note: 'Looks onto the garden and lawn.',
      },
      {
        label: 'Room Rates',
        href: '/rates',
        note: 'What each stay includes, offers, cancellation and how to see the rate for your dates.',
      },
    ],
  },
  {
    title: 'Plan Your Stay',
    pages: [
      {
        label: 'Honeymoon Resort & Packages',
        href: '/honeymoon',
        note: 'Rooms for couples, what is included and what we can arrange.',
      },
      {
        label: 'Resorts in Wayanad: Where to Stay',
        href: '/resorts-in-wayanad',
        note: 'The main areas compared, and what to ask before you book.',
      },
      {
        label: 'Infinity Pool',
        href: '/infinity-pool',
        note: 'The shared pool, who can use it and which room overlooks it.',
      },
      {
        label: 'Couple Resort and House Rules',
        href: '/couples-policy-faq',
        note: 'Rooms for two, privacy, things to do nearby, and the house rules.',
      },
      {
        label: 'Guest Reviews',
        href: '/reviews',
        note: 'Scores from the review sites, and what guests wrote.',
      },
      {
        label: 'How to Reach Us',
        href: '/location',
        note: 'Routes and drive times from the airport and nearby cities.',
      },
      {
        label: 'Near Edakkal Caves',
        href: '/near/edakkal-ambalavayal-vaduvanchal',
        note: 'Places to see around Ambalavayal and Vaduvanchal.',
      },
    ],
  },
  {
    title: 'Quick Links',
    pages: [
      { label: 'Home', href: '/', note: 'The resort at a glance.' },
      { label: 'About', href: '/about', note: 'The story of the resort.' },
      {
        label: 'Experience',
        href: '/experience',
        note: 'Forest walks, yoga, dinners and the pool.',
      },
      {
        label: 'Gallery',
        href: '/gallery',
        note: 'Photos of the rooms, pool and forest.',
      },
      { label: 'Blog', href: '/blog', note: 'Stories and travel notes.' },
      {
        label: 'Contact',
        href: '/contact',
        note: 'Phone, WhatsApp and address.',
      },
    ],
  },
];

/** The policy page is linked by section in the footer, so it sits apart. */
export const POLICY_PAGE: SitePage = {
  label: 'Policies and Terms',
  href: '/policy',
  note: 'Cancellation, refunds, privacy and terms of stay.',
};

export const SITE_MAP_PATH = '/site-map';

/** Each address once, without the links to a part of a page. */
export const PAGE_PATHS = [
  ...new Set(
    [...SITE_SECTIONS.flatMap(section => section.pages), POLICY_PAGE].map(
      page => page.href.split('#')[0]
    )
  ),
];
