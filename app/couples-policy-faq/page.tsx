import type { Metadata } from 'next';
import Link from 'next/link';

import JsonLd from '@/app/components/JsonLd';
import ActionLinks from '@/app/components/landing/ActionLinks';
import FaqList from '@/app/components/landing/FaqList';
import { FactsTable } from '@/app/components/landing/FactsTable';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import SplitPanel, { PanelGroup } from '@/app/components/landing/SplitPanel';
import StayCards from '@/app/components/landing/StayCards';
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

const PATH = '/couples-policy-faq';
const TITLE = 'Couple Friendly Resort in Wayanad: House Rules and FAQ';
const DESCRIPTION =
  'A couple friendly resort in Wayanad. Clear answers on check-in, ID, visitors, children, pets, food, meals and cancellation at Chembarathi.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/couples.jpg',
  imageAlt: 'Stone path leading to a timber cottage in the forest',
});

const faq = toFaq([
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
          breadcrumbNode(PATH, 'Couples and house rules'),
          faqNode(PATH, faq),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Good to know"
          title="A Couple Friendly Resort in Wayanad"
          description="Yes, Chembarathi is couple friendly. Rooms are set for two, visitors are not allowed in the cottages, and check-in is from 2 PM. The house rules are below."
        >
          <ActionLinks topic="the house rules" />
        </SectionHeading>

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
            <Link
              href="/stay/private-pool-villa"
              className="underline! underline-offset-4"
            >
              Private Pool Villa
            </Link>{' '}
            or the{' '}
            <Link
              href="/stay/honeymoon-suite-jacuzzi"
              className="underline! underline-offset-4"
            >
              Honeymoon Suite with Jacuzzi
            </Link>
            .
          </p>
        </SplitPanel>

        <SplitPanel
          tag="Meals"
          title="Meal times"
          image="/pages/thatched-roof-from-above.jpg"
          alt="Thatched roof at Chembarathi seen from above, with garden all around"
          reversed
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
      <RelatedPages links={pageLinks('honeymoon', 'rates', 'location')} />
    </div>
  );
}
