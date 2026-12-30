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
import { HIGHEST_RATE, LOWEST_RATE, rupees } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/near/edakkal-ambalavayal-vaduvanchal';
const TITLE = 'Resort near Edakkal Caves, Ambalavayal and Vaduvanchal';
const DESCRIPTION =
  'Stay at a resort in Vaduvanchal, near Edakkal Caves and Ambalavayal in Wayanad. Distances from the resort, opening days, ticket limits and a one-day plan.';
const IMAGE = '/pages/valley-view.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/nearby.jpg',
  imageAlt: 'Forested valley and mountain seen from Chembarathi',
});

/**
 * Place, distance from the resort (as published with the booking engine),
 * distance by road from Vaduvanchal town, and what to know first.
 */
const PLACES = [
  [
    'Edakkal Caves',
    '18 km',
    '13 km',
    'Closed on Mondays. 1,920 visitors a day',
  ],
  ['Heritage Museum, Ambalavayal', '15 km', '9 km', 'On the way to Edakkal'],
  ['Neelimala Viewpoint', '10 km', '', 'Ask us if the path is open'],
  ['Kanthanpara Waterfalls', '11 km', '', 'May close after heavy rain'],
  ['Phantom Rock', '', '14 km', 'Rock formation and viewpoint'],
  ['Karapuzha Dam', '', '16 km', 'Open 9 AM to 6 PM'],
  ['Soochipara Falls', '', '25 km', 'Open 8 AM to 5 PM. 500 visitors a day'],
];

const faq = toFaq([
  [
    'How far is Chembarathi from Edakkal Caves?',
    'About 18 km. Tickets are sold at the caves, and only 1,920 people are allowed in each day, so go in the morning.',
  ],
  [
    'Is Edakkal Caves open every day?',
    'No. It is closed on Mondays. On other days it is open from 8:30 AM to 4 PM.',
  ],
  [
    'Is there a resort in Vaduvanchal with a private pool?',
    'Yes. Chembarathi is in Kadassery, Vaduvanchal, and has a Private Pool Villa as well as an infinity pool for all guests.',
  ],
  [
    'What is there to see in Ambalavayal?',
    'The Heritage Museum, and the agricultural research station, which holds the Pooppoli flower show around the New Year. Check the dates for the year you travel.',
  ],
  [
    'How far is Soochipara Falls?',
    'About 25 km from Vaduvanchal town, or 45 minutes on a clear road. It takes 500 visitors a day and sells out on holidays.',
  ],
]);

const linkClass = 'underline! underline-offset-4';

export default function NearbyPage() {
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
          breadcrumbNode(PATH, 'What is nearby'),
          faqNode(PATH, faq),
          {
            '@type': 'ItemList',
            name: 'Places to visit near Chembarathi Wayanad',
            itemListElement: PLACES.map(([name], index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: { '@type': 'TouristAttraction', name },
            })),
          },
        ]}
      />

      <PageHero
        eyebrow="South-eastern Wayanad"
        title="A Resort near Edakkal Caves and Ambalavayal"
        description="A boutique resort in Vaduvanchal, 18 km from the caves."
        image="/gallery/masonry/9.jpg"
        imageAlt="Chembarathi sign and stone path at dusk"
        topic="staying near Edakkal and Ambalavayal"
      />

      <Section
        eyebrow="Distances"
        title="What is close to us"
        description={`Chembarathi is a boutique resort in Vaduvanchal, Wayanad, about 18 km from Edakkal Caves and 15 km from the Heritage Museum in Ambalavayal. Rooms cost ${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night plus GST, with breakfast.`}
      >
        <DataTable
          caption="Places near Chembarathi Wayanad"
          head={[
            'Place',
            'From the resort',
            'From Vaduvanchal town',
            'Before you go',
          ]}
          rows={PLACES}
          note="The town is a few kilometres from us, so allow a little more from the resort. Opening hours and visitor limits were checked in December 2026 and can change with the weather, so ask us in the morning before you leave."
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="A day out"
          title="Edakkal and Ambalavayal"
          image="/pages/cottage-stone-path.jpg"
          alt="Stone path leading back to a timber cottage in the forest"
          portrait
        >
          <p>
            Have breakfast at 8:30 and drive to Edakkal Caves. You climb to
            reach the carvings, so wear shoes with grip and carry water.
          </p>
          <p>
            On the way back, stop at the Heritage Museum in Ambalavayal. Snacks
            are served here from 4 to 6:30 PM.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="A shorter outing"
          title="Vaduvanchal and its waterfalls"
          image="/pages/waterfall-in-forest.jpg"
          alt="Stream falling down the forested hillside near Chembarathi"
          reversed
          portrait
        >
          <p>
            Kanthanpara Waterfalls is 11 km from us, which makes it the nearest
            waterfall on this list.
          </p>
          <p>
            Paths and falls may shut after heavy rain or by order of the Forest
            Department. We will tell you what is open that day.
          </p>
        </SplitPanel>
      </PanelGroup>

      <Section
        eyebrow="Getting here"
        title="Where this side of Wayanad sits"
        description="Vaduvanchal is in the south-east of the district, well away from the Vythiri and Lakkidi side where most resorts are. That puts you nearer to Edakkal and Ambalavayal."
      >
        <p className="text-xl-regular text-(--typography-color-secondary-800) xs:!text-body-lg">
          See{' '}
          <Link href="/location" className={linkClass}>
            how to reach us
          </Link>{' '}
          from Calicut airport, Bangalore, Mysore and Kochi.
        </p>
      </Section>

      <FaqList title="Questions About the Area" faq={faq} name="nearby-faq" />
      <StayCards
        title="Where You Would Stay"
        stays={['mountain', 'villa', 'forest']}
      />
      <RelatedPages links={pageLinks('location', 'rates', 'honeymoon')} />
    </div>
  );
}
