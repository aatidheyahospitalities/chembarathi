import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
import FaqList from '@/app/components/landing/FaqList';
import { DataTable, FactsTable } from '@/app/components/landing/FactsTable';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import StayCards from '@/app/components/landing/StayCards';
import SectionHeading from '@/app/components/SectionHeading';
import { pageLinks } from '@/app/components/landing/links';
import { toFaq } from '@/app/components/landing/toFaq';
import { buildMetadata } from '@/app/lib/metadata';
import { RESORT, STAYS, type StayKey } from '@/app/lib/resort';
import {
  breadcrumbNode,
  faqNode,
  pageNode,
  resortNode,
} from '@/app/lib/schema';

const PATH = '/couples-policy-faq';
const TITLE = 'Couple Resort in Wayanad: Rooms, Privacy and House Rules';
const DESCRIPTION =
  'A couple friendly resort in Wayanad. See which room suits two, how private each one is, what to do nearby, and our rules on ID, visitors and check-in.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/couples.jpg',
  imageAlt: 'Stone path leading to a timber cottage in the forest',
});

/** Stay, what makes it private, and who it suits. */
const PRIVACY: [StayKey, string, string][] = [
  ['villa', 'A pool used only by you', 'Swimming without company'],
  ['suite', 'A jacuzzi used only by you', 'An evening in'],
  ['mountain', 'Your own balcony', 'Waking up to the mountain'],
  ['forest', 'Your own balcony', 'Quiet, on the forest side'],
];

const faq = toFaq([
  [
    'Which room is the most private?',
    'The Private Pool Villa. Its pool is outside the bedroom and only the guests in the villa use it. The Honeymoon Suite is next, with its own jacuzzi.',
  ],
  [
    'Is Chembarathi couple friendly?',
    'Yes. Many of our guests are couples and newlyweds, and rooms are set for two. Visitors who are not staying with us are not allowed in the cottages.',
  ],
  [
    'Which ID should we carry?',
    'Please carry photo ID for every adult. Guests aged 12 to 15 must also show a valid ID at check-in. If you have a question about ID, message us before you book.',
  ],
  [
    'What are the check-in and check-out times?',
    'Check-in is from 2 PM and check-out is by 11 AM. Early check-in or late check-out depends on availability and costs extra.',
  ],
  [
    'Are children allowed?',
    'Yes. Children under 12 must be with an adult at all times. There are steps, forest and a pool on the property.',
  ],
  ['Are pets allowed?', 'No, we are not able to host pets.'],
  [
    'Can we bring food from outside?',
    'Outside food is not permitted. Our restaurant serves breakfast, lunch, snacks and dinner. Please order at least three hours ahead.',
  ],
  [
    'Is a hospital close by?',
    'The nearest hospital is about 8 km away, roughly 20 minutes by road. We keep first aid at the resort but there is no doctor on call.',
  ],
]);

const linkClass = 'underline! underline-offset-4';

export default function CouplesPolicyPage() {
  return (
    <div className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: '/gallery/masonry/3.jpg',
          }),
          breadcrumbNode(PATH, 'Couple resort'),
          faqNode(PATH, faq),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="For couples"
          title="Couple Resort in Wayanad"
          description="Chembarathi is a couple friendly resort in Vaduvanchal, Wayanad. Rooms are set for two, the cottages stand apart among the trees, and only staying guests are allowed in them. Here is which room to pick, what to do nearby, and the house rules."
        >
          <ActionLinks rateFor="a stay for two" />
        </SectionHeading>

        <DataTable
          caption="Rooms for two at Chembarathi and how private they are"
          head={['Room', 'What is only yours', 'Good for']}
          rows={PRIVACY.map(([key, yours, goodFor]) => [
            <Link key={key} href={STAYS[key].path} className={linkClass}>
              {STAYS[key].name}
            </Link>,
            yours,
            goodFor,
          ])}
          note="All rooms are set for two, and breakfast is included."
        />
      </div>

      <PanelGroup>
        <SplitPanel
          tag="Privacy"
          title="Cottages set apart"
          image="/gallery/masonry/3.jpg"
          alt="Timber cottage on stilts in the forest at Chembarathi"
        >
          <p>
            The cottages are set apart on the hillside with trees between them.
            Each one has its own balcony.
          </p>
          <p>
            For the most privacy, look at the{' '}
            <Link href="/stay/private-pool-villa" className={linkClass}>
              Private Pool Villa
            </Link>{' '}
            or the{' '}
            <Link href="/stay/honeymoon-suite-jacuzzi" className={linkClass}>
              Honeymoon Suite with Jacuzzi
            </Link>
            .
          </p>
        </SplitPanel>

        <SplitPanel
          tag="Nearby"
          title="A slow day out for two"
          image="/pages/valley-view.jpg"
          alt="Forested valley and mountain seen from Chembarathi in Vaduvanchal"
          reversed
        >
          <p>
            Go to{' '}
            <Link
              href="/near/edakkal-ambalavayal-vaduvanchal"
              className={linkClass}
            >
              Edakkal Caves
            </Link>{' '}
            in the morning, about 18 km away, and stop at the Heritage Museum in
            Ambalavayal on the way back.
          </p>
          <p>
            Keep the afternoon for the{' '}
            <Link href="/infinity-pool" className={linkClass}>
              infinity pool
            </Link>{' '}
            or your balcony. If this is your honeymoon, see our{' '}
            <Link href="/honeymoon" className={linkClass}>
              honeymoon resort page
            </Link>
            .
          </p>
        </SplitPanel>

        <SplitPanel
          tag="Meals"
          title="Meal times"
          image="/pages/thatched-roof-from-above.jpg"
          alt="Thatched roof at Chembarathi seen from above, with garden all around"
          portrait
        >
          <p>
            Breakfast is from 8:30 to 10 AM, lunch from 1 to 3 PM, snacks from 4
            to 6:30 PM and dinner from 8:30 to 10 PM.
          </p>
          <p>
            Our food is slow-cooked, so order at least three hours before. Meals
            that come with your booking are served at the restaurant.
          </p>
        </SplitPanel>
      </PanelGroup>

      <Section
        eyebrow="House rules"
        title="Good to know before you come"
        description="Most of these are here so that every couple gets a quiet stay."
      >
        <FactsTable
          caption="House rules at Chembarathi"
          rows={[
            ['Check-in', `From ${RESORT.checkIn}`],
            ['Check-out', `By ${RESORT.checkOut}`],
            ['Early or late', 'If a room is free, at extra cost'],
            ['ID', 'Please carry photo ID. Required for ages 12 to 15 as well'],
            ['Guests per room', 'Two. Ask us about extra beds'],
            ['Visitors', 'Not allowed in the cottages'],
            ['Children', 'Welcome. Under 12 with an adult at all times'],
            ['Pets', 'Not allowed'],
            ['Outside food', 'Not allowed'],
            ['Rooms', 'Non-smoking'],
            ['Noise', 'Please keep it quiet, for the forest and for others'],
          ]}
        />
      </Section>

      <Section
        eyebrow="Changes"
        title="Cancelling or moving your stay"
        description="Changing your dates follows the same terms as cancelling. Refunds take up to 10 working days, less a 5% payment gateway charge."
      >
        <FactsTable
          caption="Cancellation terms"
          rows={[
            ['14 days or more before check-in', 'Free'],
            ['7 to 14 days before', 'Half is charged'],
            ['Less than 7 days before', 'The full amount is charged'],
            [
              'Full terms',
              <Link
                key="policy"
                href="/policy"
                className="underline! underline-offset-4"
              >
                Policies and terms
              </Link>,
            ],
          ]}
        />
      </Section>

      <FaqList title="Guest Questions" faq={faq} name="couples-faq" />
      <StayCards title="Rooms for Two" stays={['villa', 'suite', 'forest']} />
      <RelatedPages links={pageLinks('honeymoon', 'areas', 'nearby')} />
    </div>
  );
}
