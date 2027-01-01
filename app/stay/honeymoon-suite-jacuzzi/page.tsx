import type { Metadata } from 'next';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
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
import { RESORT, ROOM_AMENITIES, STAYS } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
  stayNode,
} from '@/app/lib/schema';

const PATH = '/stay/honeymoon-suite-jacuzzi';
const TITLE = 'Honeymoon Suite with Jacuzzi in Wayanad | Chembarathi Resort';
const DESCRIPTION =
  'A resort in Wayanad with a private jacuzzi room for couples. The Honeymoon Suite has a four-poster bed and forest outside. See photos and check rates.';

const suite = STAYS.suite;

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/honeymoon-suite-jacuzzi.jpg',
  imageAlt:
    'Four-poster bed in the Honeymoon Suite, beside glass doors to the deck',
});

const faq = toFaq([
  [
    'Is there a resort in Wayanad with a private jacuzzi room?',
    'Yes. The Honeymoon Suite at Chembarathi in Vaduvanchal, Wayanad, has its own jacuzzi. It is the only one of our six stays with one.',
  ],
  [
    'Is the jacuzzi private to the suite?',
    'Yes. The jacuzzi is part of the Honeymoon Suite and is used only by the guests staying in it.',
  ],
  [
    'How much is the Honeymoon Suite?',
    'The suite is priced per night for two, and the rate depends on your dates. Breakfast and the jacuzzi are included. GST, dinner and an extra bed are charged separately. The booking page shows the current rate for your dates.',
  ],
  [
    'Can the room be decorated before we arrive?',
    'Tell us the occasion on WhatsApp when you book and we will confirm what we can arrange and what it costs.',
  ],
  [
    'Can we have dinner by candlelight?',
    'Guests have had candlelight dinners here. Message us on WhatsApp with your date and we will confirm it and tell you the cost.',
  ],
]);

export default function HoneymoonSuitePage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: suite.image,
            mainEntity: PATH + '#room',
          }),
          breadcrumbNode(PATH, suite.name),
          faqNode(PATH, faq),
          stayNode(suite, ROOM_AMENITIES),
        ]}
      />

      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Honeymoon Suite with Jacuzzi in Wayanad"
        description="A room for two with a four-poster bed, a jacuzzi and trees outside the glass doors."
        image={suite.image}
        imageAlt={suite.imageAlt}
        rateFor="the Honeymoon Suite with Jacuzzi"
      />

      <Section
        eyebrow="Facts"
        title="About the suite"
        description="Chembarathi is a boutique resort in Vaduvanchal, Wayanad. Its Honeymoon Suite is a jacuzzi room for two, with a four-poster bed and a deck facing the trees. Breakfast is included."
      >
        <FactsTable
          caption="Honeymoon Suite facts"
          rows={[
            ['Best for', 'Honeymoons and anniversaries'],
            ['Guests', 'Two, or three with an extra bed'],
            ['Jacuzzi', 'Private to the suite'],
            ['Bed', 'Four-poster double'],
            ['Rate', 'Depends on your dates. GST is extra'],
            ['Breakfast', 'Included, served at the restaurant'],
            ['In the room', ROOM_AMENITIES.join(', ')],
            [
              'Check-in and check-out',
              `From ${RESORT.checkIn}, and by ${RESORT.checkOut}`,
            ],
          ]}
        />
        <ActionLinks rateFor="the Honeymoon Suite with Jacuzzi" />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="The room"
          title="A timber room with a four-poster bed"
          image="/Rooms/Honeymoon Suite with Jacuzzi.jpg"
          alt="Honeymoon Suite with timber walls, sofa and glass doors to the deck"
        >
          <p>
            The walls, floor and ceiling are all wood, and at night a soft light
            runs under the bed and along the roofline. There is a sofa and a
            footstool across from the bed.
          </p>
          <p>
            Glass doors run across one side of the room and open to a deck with
            two chairs.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="Evenings"
          title="Dinner at the resort"
          image="/gallery/masonry/9.jpg"
          alt="Stone path lit at dusk, leading to the thatched building at Chembarathi"
          reversed
        >
          <p>
            Dinner is served at the restaurant from 8:30 to 10 PM. Meals are
            slow-cooked, so order at least three hours ahead.
          </p>
          <p>
            For a birthday, anniversary or honeymoon, tell us before you arrive.
            We will tell you what we can arrange for that evening and what it
            costs.
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Before You Book" faq={faq} name="suite-faq" />
      <StayCards
        title="Other Stays"
        stays={['villa', 'poolMountain', 'mountain']}
      />
      <RelatedPages links={pageLinks('honeymoon', 'rates', 'couples')} />
    </div>
  );
}
