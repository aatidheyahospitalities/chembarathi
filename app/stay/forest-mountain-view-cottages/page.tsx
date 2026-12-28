import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable } from '@/app/components/landing/FactsTable';
import PageHero from '@/app/components/landing/PageHero';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import StayCards from '@/app/components/landing/StayCards';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import { RATES_CHECKED, STAYS, rupees, withGst } from '@/app/lib/resort';
import {
  breadcrumbNode,
  pageNode,
  resortRef,
  stayNodes,
} from '@/app/lib/schema';

const PATH = '/stay/forest-mountain-view-cottages';
const TITLE = 'Mountain and Forest View Cottages in Wayanad | Chembarathi';
const DESCRIPTION =
  'Compare four cottages in Wayanad: mountain view, pool and mountain view, forest view and lawn view. Photos, guests and prices with GST and breakfast.';

const { poolMountain, mountain, forest, lawn } = STAYS;
const cottages = [mountain, poolMountain, forest, lawn];

const VIEWS: Record<string, string> = {
  mountain: 'The mountain across the valley',
  poolMountain: 'The infinity pool and the mountain',
  forest: 'Trees on all sides',
  lawn: 'The garden and lawn',
};

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/pages/cottage-stone-path.jpg',
  imageAlt: 'Stone path leading to a timber cottage in the forest',
});

const faq = toFaq([
  [
    'Which cottage has the best mountain view?',
    'Choose the Premium Cottage with Mountain View. The glass doors and balcony look straight across to the mountain. The Premium Cottage with Pool & Mountain View adds the infinity pool to the same outlook.',
  ],
  [
    'Does "Pool & Mountain View" mean a private pool?',
    'No. It means you can see the shared infinity pool from the cottage. The stay with its own pool is the Private Pool Villa.',
  ],
  [
    'Which cottage is best for a small family?',
    'The Premium Cottage with Mountain View takes up to four guests, the most of any stay here. The other three take up to three. Rooms are set for two, and an extra bed is charged separately.',
  ],
  [
    'Are the forest view cottages darker?',
    'They sit under trees, so they get more shade and feel cooler. If you like a bright room with a long view, choose one of the Premium Cottages.',
  ],
  [
    'Is breakfast included?',
    'Yes. The rates on this page include breakfast, served at the restaurant from 8:30 to 10 AM.',
  ],
]);

const linkClass = 'underline! underline-offset-4';

export default function CottagesPage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortRef,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
            image: '/pages/cottage-stone-path.jpg',
          }),
          breadcrumbNode(PATH, 'Forest and mountain view cottages'),
          ...cottages.flatMap(stayNodes),
        ]}
      />

      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Forest and Mountain View Cottages in Wayanad"
        description="Four kinds of cottage on one hillside. The difference is what you wake up to."
        image="/cottages/premium-cottage-mountain-view.jpg"
        topic="the cottages"
      />

      <Section
        eyebrow="Compare"
        title="Four cottages, four views"
        description={`Chembarathi has four cottage types in Vaduvanchal, Wayanad. They start at ${rupees(lawn.rate)} a night plus GST with breakfast, and take three or four guests. For a wide hill view pick a Premium Cottage. For shade and quiet, pick Forest View.`}
      >
        <DataTable
          caption="Cottages compared"
          head={[
            'Cottage',
            'You look out on',
            'Guests',
            'Per night',
            'With GST',
          ]}
          rows={cottages.map(stay => [
            stay.name,
            VIEWS[stay.key],
            `Up to ${stay.maxGuests}`,
            rupees(stay.rate),
            rupees(withGst(stay.rate)),
          ])}
          note={`Rates include breakfast and were checked on ${RATES_CHECKED}. The booking page shows the rate for your dates.`}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          id="mountain-view"
          tag={`From ${rupees(mountain.rate)} plus GST`}
          title="Premium Cottage with Mountain View"
          image={mountain.image}
          alt={mountain.imageAlt}
        >
          <p>
            The bed faces the glass, and the glass faces the mountain. Two
            chairs and a small table wait on the balcony for the first tea of
            the day.
          </p>
          <p>It takes up to four guests, more than any other stay here.</p>
        </SplitPanel>

        <SplitPanel
          id="pool-and-mountain-view"
          tag={`From ${rupees(poolMountain.rate)} plus GST`}
          title="Premium Cottage with Pool & Mountain View"
          image={poolMountain.image}
          alt={poolMountain.imageAlt}
          reversed
        >
          <p>
            This cottage stands on stilts among the trees, with the shared{' '}
            <Link href="/infinity-pool" className={linkClass}>
              infinity pool
            </Link>{' '}
            and the mountain in view.
          </p>
          <p>
            For a pool that is only yours, see the{' '}
            <Link href="/stay/private-pool-villa" className={linkClass}>
              Private Pool Villa
            </Link>
            .
          </p>
        </SplitPanel>

        <SplitPanel
          id="forest-view"
          tag={`From ${rupees(forest.rate)} plus GST`}
          title="Deluxe Cottage with Forest View"
          image={forest.image}
          alt={forest.imageAlt}
        >
          <p>
            Forest on every side and a timber ceiling overhead. This is the
            cottage for reading, sleeping late and listening to the rain.
          </p>
        </SplitPanel>

        <SplitPanel
          id="lawn-view"
          tag={`From ${rupees(lawn.rate)} plus GST`}
          title="Deluxe Cottage with Lawn View"
          image="/pages/forest-steps.jpg"
          alt="Stone steps climbing past the lawn and into the trees"
          reversed
          portrait
        >
          <p>
            Our simplest way to stay. You step out to open lawn, with the forest
            path close by and the same breakfast, pool and gardens as every
            other guest.
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Choosing a Cottage" faq={faq} name="cottage-faq" />
      <StayCards title="Something More Private" stays={['villa', 'suite']} />
      <RelatedPages links={pageLinks('rates', 'pool', 'nearby')} />
    </div>
  );
}
