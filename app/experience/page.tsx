import type { Metadata } from 'next';

import FaqSection from '../components/FaqSection';
import { experienceFaq } from './content';
import { getExperiences } from './data';
import ExperienceHero from './components/ExperienceHero';
import ExperiencePanel from './components/ExperiencePanel';
import { buildMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import { PAGE_SEO } from '../lib/pageSeo';
import { breadcrumbNode, faqNode, pageNode, resortNode } from '../lib/schema';

/**
 * The panels come from Contentful via `getExperiences`, which falls back to
 * the bundled copy in ./content.ts while the CMS has no `experience-` entries.
 * The hero and FAQ are still local. The header, gallery loop, and bottom bar
 * all come from the root layout; this page renders its own sections only.
 */
export const revalidate = 600;

export const metadata: Metadata = buildMetadata(PAGE_SEO.experience);

export default async function ExperiencePage() {
  const experiences = await getExperiences();

  return (
    <main>
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PAGE_SEO.experience.path,
            name: PAGE_SEO.experience.title,
            description: PAGE_SEO.experience.description,
          }),
          breadcrumbNode(PAGE_SEO.experience.path, 'Experience'),
          faqNode(PAGE_SEO.experience.path, experienceFaq),
        ]}
      />
      <ExperienceHero />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-20x) xs:!gap-(--spacing-padding-16x)">
        {experiences.map((item, index) => (
          <ExperiencePanel key={item.title} item={item} index={index} />
        ))}
      </div>

      <FaqSection {...experienceFaq} />
    </main>
  );
}
