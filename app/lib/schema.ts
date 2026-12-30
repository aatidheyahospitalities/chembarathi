import {
  BOOKING_ENGINE_URL,
  HIGHEST_RATE,
  LOWEST_RATE,
  RESORT,
  STAY_LIST,
  rupees,
  withGst,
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

const roomIdFor = (stay: Stay) =>
  `${SITE_URL}${stay.path}${stay.path.includes('#') ? '' : '#room'}`;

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
  logo: absolute('/logo.png'),
  telephone: RESORT.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kadassery',
    addressLocality: 'Vaduvanchal, Wayanad',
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
  priceRange: `${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night plus 18% GST`,
  amenityFeature: [
    'Infinity pool',
    'Restaurant',
    'Free parking',
    'Garden',
    'Forest walks',
  ].map(amenity),
  audience: ['Couples', 'Honeymooners', 'Families'].map(audienceType => ({
    '@type': 'Audience',
    audienceType,
  })),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'reservations',
    telephone: RESORT.phoneE164,
    url: `${SITE_URL}/contact`,
  },
  potentialAction: {
    '@type': 'ReserveAction',
    target: BOOKING_ENGINE_URL,
    result: { '@type': 'LodgingReservation', name: 'Room booking' },
  },
  containsPlace: STAY_LIST.map(stay => ({
    '@type': 'HotelRoom',
    '@id': roomIdFor(stay),
    name: stay.name,
    url: `${SITE_URL}${stay.path}`,
  })),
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
  alternateName: [RESORT.name, 'Chembarathi Resort'],
  inLanguage: 'en-IN',
  publisher: { '@id': RESORT_ID },
};

type PageInput = {
  path: string;
  name: string;
  description: string;
  type?: string;
  /** A picture shown on the page. */
  image?: string;
  /** Path and hash of the node this page is mostly about. */
  mainEntity?: string;
};

export function pageNode({
  path,
  name,
  description,
  type = 'WebPage',
  image,
  mainEntity,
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
    ...(path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    ...(mainEntity && { mainEntity: { '@id': `${SITE_URL}${mainEntity}` } }),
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

/**
 * A room with its price. The offer has to sit inside the room, because Google
 * ignores a product that has no price of its own. The price is the total a
 * guest pays, with GST, as shown on the page. Pass `amenities` only where the
 * page lists them.
 */
export function stayNode(stay: Stay, amenities: string[] = []): Node {
  return {
    '@type': ['HotelRoom', 'Product'],
    '@id': roomIdFor(stay),
    name: stay.name,
    description: stay.summary,
    url: `${SITE_URL}${stay.path}`,
    image: absolute(stay.image),
    brand: { '@type': 'Brand', name: SITE_NAME },
    containedInPlace: { '@id': RESORT_ID },
    occupancy: { '@type': 'QuantitativeValue', maxValue: stay.maxGuests },
    amenityFeature: [...stay.features, ...amenities].map(amenity),
    offers: {
      '@type': 'Offer',
      url: BOOKING_ENGINE_URL,
      price: withGst(stay.rate),
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: withGst(stay.rate),
        priceCurrency: 'INR',
        unitCode: 'DAY',
        unitText: 'night',
        valueAddedTaxIncluded: true,
      },
      seller: { '@id': RESORT_ID },
    },
  };
}
