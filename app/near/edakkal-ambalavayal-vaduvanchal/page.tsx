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
import { LOWEST_RATE, rupees } from '@/app/lib/resort';
import { breadcrumbNode, pageNode, resortRef } from '@/app/lib/schema';

const PATH = '/near/edakkal-ambalavayal-vaduvanchal';
const TITLE = 'Resort near Edakkal Caves and Ambalavayal | Chembarathi';
const DESCRIPTION =
  'Stay near Edakkal Caves, Ambalavayal and Vaduvanchal in Wayanad. Distances from the resort, opening days, ticket limits and an easy one-day plan.';
const IMAGE = '/pages/valley-view.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  imageAlt: 'Forested valley and mountain seen from Chembarathi',
});

/**
 * "Resort" distances are the ones the resort publishes with its booking
 * engine. "Town" distances are by road from Vaduvanchal town.
 */
const PLACES = [
  [
    'Neelimala Viewpoint',
    '10 km from the resort',
    'Views of the valley and waterfall',
    'Ask us if the path is open',
  ],
  [
    'Kanthanpara Waterfalls',
    '11 km from the resort',
    'A gentle waterfall, short walk',
    'Best from June to December',
  ],
  [
    'Heritage Museum, Ambalavayal',
    '15 km from the resort',
    'Stone tools, sculpture and local history',
    'Easy to pair with Edakkal',
  ],
  [
    'Edakkal Caves',
    '18 km from the resort',
    'Rock carvings, reached by a steep climb',
    'Closed on Mondays. 1,920 visitors a day',
  ],
  [
    'Phantom Rock',
    '14 km from town',
    'Rock formation and viewpoint',
    'Go early or near sunset',
  ],
  [
    'Karapuzha Dam',
    '16 km from town',
    'Lake, gardens and rides',
    'Open 9 AM to 6 PM',
  ],
  [
    'Soochipara Falls',
    '25 km from town',
    'Large waterfall, longer walk down',
    'Open 8 AM to 5 PM. 500 visitors a day',
  ],
];

const faq = toFaq([
  [
    'How far is Chembarathi from Edakkal Caves?',
    'About 18 km by road. Tickets are sold at the caves, and only 1,920 people are allowed in each day, so go in the morning.',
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
    'The Heritage Museum, and the agricultural research station, which holds the Pooppoli flower show around the New Year. The present show runs from 29 December 2026 to 17 January 2027.',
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
          resortRef,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: IMAGE,
          }),
          breadcrumbNode(PATH, 'What is nearby'),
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
        description="Caves, viewpoints and waterfalls by day. A quiet hillside by evening."
        image="/og-image.jpg"
        topic="staying near Edakkal and Ambalavayal"
      />

      <Section
        eyebrow="Distances"
        title="What is close to us"
        description={`Chembarathi is a boutique resort in Vaduvanchal, Wayanad, about 18 km from Edakkal Caves and 15 km from the Heritage Museum in Ambalavayal. Rooms start at ${rupees(LOWEST_RATE)} a night plus GST, with breakfast.`}
      >
        <DataTable
          caption="Places near Chembarathi Wayanad"
          head={['Place', 'Distance', 'What it is', 'Before you go']}
          rows={PLACES}
          note="Town means Vaduvanchal town. Opening hours and visitor limits were checked in December 2026 and can change with the weather, so ask us in the morning before you leave."
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="A day out"
          title="Edakkal, Ambalavayal and back for tea"
          image="/pages/cottage-stone-path.jpg"
          alt="Stone path leading back to a timber cottage in the forest"
          portrait
        >
          <p>
            Have breakfast at 8:30 and drive to Edakkal Caves. The climb is
            steep in parts, so wear shoes with grip and carry water.
          </p>
          <p>
            On the way back, stop at the Heritage Museum in Ambalavayal and then
            at Phantom Rock if the sky is clear. Snacks are served here from 4
            to 6:30 PM.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="A shorter outing"
          title="Vaduvanchal and its waterfalls"
          image="/pages/waterfall-in-forest.jpg"
          alt="Thin waterfall running down a forested hillside, seen from above"
          reversed
          portrait
        >
          <p>
            Kanthanpara is the easy choice when you only want a couple of hours
            out. It is close, and the walk is short.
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
