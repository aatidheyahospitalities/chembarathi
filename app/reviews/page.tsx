import type { Metadata } from 'next';

import JsonLd from '@/app/components/JsonLd';
import UserReviewCard from '@/app/components/UserReviewCard';
import ActionLinks from '@/app/components/landing/ActionLinks';
import { FactsTable } from '@/app/components/landing/FactsTable';
import RelatedPages from '@/app/components/landing/RelatedPages';
import Section from '@/app/components/landing/Section';
import StayCards from '@/app/components/landing/StayCards';
import SectionHeading from '@/app/components/SectionHeading';
import { pageLinks } from '@/app/components/landing/links';
import { buildMetadata } from '@/app/lib/metadata';
import { RESORT } from '@/app/lib/resort';
import { breadcrumbNode, pageNode, resortNode } from '@/app/lib/schema';

const PATH = '/reviews';
const TITLE = 'Chembarathi Wayanad Resort Reviews and Guest Ratings';
const DESCRIPTION =
  'Read Chembarathi Wayanad reviews from guests, see the Google and Tripadvisor scores with dates, and find links to the review sites.';

export const metadata: Metadata = buildMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: '/og/reviews.jpg',
  imageAlt:
    'Cottage bedroom at Chembarathi with a timber ceiling and warm lighting',
});

const SCORES_CHECKED = '28 December 2026';

/** Word for word as the guests wrote them. Do not edit. */
const REVIEWS = [
  {
    name: 'Yadhu Krishnan',
    review:
      'I had an amazing stay at Chemparathi Resort. The location is serene and surrounded by beautiful greenery, making it a perfect escape from busy city life. The rooms were spotless, spacious, and very comfortable. The staff were extremely friendly and attentive, always ensuring we had everything we needed. The food was delicious and freshly prepared. Overall, it was a refreshing and memorable experience. Highly recommended!',
    date: 'March 2026',
    rating: 5,
  },
  {
    name: 'Akhil Mohan',
    review:
      'The atmosphere was calm, cozy, and peaceful, making it a truly relaxing place to stay. The climate and overall ambience added to the experience and were exceptionally pleasant. The service was excellent, with staff providing attentive and courteous hospitality throughout our stay. The food was also very good and well-prepared. The candlelight dinner was beautifully arranged and added a special touch to our stay. Overall, it was a wonderful experience, and we thoroughly enjoyed our time here.',
    date: 'July 2026',
    rating: 5,
  },
  {
    name: 'Farhan',
    review:
      'The property is tucked inside greenery with such peaceful vibes. The thatched cottages, clean lawns, and warm hospitality made our trip special. The staff were very courteous and responsive. If you want to wake up to birds, mist, and pure calm—this is the place. Highly recommended for couples and families. We’ll definitely come back! Thank you, Team Chembarathi.',
    date: 'July 2026',
    rating: 5,
  },
];

function Source({
  href,
  children,
}: Readonly<{ href: string; children: string }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline! underline-offset-4"
    >
      {children}
    </a>
  );
}

export default function ReviewsPage() {
  return (
    <div className="pt-20!">
      <JsonLd
        graph={[
          resortNode,
          pageNode({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            image: '/og/reviews.jpg',
          }),
          breadcrumbNode(PATH, 'Guest reviews'),
        ]}
      />

      <div className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-10x)">
        <SectionHeading
          as="h1"
          eyebrow="Reviews"
          title="Chembarathi Wayanad Guest Reviews"
          description={`Chembarathi Wayanad is rated 4.7 out of 5 on Google from 867 reviews, and 4.9 out of 5 on Tripadvisor from 181 reviews, as of ${SCORES_CHECKED}. Read them all on the original sites below.`}
        >
          <ActionLinks topic="staying at Chembarathi" />
        </SectionHeading>

        <FactsTable
          caption="Where to read reviews"
          rows={[
            [
              'Google',
              <Source key="google" href={RESORT.mapUrl}>
                4.7 out of 5, 867 reviews
              </Source>,
            ],
            [
              'Tripadvisor',
              <Source
                key="tripadvisor"
                href="https://www.tripadvisor.in/Hotel_Review-g2288635-d25419342-Reviews-Chembarathi_Wayanad-Vaduvanchal_Wayanad_District_Kerala.html"
              >
                4.9 out of 5, 181 reviews
              </Source>,
            ],
            [
              'Agoda',
              <Source
                key="agoda"
                href="https://www.agoda.com/en-ie/chembarathi-wayanad-boutique-resort/hotel/wayanad-in.html"
              >
                8.2 out of 10, 70 reviews
              </Source>,
            ],
            [
              'Booking.com',
              <Source
                key="booking"
                href="https://www.booking.com/hotel/in/chembarathi-wayand-boutique-resort.html"
              >
                7.3 out of 10, 18 reviews
              </Source>,
            ],
            ['Scores checked', SCORES_CHECKED],
          ]}
        />
      </div>

      <Section
        eyebrow="In their words"
        title="From recent guests"
        description="Three reviews from 2026, as the guests wrote them."
      >
        <ul className="grid grid-cols-3 gap-(--spacing-padding-6x) lg:!grid-cols-1">
          {REVIEWS.map(review => (
            <li
              key={review.name}
              className="[&>div]:w-full! [&_button]:text-(--typography-color-primary-100)!"
            >
              <UserReviewCard {...review} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        eyebrow="Your turn"
        title="Stayed with us?"
        description="Tell others what it was like, good or bad. An honest review on Google or on the site you booked with helps the next guest choose, and helps us do better."
      />

      <StayCards
        title="Find Your Room"
        stays={['villa', 'suite', 'mountain']}
      />
      <RelatedPages links={pageLinks('rates', 'couples', 'location')} />
    </div>
  );
}
