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
  },
  suite: {
    key: 'suite',
    name: 'Honeymoon Suite with Jacuzzi',
    rate: 18000,
    maxGuests: 3,
    image: '/cottages/honeymoon-suite-jacuzzi.jpg',
    imageAlt:
      'Four-poster bed in the Honeymoon Suite, with trees outside the glass doors',
    path: '/stay/honeymoon-suite-jacuzzi',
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
  },
  forest: {
    key: 'forest',
    name: 'Deluxe Cottage with Forest View',
    rate: 8500,
    maxGuests: 3,
    image: '/Rooms/Deluxe Cottage with Forest View.jpg',
    imageAlt: 'Deluxe Cottage bedroom with a timber ceiling and warm lighting',
    path: `${COTTAGES}#forest-view`,
  },
  lawn: {
    key: 'lawn',
    name: 'Deluxe Cottage with Lawn View',
    rate: 8000,
    maxGuests: 3,
    image: '/cottages/deluxe-cottage-lawn-view.jpg',
    imageAlt: 'Cottage bedroom with a private balcony and two chairs',
    path: `${COTTAGES}#lawn-view`,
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
