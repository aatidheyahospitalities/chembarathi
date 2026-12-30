import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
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
import { RATES_CHECKED, STAYS, rupees, withGst } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/honeymoon';
const TITLE = 'Honeymoon Resort in Wayanad: Package Prices | Chembarathi';
const DESCRIPTION =
  'Romantic resort in Wayanad for a honeymoon or anniversary stay. Private pool, jacuzzi, candlelight dinner, floating breakfast. Two-night prices with GST.';
const IMAGE = '/pages/infinity-pool-valley.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/honeymoon.jpg',
  imageAlt:
    'Bed with towel swans, facing a balcony and the mountain at Chembarathi',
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
    'Is Wayanad good for a honeymoon?',
    'Yes, if you like hills, forest and quiet more than beaches and nightlife. December and January are the cool months. Couples usually pair one day of sightseeing with a day at the resort.',
  ],
  [
    'What is the price of a Wayanad honeymoon package?',
    `Two nights with breakfast come to ${twoNights(STAYS.villa.rate)} in the Private Pool Villa and ${twoNights(STAYS.suite.rate)} in the Honeymoon Suite with Jacuzzi, including GST. A Premium Cottage with Mountain View is ${twoNights(STAYS.mountain.rate)}. Rates checked on ${RATES_CHECKED}.`,
  ],
  [
    'What is included?',
    'Your room, breakfast each morning, GST, parking, the infinity pool and forest walks when the weather allows. Lunch, dinner, decoration and special dinners are extra. Ask us about the floating breakfast.',
  ],
  [
    'Which room is better, the pool villa or the jacuzzi suite?',
    'Pick the villa if you want to be outdoors, with a pool off the bedroom. Pick the suite for a four-poster bed and a jacuzzi. Both are private.',
  ],
  [
    'Can you arrange a candlelight dinner or room decoration?',
    'Guests have had candlelight dinners here. Message us on WhatsApp with your date and we will confirm it and tell you the cost. The same goes for decoration.',
  ],
  [
    'Do you serve a floating breakfast?',
    'Yes, we can arrange a floating breakfast at Chembarathi. Message us on WhatsApp with your dates before you arrive, and we will confirm the details and the cost. The breakfast included in the room rate is served at the restaurant.',
  ],
  [
    'Can we book an anniversary stay?',
    'Yes. The rooms and rates on this page are the same for an anniversary. Tell us the date when you book, so we can tell you what we can arrange for the evening.',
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
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: IMAGE,
          }),
          breadcrumbNode(PATH, 'Honeymoon resort'),
          faqNode(PATH, faq),
        ]}
      />

      <PageHero
        eyebrow="Packages and prices"
        title="Honeymoon Resort in Wayanad"
        description="A romantic stay for a honeymoon or anniversary. Choose your room and your nights, and we will help with the rest."
        image="/cottages/deluxe-cottage-lawn-view.jpg"
        imageAlt="Cottage bedroom with towel swans on the bed and a balcony facing the mountain"
        topic="a honeymoon stay"
      />

      <Section
        eyebrow="Price"
        title="Honeymoon package for two nights"
        description={`A two-night honeymoon at Chembarathi in Vaduvanchal, Wayanad, in a Premium Cottage costs ${twoNights(STAYS.mountain.rate)} for a couple, including GST and breakfast. The Private Pool Villa is ${twoNights(STAYS.villa.rate)} and the Honeymoon Suite with Jacuzzi is ${twoNights(STAYS.suite.rate)}.`}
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
          title="Check in and see the pool"
          image={IMAGE}
          alt="Infinity pool with the forested valley and mountain behind it"
          portrait
        >
          <p>
            Check-in is from 2 PM. Have a late lunch if you ordered ahead, then
            see the infinity pool while there is still light on the valley.
          </p>
          <p>Dinner runs from 8:30 to 10 PM.</p>
        </SplitPanel>

        <SplitPanel
          tag="Day two"
          title="Edakkal, or a day in"
          image="/pages/waterfall-in-forest.jpg"
          alt="Stream falling down the forested hillside near Chembarathi"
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
            Be back by late afternoon. If you have arranged a special dinner
            with us, this is a good night for it.
          </p>
        </SplitPanel>
      </PanelGroup>

      <Section
        eyebrow="Compare"
        title="Comparing honeymoon resorts in Wayanad?"
        description="Many honeymoon resorts in Wayanad describe themselves the same way. These are the points that change what you get for the money, with our answers."
      >
        <FactsTable
          caption="How Chembarathi compares on the points that matter to couples"
          rows={[
            [
              'A pool of your own',
              <Link key="villa" href={STAYS.villa.path} className={linkClass}>
                Yes, in the Private Pool Villa
              </Link>,
            ],
            [
              'A jacuzzi of your own',
              <Link key="suite" href={STAYS.suite.path} className={linkClass}>
                Yes, in the Honeymoon Suite
              </Link>,
            ],
            ['Tax and breakfast in the price', 'Yes, in the totals above'],
            ['Candlelight dinner', 'On request, at extra cost'],
            ['Floating breakfast', 'On request. Ask us for the cost'],
            ['Visitors', 'Only staying guests are allowed in the cottages'],
            [
              'Area',
              <Link
                key="areas"
                href="/resorts-in-wayanad"
                className={linkClass}
              >
                Vaduvanchal, the quieter side near Edakkal Caves
              </Link>,
            ],
          ]}
        />
      </Section>

      <Section
        eyebrow="Timing"
        title="When to come"
        description="December and January are the cool months, and Christmas and New Year fill first. March to May is warmer. June to September is the monsoon, when outdoor plans can change with the weather."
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
