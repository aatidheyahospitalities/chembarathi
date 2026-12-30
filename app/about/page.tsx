import type { Metadata } from 'next';
import { contentfulFetch } from '../API/Contentful/getContent';
import { aboutContentQuery } from '../API/Query/query';
import { pagetypetwoCollection } from '../lib/type';
import ValueSection from '../components/valuesection/ValueSection';
import FaqSection from '../components/FaqSection';
import FeatureSection from './components/FeatureSection';
import { buildMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import { PAGE_SEO } from '../lib/pageSeo';
import { breadcrumbNode, faqNode, pageNode, resortNode } from '../lib/schema';

export const revalidate = 600;

export const metadata: Metadata = buildMetadata(PAGE_SEO.about);

export default async function AboutPage() {
  const data: pagetypetwoCollection = await contentfulFetch(aboutContentQuery);

  const ecosystem = data.pageTypeTwoCollection.items[0].ecosystem;
  const connection = data.pageTypeTwoCollection.items[0].connection;
  const faqData = data.pageTypeTwoCollection.items[0].faq;
  const awwwards = data.pageTypeTwoCollection.items[0].awwwards;

  return (
    <main className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PAGE_SEO.about.path,
            name: PAGE_SEO.about.title,
            description: PAGE_SEO.about.description,
            image: PAGE_SEO.about.image,
            type: 'AboutPage',
          }),
          breadcrumbNode(PAGE_SEO.about.path, 'About'),
          faqNode(PAGE_SEO.about.path, faqData),
        ]}
      />
      <ValueSection commonSectionData={ecosystem} headingLevel="h1" />
      <FeatureSection sectionData={connection} />
      <ValueSection commonSectionData={awwwards} />
      <FaqSection {...faqData} />
    </main>
  );
}
