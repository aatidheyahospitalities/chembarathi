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
import { STAYS } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/honeymoon';
const TITLE = 'Honeymoon Resort in Wayanad: Plan Your Package | Chembarathi';
const DESCRIPTION =
  'Romantic resort in Wayanad for a honeymoon or anniversary stay. Private pool, jacuzzi, candlelight dinner and floating breakfast. Plan your package.';
const IMAGE = '/pages/infinity-pool-valley.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/honeymoon.jpg',
  imageAlt:
    'Bed with towel swans, facing a balcony and the mountain at Chembarathi',
});

const rooms = [STAYS.villa, STAYS.suite, STAYS.poolMountain, STAYS.mountain];

const SUITS: Record<string, string> = {
  villa: 'Your own pool',
  suite: 'Your own jacuzzi',
  poolMountain: 'A view of the pool and mountain',
  mountain: 'The mountain from your bed',
};

const faq = toFaq([
  [
    'Is Wayanad good for a honeymoon?',
    'Yes, if you like hills, forest and quiet more than beaches and nightlife. December and January are the cool months. Couples usually pair one day of sightseeing with a day at the resort.',
  ],
  [
    'What is the price of a Wayanad honeymoon package?',
    'The price of a honeymoon stay at Chembarathi depends on the room, your dates and the number of nights. Breakfast is included and GST is extra. Candlelight dinner and floating breakfast are added at extra cost. Message us for the full cost of your plan.',
  ],
  [
    'What is included?',
    'Your room, breakfast each morning, parking, the infinity pool and forest walks when the weather allows. GST, lunch, dinner and decoration are extra. Candlelight dinner and floating breakfast can be arranged on request at extra cost.',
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
    'Yes. An anniversary stay in Wayanad works the same way, with the same rooms. Tell us the date when you book, so we can tell you what we can arrange for the evening.',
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
        eyebrow="Honeymoon packages"
        title="Honeymoon Resort in Wayanad"
        description="A romantic stay for a honeymoon or anniversary. Choose your room and your nights, and we will help with the rest."
        image="/cottages/deluxe-cottage-lawn-view.jpg"
        imageAlt="Cottage bedroom with towel swans on the bed and a balcony facing the mountain"
        rateFor="a honeymoon stay"
      />

      <Section
        eyebrow="Your package"
        title="Plan a Wayanad honeymoon package"
        description="Start with the room and the number of nights, then add what you want for the evenings. The Private Pool Villa has its own pool and the Honeymoon Suite has its own jacuzzi. Breakfast is included with every room. Candlelight dinner, floating breakfast and decoration are on request at extra cost."
      >
        <DataTable
          caption="Honeymoon rooms at Chembarathi compared"
          head={['Room', 'Choose it for', 'Breakfast', 'On request']}
          rows={rooms.map(room => [
            <Link key={room.key} href={room.path} className={linkClass}>
              {room.name}
            </Link>,
            SUITS[room.key],
            'Included',
            'Candlelight dinner, floating breakfast, decoration',
          ])}
          note="Send us your dates on WhatsApp and we will reply with the full cost, including GST and anything you want arranged."
        />
        <ActionLinks rateFor="a honeymoon stay" />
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
        description="Many honeymoon resorts in Wayanad describe themselves the same way. These are the points that change what you get, with our answers."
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
            ['Breakfast', 'Included with every room'],
            ['Candlelight dinner', 'On request, at extra cost'],
            ['Floating breakfast', 'On request, at extra cost'],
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
