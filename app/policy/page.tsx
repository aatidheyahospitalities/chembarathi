import { contentfulFetch } from '../API/Contentful/getContent';
import { policyContentQuery } from '../API/Query/query';
import { policyCollection } from '../lib/type';
import { PolicySection } from './components/policysection';
import type { Metadata } from 'next';
import { buildMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import { PAGE_SEO } from '../lib/pageSeo';
import { breadcrumbNode, pageNode, resortNode } from '../lib/schema';

export const revalidate = 600;

/* The policy page uses the site's dedicated social image rather than a room
   photograph whose aspect ratio would be cropped unpredictably. */
export const metadata: Metadata = buildMetadata(PAGE_SEO.policy);

export default async function PolicyPage() {
  const data: policyCollection = await contentfulFetch(policyContentQuery);
  const policyContent = data.policypageCollection.items[0]?.policy || null; // Safely access the policy content

  return (
    <main className="policy-page pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PAGE_SEO.policy.path,
            name: PAGE_SEO.policy.title,
            description: PAGE_SEO.policy.description,
          }),
          breadcrumbNode(PAGE_SEO.policy.path, 'Policies and terms'),
        ]}
      />
      <PolicySection contents={policyContent} />
    </main>
  );
}
