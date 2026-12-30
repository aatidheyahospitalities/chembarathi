/**
 * Search titles and descriptions for the original pages.
 *
 * These are used instead of the `metadata` entries in Contentful, so that the
 * titles, descriptions and structured data are changed together in one place.
 * Blog posts still take theirs from Contentful.
 */
export const PAGE_SEO = {
  home: {
    path: '',
    title: 'Honeymoon and Boutique Resort in Wayanad | Chembarathi',
    description:
      'Chembarathi Wayanad is a boutique resort and honeymoon stay in Vaduvanchal, with a private pool villa, jacuzzi suite, forest cottages and infinity pool.',
  },
  about: {
    path: '/about',
    title: 'About Chembarathi Wayanad Boutique Resort, Kerala',
    description:
      'The story of Chembarathi, a boutique resort built into the forest at Vaduvanchal, Wayanad, with timber cottages, a pool villa and valley views.',
    image: '/og/forest-mountain-view-cottages.jpg',
    imageAlt: 'Timber cottage on stilts in the forest at Chembarathi',
  },
  experience: {
    path: '/experience',
    title: 'Things to Do at Chembarathi Wayanad | Forest and Pool',
    description:
      'Forest walks, yoga, dinners under open skies and an infinity pool over the valley. See what a stay at Chembarathi in Wayanad is like.',
  },
  gallery: {
    path: '/gallery',
    title: 'Chembarathi Wayanad Photos: Rooms, Pool and Forest',
    description:
      'Photos of Chembarathi in Wayanad: the private pool villa, honeymoon suite, forest cottages, infinity pool and the hills around Vaduvanchal.',
    image: '/og/gallery.jpg',
    imageAlt:
      'Infinity pool and timber deck at Chembarathi seen from above, in the forest',
  },
  contact: {
    path: '/contact',
    title: 'Chembarathi Wayanad Contact Number and Booking',
    description:
      'Chembarathi Wayanad contact number: +91 88918 88818. Call or WhatsApp for room rates and booking. We are at Kadassery, Vaduvanchal, Wayanad 673581.',
    image: '/og/location.jpg',
    imageAlt: 'Chembarathi sign and stone path at dusk',
  },
  blog: {
    path: '/blog',
    title: 'Wayanad Travel Journal | Chembarathi Wayanad',
    description:
      'Stories and travel notes from Chembarathi: honeymoons in Wayanad, the forest through the seasons, and places to see around Vaduvanchal.',
  },
  policy: {
    path: '/policy',
    title: 'Policies, Cancellation and Terms | Chembarathi Wayanad',
    description:
      'Chembarathi Wayanad policies in full: check-in and check-out, cancellation and refunds, children, meals, visitors, privacy and terms of stay.',
  },
} as const;
