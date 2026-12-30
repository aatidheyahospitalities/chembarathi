import { BOOKING_ENGINE_URL } from './rooms';

/**
 * Published facts about the resort, used by the stay pages and by the
 * structured data. Change a number here and every page follows.
 *
 * Only put a fact here once the resort has published or confirmed it.
 */

export const RESORT = {
  name: 'Chembarathi Wayanad Boutique Resort',
  phoneDisplay: '+91 88918 88818',
  phoneHref: 'tel:+918891888818',
  phoneE164: '+918891888818',
  street: 'Kadassery, Vaduvanchal',
  region: 'Kerala',
  postalCode: '673581',
  latitude: 11.5251,
  longitude: 76.2146,
  mapUrl: 'https://maps.google.com/?cid=13090688784867891443',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Chembarathi%20Wayanad%20Boutique%20Resort',
  checkIn: '2 PM',
  checkOut: '11 AM',
} as const;

/** GST on these room rates, as charged by the booking engine. */
export const GST_RATE = 0.18;

/** When the rates below were last read from the booking engine. */
export const RATES_CHECKED = '29 December 2026';
export const RATES_STAY_MONTH = 'February 2027';

export type StayKey =
  | 'villa'
  | 'suite'
  | 'poolMountain'
  | 'mountain'
  | 'forest'
  | 'lawn';

export type Stay = {
  key: StayKey;
  name: string;
  /** Per night for the room, with breakfast, before GST. */
  rate: number;
  maxGuests: number;
  image: string;
  imageAlt: string;
  path: string;
  /** One sentence for the structured data. */
  summary: string;
  /** What this room has that the others do not. */
  features: string[];
};

const COTTAGES = '/stay/forest-mountain-view-cottages';

export const STAYS: Record<StayKey, Stay> = {
  villa: {
    key: 'villa',
    name: 'Private Pool Villa',
    rate: 14000,
    maxGuests: 3,
    image: '/cottages/private-pool-villa.jpg',
    imageAlt:
      'Bedroom of the Private Pool Villa with sliding glass doors open to the deck',
    path: '/stay/private-pool-villa',
    summary:
      'A private pool villa for couples in Vaduvanchal, Wayanad, with a pool used only by the guests in the villa.',
    features: ['Private pool'],
  },
  suite: {
    key: 'suite',
    name: 'Honeymoon Suite with Jacuzzi',
    rate: 18000,
    maxGuests: 3,
    image: '/cottages/honeymoon-suite-jacuzzi.jpg',
    imageAlt:
      'Four-poster bed in the Honeymoon Suite, beside glass doors to the deck',
    path: '/stay/honeymoon-suite-jacuzzi',
    summary:
      'A honeymoon suite in Vaduvanchal, Wayanad, with its own jacuzzi and a four-poster bed.',
    features: ['Private jacuzzi', 'Four-poster bed'],
  },
  poolMountain: {
    key: 'poolMountain',
    name: 'Premium Cottage with Pool & Mountain View',
    rate: 9000,
    maxGuests: 3,
    image: '/cottages/premium-cottage-with-pool-and-mountain-view.jpg',
    imageAlt:
      'Raised balcony with wooden chairs, seen through the trees at Chembarathi',
    path: `${COTTAGES}#pool-and-mountain-view`,
    summary:
      'A forest cottage in Vaduvanchal, Wayanad, with the shared infinity pool and the mountain in view.',
    features: ['Mountain view', 'View of the infinity pool'],
  },
  mountain: {
    key: 'mountain',
    name: 'Premium Cottage with Mountain View',
    rate: 8500,
    maxGuests: 4,
    image: '/Rooms/Premium Cottage with Mountain View.png',
    imageAlt:
      'Premium Cottage bedroom looking out past the balcony to the mountain',
    path: `${COTTAGES}#mountain-view`,
    summary:
      'A cottage in Vaduvanchal, Wayanad, with a balcony facing the mountain.',
    features: ['Mountain view'],
  },
  forest: {
    key: 'forest',
    name: 'Deluxe Cottage with Forest View',
    rate: 8500,
    maxGuests: 3,
    image: '/Rooms/Deluxe Cottage with Forest View.jpg',
    imageAlt: 'Deluxe Cottage bedroom with a timber ceiling and warm lighting',
    path: `${COTTAGES}#forest-view`,
    summary:
      'A timber-lined cottage in Vaduvanchal, Wayanad, on the forest side of the resort.',
    features: ['Forest view'],
  },
  lawn: {
    key: 'lawn',
    name: 'Deluxe Cottage with Lawn View',
    rate: 8000,
    maxGuests: 3,
    image: '/pages/forest-steps.jpg',
    imageAlt: 'Stone steps beside the lawn at Chembarathi',
    path: `${COTTAGES}#lawn-view`,
    summary:
      'A cottage in Vaduvanchal, Wayanad, looking onto the garden and lawn.',
    features: ['Garden view'],
  },
};

export const STAY_LIST = Object.values(STAYS);

export const LOWEST_RATE = Math.min(...STAY_LIST.map(stay => stay.rate));
export const HIGHEST_RATE = Math.max(...STAY_LIST.map(stay => stay.rate));

export function withGst(amount: number): number {
  return Math.round(amount * (1 + GST_RATE));
}

export function rupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** In every room, from the resort's own room descriptions. */
export const ROOM_AMENITIES = [
  'Air conditioning',
  'Flat-screen TV',
  'Private balcony with seating',
  'Private bathroom with shower',
  'Free toiletries',
  'Electric kettle',
  'Safe',
  'Desk and sitting area',
];

export { BOOKING_ENGINE_URL };
