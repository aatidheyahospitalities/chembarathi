import type { MetadataRoute } from 'next';

import { getBlogSlugs } from './blog/data';
import { SITE_URL } from './lib/metadata';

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getBlogSlugs();

  return [...PATHS, ...slugs.map(slug => `/blog/${slug}`)].map(path => ({
    url: `${SITE_URL}${path}`,
  }));
}
