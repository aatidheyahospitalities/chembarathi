import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable, FactsTable } from '@/app/components/landing/FactsTable';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SectionHeading from '@/app/components/SectionHeading';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import {
  HIGHEST_RATE,
  LOWEST_RATE,
  RATES_CHECKED,
  RATES_STAY_MONTH,
  STAY_LIST,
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

const PATH = '/rates';
const TITLE = 'Chembarathi Wayanad Resort Price, Room Rates and Booking';
const DESCRIPTION =
  'Chembarathi resort price list for all six stays in Wayanad, with GST and breakfast. Ask about weekday offers, see cancellation terms and make a booking.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/rates.jpg',
  imageAlt: 'Cottage bedroom at Chembarathi with a balcony facing the mountain',
});

const stays = [...STAY_LIST].sort((a, b) => a.rate - b.rate);

const faq = toFaq([
  [
    'What is the price per night at Chembarathi Wayanad?',
    `For ${RATES_STAY_MONTH}, rooms cost ${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night before tax. With 18% GST that is ${rupees(withGst(LOWEST_RATE))} to ${rupees(withGst(HIGHEST_RATE))}, breakfast included.`,
  ],
  [
    'Is breakfast included?',
    'Yes, the rates on this page are for a room with breakfast. Lunch, snacks and dinner are charged separately.',
  ],
  [
    'Does the resort have weekday offers?',
    'Weekday and long-stay offers change through the year. Send us your dates on WhatsApp and we will tell you if one is running.',
  ],
  [
    'Can a third person stay in the room?',
    'Yes. Rooms are priced for two, and a third guest needs an extra bed at an added cost. The Premium Cottage with Mountain View takes up to four.',
  ],
  [
    'How do I book direct?',
    'Use the Check Dates button to see live availability and book online, or message us on WhatsApp with your dates and we will help you choose a room.',
  ],
]);

export default function RatesPage() {
  return (
    <div className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: '/og/rates.jpg',
          }),
          breadcrumbNode(PATH, 'Room rates'),
          faqNode(PATH, faq),
          ...stays.map(stayNode),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Rates"
          title="Chembarathi Wayanad Room Rates"
          description={`Rooms at Chembarathi, a boutique resort in Wayanad, cost ${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night plus GST, with breakfast. That is ${rupees(withGst(LOWEST_RATE))} to ${rupees(withGst(HIGHEST_RATE))} in total. The booking page always has the rate for your dates.`}
        >
          <ActionLinks topic="room rates" />
        </SectionHeading>

        <DataTable
          caption="Room rates for one night"
          head={['Stay', 'Guests', 'Per night', 'GST (18%)', 'Total']}
          rows={stays.map(stay => [
            <Link
              key={stay.key}
              href={stay.path}
              className="underline! underline-offset-4"
            >
              {stay.name}
            </Link>,
            `Up to ${stay.maxGuests}`,
            rupees(stay.rate),
            rupees(withGst(stay.rate) - stay.rate),
            rupees(withGst(stay.rate)),
          ])}
          note={`Room with breakfast, for a one-night stay in ${RATES_STAY_MONTH}. Checked on our booking page on ${RATES_CHECKED}. Rates for your dates may be different.`}
        />
      </div>

      <Section
        eyebrow="What you get"
        title="What the rate includes"
        description="Every stay comes with breakfast. Our food is slow-cooked, so please order lunch and dinner at least three hours ahead."
      >
        <FactsTable
          caption="What the rate includes"
          rows={[
            [
              'Included',
              'Breakfast, infinity pool, garden, parking, and forest walks in good weather',
            ],
            [
              'Charged separately',
              'Lunch, snacks, dinner, laundry and extra beds',
            ],
            ['Breakfast', '8:30 to 10 AM'],
            ['Lunch', '1 to 3 PM'],
            ['Snacks', '4 to 6:30 PM'],
            ['Dinner', '8:30 to 10 PM'],
          ]}
        />
      </Section>

      <Section
        eyebrow="Changes"
        title="If you need to cancel"
        description="Date changes follow the same terms as cancellations. Refunds are sent within 10 working days, less a 5% payment gateway charge."
      >
        <FactsTable
          caption="Cancellation charges"
          rows={[
            ['14 days or more before check-in', 'No charge'],
            ['7 to 14 days before', '50% of the booking'],
            ['Less than 7 days before', 'Full amount'],
          ]}
        />
      </Section>

      <FaqList title="Price Questions" faq={faq} name="rates-faq" />
      <RelatedPages links={pageLinks('honeymoon', 'couples', 'location')} />
    </div>
  );
}
