import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable, FactsTable } from '@/app/components/landing/FactsTable';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import SectionHeading from '@/app/components/SectionHeading';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import { RESORT } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/location';
const TITLE = 'How to Reach Chembarathi Wayanad from Bangalore and Calicut';
const DESCRIPTION =
  'Directions to Chembarathi resort in Vaduvanchal, Wayanad, from Bangalore, Mysore, Calicut airport, Kozhikode, Kochi and Coimbatore, with drive times.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/location.jpg',
  imageAlt: 'Chembarathi sign and stone path at dusk',
});

/** Road distance to Vaduvanchal town, and the time to allow with stops. */
const ROUTES = [
  ['Calicut airport (CCJ)', '104 km', '3 to 3.5 hours', 'Nearest airport'],
  [
    'Kozhikode',
    '102 km',
    '3 to 3.5 hours',
    'Thamarassery Ghat, slow on holidays',
  ],
  ['Kannur', '134 km', '3.5 to 4 hours', 'Kannur airport is 113 km away'],
  ['Mysore', '135 km', '3 to 3.5 hours', 'Through Bandipur, by day'],
  ['Thrissur', '170 km', '4.5 to 5 hours', ''],
  ['Coimbatore', '213 km', '5 to 6 hours', ''],
  ['Kochi', '236 km', '6 to 7 hours', ''],
  ['Bangalore', '274 km', '6 to 7 hours', 'Through Bandipur, by day'],
];

const faq = toFaq([
  [
    'Which is the nearest airport to Chembarathi Wayanad?',
    'Calicut International Airport, about 104 km from Vaduvanchal. Allow 3 to 3.5 hours by road. Kannur airport is a little further at about 113 km.',
  ],
  [
    'How far is the resort from Bangalore?',
    'Chembarathi is about 274 km from Bangalore, measured to Vaduvanchal. Allow 6 to 7 hours with stops. The usual road runs through Mysore and Bandipur.',
  ],
  [
    'Can we cross Bandipur at night?',
    'No. The road through Bandipur is closed to private vehicles from 9 PM to 6 AM. Plan to cross it in daylight, and check the hours again before you leave.',
  ],
  [
    'Do you arrange a pickup?',
    'Yes, ask us when you book. Tell us where you are arriving and at what time, and we will confirm the car and the cost.',
  ],
]);

export default function LocationPage() {
  return (
    <div className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: '/gallery/masonry/9.jpg',
          }),
          breadcrumbNode(PATH, 'How to reach us'),
          faqNode(PATH, faq),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Location"
          title="How to Reach Chembarathi Wayanad"
          description="Chembarathi is at Kadassery, Vaduvanchal, on the south-eastern side of Wayanad in Kerala, 673581. Calicut is the nearest airport, about 104 km away. Allow 3 to 3.5 hours from there, and 6 to 7 hours from Bangalore."
        >
          <ActionLinks topic="getting to the resort" />
        </SectionHeading>

        <div className="relative w-full aspect-video overflow-hidden rounded-4xl sm:!aspect-[4/5] xs:!rounded-[16px]">
          <iframe
            src={`https://www.google.com/maps?q=${encodeURIComponent(RESORT.name)}&output=embed`}
            title={`Map showing ${RESORT.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <FactsTable
          caption="Address and contact"
          rows={[
            [
              'Address',
              `${RESORT.name}, ${RESORT.street}, Wayanad, ${RESORT.region} ${RESORT.postalCode}`,
            ],
            [
              'Phone and WhatsApp',
              <a
                key="phone"
                href={RESORT.phoneHref}
                className="underline! underline-offset-4"
              >
                {RESORT.phoneDisplay}
              </a>,
            ],
            [
              'Map',
              <a
                key="map"
                href={RESORT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline! underline-offset-4"
              >
                Get directions
              </a>,
            ],
            ['Check-in', `From ${RESORT.checkIn}`],
          ]}
        />
      </div>

      <Section
        eyebrow="By road"
        title="Distances and drive times"
        description="Distances are to Vaduvanchal town, by the usual road. Times are our estimate with a stop and normal traffic. Add more on weekends and public holidays."
      >
        <DataTable
          caption="Distance and drive time to Vaduvanchal"
          head={['From', 'Distance', 'Time to allow', 'Good to know']}
          rows={ROUTES}
          note="Checked in December 2026. Look at live traffic before you set out."
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="From Bangalore and Mysore"
          title="Cross Bandipur by daylight"
          image="/pages/valley-view.jpg"
          alt="Forested valley and mountain seen from Chembarathi"
          portrait
        >
          <p>
            The road from Mysore goes through Bandipur, which shuts to general
            traffic at night. Leave Bangalore early in the morning and you can
            be here for check-in at 2 PM.
          </p>
          <p>
            On the way home, start after breakfast. You will clear the forest
            with plenty of light left.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="The last stretch"
          title="Call us when you are close"
          image="/gallery/masonry/9.jpg"
          alt="Chembarathi sign and stone path at dusk"
          reversed
        >
          <p>
            The final approach is a narrow hill road. If it is your first visit,
            try to arrive before dark, and call{' '}
            <a
              href={RESORT.phoneHref}
              className="underline! underline-offset-4"
            >
              {RESORT.phoneDisplay}
            </a>{' '}
            if the map confuses you.
          </p>
          <p>
            Parking is free. Once you are settled, see{' '}
            <Link
              href="/near/edakkal-ambalavayal-vaduvanchal"
              className="underline! underline-offset-4"
            >
              what is nearby
            </Link>
            .
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Travel Questions" faq={faq} name="location-faq" />
      <RelatedPages links={pageLinks('nearby', 'rates', 'couples')} />
    </div>
  );
}
