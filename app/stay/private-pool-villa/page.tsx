import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable, FactsTable } from '@/app/components/landing/FactsTable';
import PageHero from '@/app/components/landing/PageHero';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import StayCards from '@/app/components/landing/StayCards';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import {
  RESORT,
  ROOM_AMENITIES,
  STAYS,
  STAY_LIST,
  type StayKey,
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
  'A private pool villa for couples and honeymoons at Chembarathi, Vaduvanchal, Wayanad. See photos, what is included and how to check rates.';

const villa = STAYS.villa;

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/private-pool-villa.jpg',
  imageAlt:
    'Private Pool Villa bedroom with glass doors open to the garden deck',
});

/** What only the guests in the room use. */
const YOURS_ALONE: Partial<Record<StayKey, string>> = {
  villa: 'The pool',
  suite: 'The jacuzzi',
};

const faq = toFaq([
  [
    'Does Chembarathi have a villa with a private pool in Wayanad?',
    'Yes. The Private Pool Villa at Chembarathi in Vaduvanchal, Wayanad, has a pool outside the bedroom that is used only by the guests in the villa.',
  ],
  [
    'Is the pool only for villa guests?',
    'Yes. The pool belongs to the villa and is used by the guests staying in it. The larger infinity pool is separate and is shared by everyone staying at the resort.',
  ],
  [
    'How much does the Private Pool Villa cost?',
    'The villa is priced per night for two, and the rate depends on your dates. Breakfast and the villa pool are included. GST and an extra bed are charged separately. The booking page shows the current rate for your dates.',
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
        rateFor="the Private Pool Villa"
      />

      <Section
        eyebrow="Facts"
        title="The villa at a glance"
        description="Chembarathi is a boutique resort in Vaduvanchal, Wayanad, and this is its private pool villa. It is a stay for two, with a pool used only by the guests in the villa, and breakfast is included."
      >
        <FactsTable
          caption="Private Pool Villa facts"
          rows={[
            ['Best for', 'Couples, honeymoons and anniversaries'],
            ['Guests', 'Two, or three with an extra bed'],
            ['Pool', 'Private to the villa'],
            ['Rate', 'Depends on your dates. GST is extra'],
            ['Breakfast', 'Included, served at the restaurant'],
            ['In the room', ROOM_AMENITIES.join(', ')],
            [
              'Check-in and check-out',
              `From ${RESORT.checkIn}, and by ${RESORT.checkOut}`,
            ],
            ['Parking', 'Free, on the property'],
          ]}
        />
        <ActionLinks rateFor="the Private Pool Villa" />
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
        title="Private pool, jacuzzi or shared pool?"
        description="The Private Pool Villa has a pool of its own. The Honeymoon Suite has its own jacuzzi and a four-poster bed. Every guest at the resort can use the shared infinity pool."
      >
        <DataTable
          caption="What is private in each stay, with the guest limit"
          head={['Stay', 'Yours alone', 'What is special', 'Guests']}
          rows={STAY_LIST.map(stay => [
            stay.key === 'villa' ? (
              stay.name
            ) : (
              <Link
                key={stay.key}
                href={stay.path}
                className="underline! underline-offset-4"
              >
                {stay.name}
              </Link>
            ),
            YOURS_ALONE[stay.key] ?? 'Your balcony',
            stay.features.join(', '),
            `Up to ${stay.maxGuests}`,
          ])}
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
