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
import {
  RATES_CHECKED,
  RESORT,
  ROOM_AMENITIES,
  STAYS,
  rupees,
  withGst,
} from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
  stayNode,
} from '@/app/lib/schema';

const PATH = '/stay/private-pool-villa';
const TITLE = 'Private Pool Villa in Wayanad | Chembarathi Resort';
const DESCRIPTION =
  'A private pool villa for couples and honeymoons at Chembarathi, Vaduvanchal, Wayanad. See photos, what is included and the price with GST.';

const villa = STAYS.villa;
const total = rupees(withGst(villa.rate));

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/private-pool-villa.jpg',
  imageAlt:
    'Private Pool Villa bedroom with glass doors open to the garden deck',
});

const faq = toFaq([
  [
    'Is the pool only for villa guests?',
    'Yes. The pool belongs to the villa and is used by the guests staying in it. The larger infinity pool is separate and is shared by everyone staying at the resort.',
  ],
  [
    'How much does the Private Pool Villa cost?',
    `The villa is ${rupees(villa.rate)} a night plus 18% GST, which comes to ${total}. Breakfast is included. We last checked this rate on ${RATES_CHECKED}. The booking page shows the rate for your dates.`,
  ],
  [
    'How many people can stay in the villa?',
    'It is meant for two. A third guest needs an extra bed, which is charged separately.',
  ],
  [
    'Is the pool water heated?',
    'Please ask us before you book if this matters to you. Mornings and evenings in Wayanad are cool, above all from December to January, so an unheated pool feels coldest then.',
  ],
  [
    'What is the cancellation rule?',
    'You can cancel free of charge up to 14 days before check-in. Between 14 and 7 days before, half the amount is charged. Inside 7 days the full amount is charged.',
  ],
]);

export default function PrivatePoolVillaPage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: villa.image,
            mainEntity: PATH + '#room',
          }),
          breadcrumbNode(PATH, villa.name),
          faqNode(PATH, faq),
          stayNode(villa, ROOM_AMENITIES),
        ]}
      />

      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Private Pool Villa in Wayanad"
        description="A villa for two in Vaduvanchal, with a pool outside the bedroom that nobody else uses."
        image="/Rooms/Private Pool Villa.jpg"
        imageAlt="Private Pool Villa bedroom with glass doors to the garden deck"
        topic="the Private Pool Villa"
      />

      <Section
        eyebrow="Facts"
        title="The villa at a glance"
        description={`Chembarathi is a boutique resort in Vaduvanchal, Wayanad. Its Private Pool Villa is a stay for two, with a pool used only by the guests in the villa. It costs ${rupees(villa.rate)} a night plus GST (${total} in total), with breakfast.`}
      >
        <FactsTable
          caption="Private Pool Villa facts"
          rows={[
            ['Best for', 'Couples, honeymoons and anniversaries'],
            ['Guests', 'Two, or three with an extra bed'],
            ['Pool', 'Private to the villa'],
            ['Price per night', `${rupees(villa.rate)} plus 18% GST`],
            ['Total with GST', total],
            ['Breakfast', 'Included, served at the restaurant'],
            ['In the room', ROOM_AMENITIES.join(', ')],
            [
              'Check-in and check-out',
              `From ${RESORT.checkIn}, and by ${RESORT.checkOut}`,
            ],
            ['Parking', 'Free, on the property'],
            ['Rate checked', RATES_CHECKED],
          ]}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="Outside"
          title="The pool"
          image="/pages/private-pool-villa-from-above.jpg"
          alt="The Private Pool Villa from above, its roof and pool surrounded by trees"
          portrait
        >
          <p>
            Tall glass doors open from the bedroom to the deck and the pool.
            From above, all you see is the roof, a strip of water and trees on
            every side.
          </p>
          <p>
            The larger pool, shared by all guests, is the{' '}
            <Link
              href="/infinity-pool"
              className="underline! underline-offset-4"
            >
              infinity pool
            </Link>
            .
          </p>
        </SplitPanel>

        <SplitPanel
          tag="The room"
          title="Inside the villa"
          image={villa.image}
          alt={villa.imageAlt}
          reversed
        >
          <p>
            The room has a pitched timber ceiling, wooden floors and a wide bed
            facing the garden. A long window between the bedroom and the
            bathroom lets daylight through.
          </p>
          <p>
            Two chairs sit outside on the covered deck, so you can still be
            outdoors when it rains.
          </p>
        </SplitPanel>
      </PanelGroup>

      <Section
        eyebrow="Compare"
        title="Pool villa or jacuzzi suite?"
        description="Choose the villa if you want your own pool outdoors. Choose the Honeymoon Suite if you would rather have a jacuzzi and a four-poster bed. Guests in both can use the shared infinity pool."
      >
        <FactsTable
          caption="Private Pool Villa and Honeymoon Suite compared"
          rows={[
            [
              'Private Pool Villa',
              `Own pool. ${rupees(villa.rate)} a night plus GST`,
            ],
            [
              'Honeymoon Suite',
              `Own jacuzzi. ${rupees(STAYS.suite.rate)} a night plus GST`,
            ],
          ]}
        />
      </Section>

      <FaqList title="Before You Book" faq={faq} name="villa-faq" />
      <StayCards
        title="Other Stays"
        stays={['suite', 'poolMountain', 'mountain']}
      />
      <RelatedPages links={pageLinks('honeymoon', 'rates', 'couples')} />
    </div>
  );
}
