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
import { STAY_LIST } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
  stayNode,
} from '@/app/lib/schema';

const PATH = '/rates';
const TITLE = 'Chembarathi Wayanad Resort Price: Check Rates and Book';
const DESCRIPTION =
  'Chembarathi resort price depends on your room and dates. See what each stay includes, check the live rate, ask about weekday offers and make a booking.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/rates.jpg',
  imageAlt: 'Cottage bedroom at Chembarathi with a balcony facing the mountain',
});

const faq = toFaq([
  [
    'What is the price per night at Chembarathi Wayanad?',
    'The price per night at Chembarathi Wayanad depends on the room and your dates, so we do not list a fixed amount here. The booking page shows the current rate for each date. Breakfast is included and GST is extra.',
  ],
  [
    'What is included in the room rate?',
    'Breakfast is included in every stay, along with the infinity pool, garden, parking and forest walks in good weather. Lunch, snacks, dinner, laundry and extra beds are charged separately. GST is added to the room rate.',
  ],
  [
    'What changes the rate?',
    'The room you choose, your dates and any offer running at the time. Rooms are priced for two, so an extra bed adds to the cost.',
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
    'Use the Check Dates and Rate button to see what is free on your dates and book online. You can also message us on WhatsApp with your dates, and we will send the rate with GST.',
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
          }),
          breadcrumbNode(PATH, 'Room rates'),
          faqNode(PATH, faq),
          ...STAY_LIST.map(stay => stayNode(stay)),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Rates"
          title="Chembarathi Wayanad Room Rates and Booking"
          description="The price of a stay at Chembarathi, a boutique resort in Wayanad, depends on the room and your dates. The booking page shows the live rate, or message us and we will send it with GST. Breakfast is included in all six stays."
        >
          <ActionLinks rateFor="my dates" />
        </SectionHeading>

        <DataTable
          caption="The six stays at Chembarathi Wayanad"
          head={['Stay', 'What is special', 'Guests', 'Breakfast']}
          rows={STAY_LIST.map(stay => [
            <Link
              key={stay.key}
              href={stay.path}
              className="underline! underline-offset-4"
            >
              {stay.name}
            </Link>,
            stay.features.join(', '),
            `Up to ${stay.maxGuests}`,
            'Included',
          ])}
          note="Rooms are priced for two. An extra bed is charged separately, and GST is added to the room rate."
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
              'GST, lunch, snacks, dinner, laundry and extra beds',
            ],
            ['Breakfast', '8:30 to 10 AM'],
            ['Lunch', '1 to 3 PM'],
            ['Snacks', '4 to 6:30 PM'],
            ['Dinner', '8:30 to 10 PM'],
          ]}
        />
      </Section>

      <Section
        eyebrow="Offers"
        title="Weekday and long-stay offers"
        description="Looking for a Wayanad resort weekday offer? Ours change through the year, and so do the offers for longer stays. Send us your dates and we will tell you if one is running."
      >
        <ActionLinks rateFor="a weekday or long stay" />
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
