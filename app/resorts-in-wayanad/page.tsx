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
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/resorts-in-wayanad';
const TITLE = 'Resorts in Wayanad: Which Area Is Best to Stay In?';
const DESCRIPTION =
  'Looking at resorts in Wayanad? Compare Vythiri, Kalpetta, Meppadi, Sulthan Bathery, Ambalavayal and Mananthavady, and see what to ask before you book.';
const HERO = '/gallery/masonry/8.jpg';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/gallery.jpg',
  imageAlt: 'Infinity pool and timber deck in the Wayanad forest, from above',
});

/** Area, who it suits, what is close, and what to know. */
const AREAS = [
  [
    'Vythiri and Lakkidi',
    'A first visit, coming up from Kozhikode',
    'Pookode Lake, Lakkidi viewpoint',
    'About 60 km from Kozhikode. The area with the best-known resorts, and the busiest road',
  ],
  [
    'Kalpetta',
    'A central base with shops and restaurants',
    'Most of the district by road',
    'The district headquarters, 72 km from Kozhikode. More town than forest',
  ],
  [
    'Meppadi',
    'Tea estates and trekking',
    'Chembra Peak, Soochipara Falls',
    'Treks need a permit and close in bad weather. Check before you go',
  ],
  [
    'Ambalavayal and Vaduvanchal',
    'A quiet stay near the caves and viewpoints',
    'Edakkal Caves, Heritage Museum, Phantom Rock',
    'Fewer resorts and less traffic. Chembarathi is here',
  ],
  [
    'Sulthan Bathery',
    'Wildlife, and coming from Mysore or Bangalore',
    'Muthanga Wildlife Sanctuary',
    'A busy town. Muthanga is 16 km to the east',
  ],
  [
    'Padinjarathara',
    'Lake and dam views',
    'Banasura Sagar Dam, Karlad Lake',
    'Good for boating. A long drive from Edakkal and Muthanga',
  ],
  [
    'Mananthavady',
    'Temples and the northern forest',
    'Thirunelli Temple, Kuruva Island, Tholpetty',
    'The far north of the district, 106 km from Kozhikode',
  ],
];

const faq = toFaq([
  [
    'Which part of Wayanad is best to stay in?',
    'It depends on your plan. Vythiri has the best-known resorts and is closest to Kozhikode. Kalpetta is the most central. Ambalavayal and Vaduvanchal are quieter and close to Edakkal Caves. Mananthavady suits a trip to Thirunelli and Tholpetty.',
  ],
  [
    'Which side of Wayanad is closest to Bangalore and Mysore?',
    'The Sulthan Bathery side. The road from Mysore comes through Bandipur and Muthanga, and the forest stretch is closed to general traffic at night. Ambalavayal and Vaduvanchal are a short drive further.',
  ],
  [
    'How much does a resort in Wayanad cost?',
    'Prices vary a lot by area, season and room. To compare resorts in Wayanad on price, use the same dates and number of guests, then check if tax, breakfast and extra beds are included and what cancelling costs. At Chembarathi, breakfast is included and GST is extra.',
  ],
  [
    'How many days do you need in Wayanad?',
    'Two days and two nights is enough for one side of the district. Take three if you want to see both Vythiri and the Edakkal side, because the roads are slow and winding.',
  ],
  [
    'Which resorts in Wayanad have a private pool?',
    'Several do, usually in one or two villas and not in every room. Ask if the pool belongs to your room alone. At Chembarathi, the Private Pool Villa has its own pool, and all guests share the infinity pool.',
  ],
]);

const linkClass = 'underline! underline-offset-4';

export default function ResortsInWayanadPage() {
  return (
    <div>
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: HERO,
          }),
          breadcrumbNode(PATH, 'Resorts in Wayanad'),
          faqNode(PATH, faq),
        ]}
      />

      <PageHero
        eyebrow="Where to stay"
        title="Resorts in Wayanad"
        description="Pick the area first, then the resort. Wayanad is bigger than it looks on a map."
        image={HERO}
        imageAlt="Infinity pool and timber deck in the Wayanad forest, seen from above"
        topic="staying in Wayanad"
      />

      <Section
        eyebrow="Areas"
        title="Which part of Wayanad?"
        description="Vythiri is the easy choice for a first trip from Kozhikode. Kalpetta is the most central. For Edakkal Caves and a quieter stay, look at Ambalavayal and Vaduvanchal, which is where we are."
      >
        <DataTable
          caption="Areas to stay in Wayanad compared"
          head={['Area', 'Good for', 'Close to', 'Good to know']}
          rows={AREAS}
          note="Distances from Kozhikode are from Kerala Tourism. Opening days and permits change with the weather, so check before you travel."
        />
      </Section>

      <Section
        eyebrow="For couples"
        title="Where to stay in Wayanad for couples"
        description="Decide how you want to spend the day, then pick the area. This is about location only. We have not ranked any resort."
      >
        <FactsTable
          caption="Where to stay in Wayanad for couples, by the kind of trip"
          rows={[
            [
              'Quiet, with one outing a day',
              'Ambalavayal and Vaduvanchal, close to Edakkal Caves',
            ],
            [
              'The shortest drive from Kozhikode',
              'Vythiri and Lakkidi, where you will find the most company',
            ],
            [
              'Tea estates and walks',
              'Meppadi. Check which treks are open first',
            ],
            [
              'Coming from Bangalore or Mysore',
              'Sulthan Bathery, or Ambalavayal and Vaduvanchal a little further on',
            ],
            [
              'Lake views and boating',
              'Padinjarathara, near Banasura Sagar Dam',
            ],
            [
              'Our own rooms for two',
              <Link
                key="couples"
                href="/couples-policy-faq"
                className={linkClass}
              >
                Couple resort in Vaduvanchal, Wayanad
              </Link>,
            ],
          ]}
        />
      </Section>

      <Section
        eyebrow="Before you book"
        title="Six things to ask any resort"
        description="These change what you pay and how the stay feels. Ask them wherever you book. Our own answers are here so you can compare."
      >
        <FactsTable
          caption="Questions to ask a resort in Wayanad, with our answers"
          rows={[
            [
              'Is tax in the price?',
              'GST is added to our room rate. Ask us for the total',
            ],
            ['Is breakfast included?', 'Yes, in all six stays'],
            [
              'Is the pool private or shared?',
              'The villa has its own pool. The infinity pool is shared',
            ],
            [
              'What is the last bit of road like?',
              'A narrow hill road. Try to arrive before dark',
            ],
            [
              'Can we eat there?',
              'Yes, three meals a day. Please order three hours ahead',
            ],
            [
              'What if we cancel?',
              'Free up to 14 days before. After that there is a charge',
            ],
          ]}
        />
      </Section>

      <PanelGroup>
        <SplitPanel
          tag="Our side of Wayanad"
          title="Staying in Vaduvanchal"
          image="/pages/valley-view.jpg"
          alt="Forested valley and mountain seen from Chembarathi in Vaduvanchal"
          portrait
        >
          <p>
            Chembarathi is a small boutique resort on a forested hillside in
            Vaduvanchal. It suits couples who want a quiet place, with{' '}
            <Link
              href="/near/edakkal-ambalavayal-vaduvanchal"
              className={linkClass}
            >
              Edakkal Caves about 18 km away
            </Link>
            .
          </p>
          <p>
            If your list is mostly Pookode Lake, Lakkidi and Banasura Sagar, a
            resort on the Vythiri side will save you a lot of driving.
          </p>
        </SplitPanel>

        <SplitPanel
          tag="For couples"
          title="Coming for a honeymoon?"
          image="/cottages/honeymoon-suite-jacuzzi.jpg"
          alt="Four-poster bed in the Honeymoon Suite at Chembarathi"
          reversed
        >
          <p>
            Many of our guests are couples. See our{' '}
            <Link href="/honeymoon" className={linkClass}>
              honeymoon resort page
            </Link>{' '}
            to plan a package, or go straight to the{' '}
            <Link href="/stay/private-pool-villa" className={linkClass}>
              private pool villa
            </Link>
            .
          </p>
          <p>
            Travelling from Bangalore or Mysore? Read the{' '}
            <Link href="/location" className={linkClass}>
              route notes
            </Link>{' '}
            first, because the Bandipur road closes at night.
          </p>
        </SplitPanel>
      </PanelGroup>

      <FaqList title="Choosing a Resort" faq={faq} name="areas-faq" />
      <StayCards title="Stay With Us" stays={['villa', 'suite', 'mountain']} />
      <RelatedPages links={pageLinks('rates', 'reviews', 'location')} />
    </div>
  );
}
