/** The related-page links, so a page only has to name the ones it wants. */
const PAGES = {
  areas: {
    label: 'Resorts in Wayanad',
    href: '/resorts-in-wayanad',
    note: 'Which area to stay in, and what to ask',
  },
  villa: {
    label: 'Private Pool Villa',
    href: '/stay/private-pool-villa',
    note: 'A pool of your own, for two',
  },
  rates: {
    label: 'Room rates',
    href: '/rates',
    note: 'What is included, and how to see the rate',
  },
  honeymoon: {
    label: 'Honeymoon resort',
    href: '/honeymoon',
    note: 'Rooms for couples and what to arrange',
  },
  couples: {
    label: 'Couple resort in Wayanad',
    href: '/couples-policy-faq',
    note: 'Rooms for two, privacy and house rules',
  },
  location: {
    label: 'How to reach us',
    href: '/location',
    note: 'Routes from the airport and nearby cities',
  },
  nearby: {
    label: 'What is nearby',
    href: '/near/edakkal-ambalavayal-vaduvanchal',
    note: 'Edakkal Caves, Ambalavayal and waterfalls',
  },
  pool: {
    label: 'The infinity pool',
    href: '/infinity-pool',
    note: 'Shared by all staying guests',
  },
  reviews: {
    label: 'Guest reviews',
    href: '/reviews',
    note: 'What guests say, and where to read more',
  },
} as const;

export function pageLinks(...keys: (keyof typeof PAGES)[]) {
  return keys.map(key => PAGES[key]);
}
