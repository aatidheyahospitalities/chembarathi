import {
  BOOKING_ENGINE_URL,
  HIGHEST_RATE,
  LOWEST_RATE,
  RESORT,
  ROOM_AMENITIES,
  rupees,
  type Stay,
} from './resort';
import { SITE_NAME, SITE_URL } from './metadata';
import type { FaqItemType } from './type';

/**
 * Builders for the JSON-LD on each page.
 *
 * Everything points at one resort node through `RESORT_ID`, so search engines
 * read the pages as describing a single place. Mark up only what a visitor can
 * see on the page, and do not add our own star ratings.
 */

type Node = Record<string, unknown>;

export const RESORT_ID = `${SITE_URL}/#resort`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const absolute = (path: string) => `${SITE_URL}${encodeURI(path)}`;

const amenity = (name: string): Node => ({
  '@type': 'LocationFeatureSpecification',
  name,
  value: true,
});

export const resortNode: Node = {
  '@type': 'Resort',
  '@id': RESORT_ID,
  name: RESORT.name,
  url: SITE_URL,
  alternateName: [SITE_NAME, 'Chembarathi Resort'],
  description:
    'Boutique resort in Vaduvanchal, Wayanad, with a private pool villa, a honeymoon suite with jacuzzi, four cottage types and an infinity pool.',
  image: [
    absolute('/og-image.jpg'),
    absolute('/cottages/private-pool-villa.jpg'),
    absolute('/cottages/honeymoon-suite-jacuzzi.jpg'),
  ],
  logo: absolute('/logo-white.svg'),
  telephone: RESORT.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESORT.street,
    addressLocality: 'Wayanad',
    addressRegion: RESORT.region,
    postalCode: RESORT.postalCode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: RESORT.latitude,
    longitude: RESORT.longitude,
  },
  hasMap: RESORT.mapUrl,
  checkinTime: '14:00',
  checkoutTime: '11:00',
  petsAllowed: false,
  currenciesAccepted: 'INR',
  priceRange: `${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night plus GST`,
  amenityFeature: [
    'Infinity pool',
    'Restaurant',
    'Free parking',
    'Garden',
    'Forest walks',
  ].map(amenity),
  sameAs: [
    RESORT.mapUrl,
    'https://www.instagram.com/chembarathiwayanad',
    'https://www.facebook.com/chembarathiwayanad',
    'https://www.tripadvisor.in/Hotel_Review-g2288635-d25419342-Reviews-Chembarathi_Wayanad-Vaduvanchal_Wayanad_District_Kerala.html',
    'https://www.booking.com/hotel/in/chembarathi-wayand-boutique-resort.html',
  ],
};

export const websiteNode: Node = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: 'en-IN',
  publisher: { '@id': RESORT_ID },
};

type PageInput = {
  path: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
};

export function pageNode({
  path,
  name,
  description,
  type = 'WebPage',
  image,
}: PageInput): Node {
  const url = `${SITE_URL}${path}`;

  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: { '@id': RESORT_ID },
    ...(image && {
      primaryImageOfPage: { '@type': 'ImageObject', url: absolute(image) },
    }),
  };
}

export function breadcrumbNode(path: string, name: string): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function faqNode(path: string, faq?: FaqItemType | null): Node | null {
  const items = faq?.faqItemCollection?.items ?? [];
  if (!items.length) return null;

  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** A room and the offer to book it. */
export function stayNodes(stay: Stay): Node[] {
  const url = `${SITE_URL}${stay.path}`;
  const roomId = stay.path.includes('#') ? url : `${url}#room`;

  return [
    {
      '@type': ['HotelRoom', 'Product'],
      '@id': roomId,
      name: stay.name,
      url,
      image: absolute(stay.image),
      containedInPlace: { '@id': RESORT_ID },
      occupancy: { '@type': 'QuantitativeValue', maxValue: stay.maxGuests },
      amenityFeature: ROOM_AMENITIES.map(amenity),
    },
    {
      '@type': 'Offer',
      '@id': `${roomId}-offer`,
      url: BOOKING_ENGINE_URL,
      itemOffered: { '@id': roomId },
      offeredBy: { '@id': RESORT_ID },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: stay.rate,
        priceCurrency: 'INR',
        unitCode: 'DAY',
        unitText: 'night',
        valueAddedTaxIncluded: false,
      },
    },
  ];
}
