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
import { breadcrumbNode, pageNode, resortRef } from '@/app/lib/schema';

const PATH = '/honeymoon';
const TITLE = 'Wayanad Honeymoon Package with Price | Chembarathi';
const DESCRIPTION =
  'Plan a two-night honeymoon in Wayanad. See the full price with GST for each room, add a candlelight dinner, and get a simple plan for both days.';
const IMAGE = '/pages/infinity-pool-valley.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  imageAlt: 'Infinity pool at Chembarathi with the forested valley behind it',
});

const NIGHTS = 2;
const rooms = [STAYS.villa, STAYS.suite, STAYS.poolMountain, STAYS.mountain];

const SUITS: Record<string, string> = {
  villa: 'Your own pool',
  suite: 'Your own jacuzzi',
  poolMountain: 'A view of the pool and mountain',
  mountain: 'The mountain from your bed',
};

const twoNights = (rate: number) => rupees(withGst(rate) * NIGHTS);

const faq = toFaq([
  [
    'What does a two-night honeymoon cost?',
    `Two nights with breakfast come to ${twoNights(STAYS.villa.rate)} in the Private Pool Villa and ${twoNights(STAYS.suite.rate)} in the Honeymoon Suite with Jacuzzi, including GST. Premium Cottages start at ${twoNights(STAYS.mountain.rate)}. Rates checked on ${RATES_CHECKED}.`,
  ],
  [
    'What is included?',
    'Your room, breakfast each morning, GST, parking, the infinity pool and forest walks when the weather allows. Lunch, dinner, decoration and special dinners are extra.',
  ],
  [
    'Which room is better, the pool villa or the jacuzzi suite?',
    'Pick the villa if you want to be outdoors, with a pool off the bedroom. Pick the suite for a four-poster bed and a jacuzzi. Both are private.',
  ],
  [
    'Can you arrange a candlelight dinner or room decoration?',
    'Message us on WhatsApp with your dates and what you have in mind. We will tell you what is possible on that day and the cost before you confirm anything.',
  ],
  [
    'How many days do we need?',
    'Two nights gives you one full day out and one slow day at the resort. Add a third night if you are coming from Bangalore, Kochi or Chennai, as the drive takes most of a day.',
  ],
  [
    'What if our plans change?',
    'Cancel free of charge up to 14 days before check-in. From 14 to 7 days before, half is charged, and inside 7 days the full amount. Date changes follow the same rule.',
  ],
]);

const linkClass = 'underline! underline-offset-4';

export default function HoneymoonPage() {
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
          breadcrumbNode(PATH, 'Honeymoon'),
        ]}
      />

      <PageHero
        eyebrow="For the two of you"
        title="Honeymoon Package in Wayanad"
        description="Choose your room and your nights. We will help with the rest."
        image="/gallery/masonry/10.jpg"
        topic="a honeymoon stay"
      />

      <Section
        eyebrow="Price"
        title="Two nights, all in"
        description={`A two-night honeymoon at Chembarathi in Vaduvanchal, Wayanad, starts at ${twoNights(STAYS.mountain.rate)} for a couple, including GST and breakfast. The Private Pool Villa is ${twoNights(STAYS.villa.rate)} and the Honeymoon Suite with Jacuzzi is ${twoNights(STAYS.suite.rate)}.`}
      >
        <DataTable
          caption="Two-night honeymoon prices by room"
          head={[
            'Room',
            'Choose it for',
            'One night with GST',
            'Two nights with GST',
          ]}
          rows={rooms.map(room => [
            <Link key={room.key} href={room.path} className={linkClass}>
              {room.name}
            </Link>,
            SUITS[room.key],
            rupees(withGst(room.rate)),
            twoNights(room.rate),
          ])}
          note={`Breakfast for two is included. Dinner and decoration are extra. Rates checked on ${RATES_CHECKED}. The booking page shows the rate for your dates.`}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="Day one"
          title="Arrive, and do very little"
          image={IMAGE}
          alt="Infinity pool with the forested valley and mountain behind it"
          portrait
        >
          <p>
            Check-in is from 2 PM. Have a late lunch if you ordered ahead, then
            take the path down to the infinity pool while there is still light
            on the valley.
          </p>
          <p>Dinner runs from 8:30 to 10 PM.</p>
        </SplitPanel>

        <SplitPanel
          tag="Day two"
          title="One outing, one long evening"
          image="/pages/waterfall-in-forest.jpg"
          alt="Thin waterfall running down a forested hillside, seen from above"
          reversed
          portrait
        >
          <p>
            After breakfast, drive to{' '}
            <Link
              href="/near/edakkal-ambalavayal-vaduvanchal"
              className={linkClass}
            >
              Edakkal Caves
            </Link>{' '}
            before the crowd builds, or stay in and join a forest walk. Edakkal
            is closed on Mondays.
          </p>
          <p>
            Be back by late afternoon. If you asked for a candlelight dinner,
            this is the night for it.
          </p>
        </SplitPanel>
      </PanelGroup>

      <Section
        eyebrow="Timing"
        title="When to come"
        description="December to February is dry, with cool nights and clear mornings. It is also the busiest time, so book early. March to May is warmer and good for the pool. June to September brings the monsoon: the forest is at its greenest, but outdoor plans can change with the weather."
      />

      <FaqList title="Honeymoon Questions" faq={faq} name="honeymoon-faq" />
      <StayCards
        title="Rooms for a Honeymoon"
        stays={['villa', 'suite', 'poolMountain']}
      />
      <RelatedPages links={pageLinks('couples', 'location', 'reviews')} />
    </div>
  );
}
