import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import FaqList from '@/app/components/landing/FaqList';
import { FactsTable } from '@/app/components/landing/FactsTable';
import PageHero from '@/app/components/landing/PageHero';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import StayCards from '@/app/components/landing/StayCards';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import { STAYS, rupees } from '@/app/lib/resort';
import { breadcrumbNode, pageNode, resortRef } from '@/app/lib/schema';

const PATH = '/infinity-pool';
const TITLE = 'Infinity Pool Resort in Wayanad | Chembarathi';
const DESCRIPTION =
  'Chembarathi in Wayanad has an infinity pool facing a forested valley, open to all staying guests. See photos, pool rules and the rooms with a pool view.';
const IMAGE = '/pages/infinity-pool-valley.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

const faq = toFaq([
  [
    'Can every guest use the infinity pool?',
    'Yes. It is shared by everyone staying at the resort, whichever room you book.',
  ],
  [
    'Which room has a view of the pool?',
    `The Premium Cottage with Pool & Mountain View, from ${rupees(STAYS.poolMountain.rate)} a night plus GST.`,
  ],
  [
    'Is there a room with its own pool?',
    `Yes, the Private Pool Villa, from ${rupees(STAYS.villa.rate)} a night plus GST. Its pool is used only by the guests in the villa.`,
  ],
  [
    'Can children use the pool?',
    'Children under 12 must have an adult with them at all times, at the pool and everywhere else on the property.',
  ],
  [
    'What are the pool timings?',
    'Please ask the front desk when you arrive, as timings can change for cleaning and weather. If the pool is the main reason for your trip, message us before you book and we will tell you if any work is planned.',
  ],
]);

export default function InfinityPoolPage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortRef,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: IMAGE,
          }),
          breadcrumbNode(PATH, 'Infinity pool'),
        ]}
      />

      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Infinity Pool Resort in Wayanad"
        description="The water ends where the valley begins."
        image="/gallery/masonry/10.jpg"
        topic="the infinity pool and the rooms near it"
      />

      <Section
        eyebrow="At a glance"
        title="One pool, one big view"
        description="Chembarathi is a boutique resort in Vaduvanchal, Wayanad, with an infinity pool shared by all staying guests. It curves out over the hillside and looks across a forested valley to the mountain. The Private Pool Villa has a separate pool of its own."
      >
        <FactsTable
          caption="Infinity pool facts"
          rows={[
            ['Who can use it', 'All staying guests'],
            ['Faces', 'Forested valley and mountain'],
            ['Beside it', 'Timber deck'],
            ['Children', 'Under 12 with an adult at all times'],
            [
              'Room with a pool view',
              'Premium Cottage with Pool & Mountain View',
            ],
            ['Room with its own pool', 'Private Pool Villa'],
          ]}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="Morning"
          title="Still water, moving mist"
          image="/pages/infinity-pool-sky.jpg"
          alt="Infinity pool reflecting the sky and trees on a misty morning"
          portrait
        >
          <p>
            Early in the day the surface is flat and the trees sit upside down
            in it. When mist fills the valley, the edge of the pool disappears.
          </p>
          <p>This is the best hour for photographs.</p>
        </SplitPanel>

        <SplitPanel
          tag="From above"
          title="Tucked into the trees"
          image="/gallery/masonry/8.jpg"
          alt="Infinity pool and timber deck surrounded by forest, seen from above"
          reversed
        >
          <p>
            The pool sits below the cottages on a shelf in the hillside, with a
            timber deck along one side. There is nothing in front of it but
            forest.
          </p>
          <p>
            Couples who want to swim without company should look at the{' '}
            <Link
              href="/stay/private-pool-villa"
              className="underline! underline-offset-4"
            >
              Private Pool Villa
            </Link>
            .
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Pool Questions" faq={faq} name="pool-faq" />
      <StayCards title="Stay by the Water" stays={['poolMountain', 'villa']} />
      <RelatedPages links={pageLinks('rates', 'honeymoon', 'nearby')} />
    </div>
  );
}
