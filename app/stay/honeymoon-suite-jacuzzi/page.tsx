import type { Metadata } from 'next';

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
  pageNode,
  resortRef,
  stayNodes,
} from '@/app/lib/schema';

const PATH = '/stay/honeymoon-suite-jacuzzi';
const TITLE = 'Honeymoon Suite with Jacuzzi in Wayanad | Chembarathi';
const DESCRIPTION =
  'A honeymoon suite in Wayanad with its own jacuzzi, a four-poster bed and forest outside the glass. See photos, inclusions and the price with GST.';

const suite = STAYS.suite;
const total = rupees(withGst(suite.rate));

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: suite.image,
  imageAlt: suite.imageAlt,
});

const faq = toFaq([
  [
    'Is the jacuzzi private to the suite?',
    'Yes. The jacuzzi is part of the Honeymoon Suite and is used only by the guests staying in it.',
  ],
  [
    'How much is the Honeymoon Suite?',
    `The suite is ${rupees(suite.rate)} a night plus 18% GST, which comes to ${total}. Breakfast is included. We last checked this rate on ${RATES_CHECKED}.`,
  ],
  [
    'Does the suite have a private pool too?',
    'The stay sold with its own pool is the Private Pool Villa. Suite guests can use the infinity pool, which is shared by everyone staying at the resort.',
  ],
  [
    'Can the room be decorated before we arrive?',
    'Tell us the occasion on WhatsApp when you book and we will confirm what we can arrange and what it costs.',
  ],
  [
    'Can we have dinner by candlelight?',
    'Yes. Tell us which evening you would like when you book, so the kitchen has time to prepare. It is charged separately from the room.',
  ],
]);

export default function HoneymoonSuitePage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortRef,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: suite.image,
          }),
          breadcrumbNode(PATH, suite.name),
          ...stayNodes(suite),
        ]}
      />

      <PageHero
        eyebrow="Vaduvanchal, Wayanad"
        title="Honeymoon Suite with Jacuzzi in Wayanad"
        description="A four-poster bed, a jacuzzi of your own, and nothing but trees past the glass."
        image={suite.image}
        topic="the Honeymoon Suite with Jacuzzi"
      />

      <Section
        eyebrow="At a glance"
        title="One suite, made for two"
        description={`The Honeymoon Suite at Chembarathi is a room for two in Vaduvanchal, Wayanad, with its own jacuzzi. It costs ${rupees(suite.rate)} a night plus GST (${total} in total), with breakfast.`}
      >
        <FactsTable
          caption="Honeymoon Suite facts"
          rows={[
            ['Best for', 'Honeymoons and anniversaries'],
            ['Guests', 'Two, or three with an extra bed'],
            ['Jacuzzi', 'Private to the suite'],
            ['Bed', 'Four-poster double'],
            ['Price per night', `${rupees(suite.rate)} plus 18% GST`],
            ['Total with GST', total],
            ['Breakfast', 'Included, served at the restaurant'],
            ['In the room', ROOM_AMENITIES.join(', ')],
            [
              'Check-in and check-out',
              `From ${RESORT.checkIn}, and by ${RESORT.checkOut}`,
            ],
            ['Rate checked', RATES_CHECKED],
          ]}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="The room"
          title="Wrapped in warm timber"
          image="/Rooms/Honeymoon Suite with Jacuzzi.jpg"
          alt="Honeymoon Suite with timber walls, sofa and glass doors to the balcony"
        >
          <p>
            The walls, floor and ceiling are all wood, and at night a soft light
            runs under the bed and along the roofline. There is a sofa by the
            window for slow mornings.
          </p>
          <p>
            Glass doors run across one side of the room and open to a balcony
            with two chairs, level with the trees.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="Evenings"
          title="Dinner, then a long soak"
          image="/gallery/masonry/9.jpg"
          alt="Stone path lit at dusk, leading to the thatched building at Chembarathi"
          reversed
        >
          <p>
            Dinner is served at the restaurant from 8:30 to 10 PM. Order at
            least three hours ahead, because the kitchen cooks to order.
          </p>
          <p>
            For a birthday, anniversary or honeymoon, tell us before you arrive.
            We can talk through a candlelight dinner and how you would like the
            evening to go.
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
