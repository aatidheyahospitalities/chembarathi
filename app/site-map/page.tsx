import type { Metadata } from 'next';
import Link from 'next/link';

import { getBlogPage } from '@/app/blog/data';
import JsonLd from '@/app/components/JsonLd';
import SectionHeading from '@/app/components/SectionHeading';
import { buildMetadata } from '@/app/lib/metadata';
import { breadcrumbNode, pageNode, resortNode } from '@/app/lib/schema';
import {
  POLICY_PAGE,
  SITE_MAP_PATH,
  SITE_SECTIONS,
  type SiteSection,
} from '@/app/lib/sitePages';

export const revalidate = 600;

const TITLE = 'Site Map: All Pages | Chembarathi Wayanad';
const DESCRIPTION =
  'Every page of the Chembarathi Wayanad website in one list: rooms and rates, honeymoon stays, directions, places nearby, policies and stories.';

export const metadata: Metadata = buildMetadata({
  path: SITE_MAP_PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default async function SiteMapPage() {
  const { posts } = await getBlogPage(0);

  const sections: SiteSection[] = [
    ...SITE_SECTIONS.map((section, index) =>
      index === SITE_SECTIONS.length - 1
        ? { ...section, pages: [...section.pages, POLICY_PAGE] }
        : section
    ),
    ...(posts.length
      ? [
          {
            title: 'Stories',
            pages: posts.map(post => ({
              label: post.title,
              href: `/blog/${post.slug}`,
              note: 'From our journal.',
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: SITE_MAP_PATH,
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
          }),
          breadcrumbNode(SITE_MAP_PATH, 'Site map'),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Site map"
          title="All Pages"
          description="Everything on this website in one place. If you cannot find what you need, call or message us."
        />

        {sections.map(section => (
          <section
            key={section.title}
            className="flex flex-col gap-(--spacing-padding-6x)"
          >
            <h2 className="text-heading-4 text-(--typography-color-secondary-100)">
              {section.title}
            </h2>
            <ul className="grid grid-cols-3 gap-x-(--spacing-padding-6x) md:!grid-cols-1">
              {section.pages.map(page => (
                <li
                  key={page.label}
                  className="border-t! border-(--border-color-muted)!"
                >
                  <Link
                    prefetch={false}
                    href={page.href}
                    className="flex flex-col gap-(--spacing-padding-1x) py-(--spacing-padding-5x)! transition-opacity hover:opacity-70"
                  >
                    <span className="text-lg-regular text-(--typography-color-secondary-100)">
                      {page.label}
                    </span>
                    <span className="text-lg-regular text-(--typography-color-primary-100)">
                      {page.note}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
