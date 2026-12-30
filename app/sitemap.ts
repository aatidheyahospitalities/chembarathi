import type { MetadataRoute } from 'next';

import { getBlogSlugs } from './blog/data';
import { SITE_URL } from './lib/metadata';
import { STAYS } from './lib/resort';

export const revalidate = 600;

/** Pages that are not blog posts. Add a new page here when it goes live. */
const PATHS = [
  '',
  '/stay/private-pool-villa',
  '/stay/honeymoon-suite-jacuzzi',
  '/stay/forest-mountain-view-cottages',
  '/honeymoon',
  '/rates',
  '/infinity-pool',
  '/couples-policy-faq',
  '/near/edakkal-ambalavayal-vaduvanchal',
  '/location',
  '/reviews',
  '/about',
  '/experience',
  '/gallery',
  '/contact',
  '/blog',
  '/policy',
];

/**
 * When the text or prices on the pages we write here last changed. The other
 * pages are edited in Contentful, so they carry no date.
 */
const LAST_CHANGED = '2026-12-30';
const DATED =
  /^\/(stay|near|honeymoon|rates|infinity-pool|couples|location|reviews|gallery)/;

/** Pictures to list for image search. */
const IMAGES: Record<string, string[]> = {
  '/stay/private-pool-villa': [
    STAYS.villa.image,
    '/pages/private-pool-villa-from-above.jpg',
  ],
  '/stay/honeymoon-suite-jacuzzi': [STAYS.suite.image],
  '/stay/forest-mountain-view-cottages': [
    '/cottages/premium-cottage-mountain-view.jpg',
    STAYS.poolMountain.image,
    '/pages/cottage-stone-path.jpg',
  ],
  '/honeymoon': ['/cottages/deluxe-cottage-lawn-view.jpg'],
  '/infinity-pool': [
    '/pages/infinity-pool-valley.jpg',
    '/pages/infinity-pool-sky.jpg',
    '/gallery/masonry/8.jpg',
    '/gallery/masonry/10.jpg',
  ],
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getBlogSlugs();

  return [
    ...PATHS.map(path => ({
      url: `${SITE_URL}${path}`,
      ...(DATED.test(path) && { lastModified: LAST_CHANGED }),
      ...(IMAGES[path] && {
        images: IMAGES[path].map(image => `${SITE_URL}${image}`),
      }),
    })),
    ...slugs.map(slug => ({ url: `${SITE_URL}/blog/${slug}` })),
  ];
}
