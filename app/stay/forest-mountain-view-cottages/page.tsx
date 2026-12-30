import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable } from '@/app/components/landing/FactsTable';
import ScrollToHash from '@/app/components/landing/ScrollToHash';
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
  faqNode,
  pageNode,
  resortNode,
  stayNode,
} from '@/app/lib/schema';

const PATH = '/stay/forest-mountain-view-cottages';
const TITLE = 'Forest Resort Cottages in Wayanad with Mountain View';
const DESCRIPTION =
  'Stay at a forest resort in Wayanad, close to nature. Compare four cottages with mountain, pool, forest or lawn views, and see prices with GST and breakfast.';

const { poolMountain, mountain, forest, lawn } = STAYS;
const cottages = [mountain, poolMountain, forest, lawn];

const VIEWS: Record<string, string> = {
  mountain: 'The mountain across the valley',
  poolMountain: 'The infinity pool and the mountain',
  forest: 'The forest',
  lawn: 'The garden and lawn',
};

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/forest-mountain-view-cottages.jpg',
  imageAlt: 'Timber cottage on stilts in the forest at Chembarathi',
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
    'The Premium Cottage with Mountain View, which takes up to four guests. The others take up to three. Rooms are set for two and extra beds are charged separately, so tell us your numbers before you book.',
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
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
            image: '/cottages/premium-cottage-mountain-view.jpg',
          }),
          breadcrumbNode(PATH, 'Forest and mountain view cottages'),
          faqNode(PATH, faq),
          ...cottages.map(stay => stayNode(stay)),
        ]}
      />

      <ScrollToHash />
      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Forest and Mountain View Cottages in Wayanad"
        description="Compare the four cottages by view, size of group and price."
        image="/cottages/premium-cottage-mountain-view.jpg"
        imageAlt="Timber cottage on stilts among the trees at Chembarathi"
        topic="the cottages"
      />

      <Section
        eyebrow="Compare"
        title="The four cottages"
        description={`Chembarathi is a forest resort in Vaduvanchal, Wayanad, with four cottage types for a quiet stay in nature. They cost ${rupees(lawn.rate)} to ${rupees(poolMountain.rate)} a night plus GST, with breakfast. Pick a Premium Cottage for the mountain view, or a Deluxe Cottage for the forest or the lawn.`}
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
          tag={`${rupees(mountain.rate)} plus GST`}
          title="Premium Cottage with Mountain View"
          image={mountain.image}
          alt={mountain.imageAlt}
        >
          <p>
            The bed looks out through glass doors to the mountain. There are two
            chairs and a small table on the balcony.
          </p>
          <p>
            Rooms are set for two. This is the one that can take up to four, so
            ask us about extra beds when you book.
          </p>
        </SplitPanel>

        <SplitPanel
          id="pool-and-mountain-view"
          tag={`${rupees(poolMountain.rate)} plus GST`}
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
          tag={`${rupees(forest.rate)} plus GST`}
          title="Deluxe Cottage with Forest View"
          image={forest.image}
          alt={forest.imageAlt}
        >
          <p>
            A timber-lined room with a wide bed, a desk and an armchair, on the
            forest side of the property.
          </p>
        </SplitPanel>

        <SplitPanel
          id="lawn-view"
          tag={`${rupees(lawn.rate)} plus GST`}
          title="Deluxe Cottage with Lawn View"
          image="/pages/forest-steps.jpg"
          alt="Stone steps climbing past the lawn and into the trees"
          reversed
          portrait
        >
          <p>
            The lowest rate of our six stays. It looks onto the lawn, and comes
            with the same breakfast and use of the grounds as every other room.
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Choosing a Cottage" faq={faq} name="cottage-faq" />
      <StayCards title="Something More Private" stays={['villa', 'suite']} />
      <RelatedPages links={pageLinks('rates', 'pool', 'nearby')} />
    </div>
  );
}
