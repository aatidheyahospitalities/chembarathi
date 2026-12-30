import { galleryConfig } from './config';
import type { GalleryImage } from './type';

/**
 * The gallery photos, in the order they appear.
 *
 * This is a written list because the live host has no folder to read from: a
 * page that scans `public/` works on a laptop and is empty once deployed. To
 * add a photo, put the file in `public/gallery/masonry` and add a line here
 * with its size in pixels and a short description of what it shows.
 */
const PHOTOS = [
  {
    file: '1.jpg',
    width: 1024,
    height: 683,
    alt: 'Guest standing by a private pool with a green wall at Chembarathi',
  },
  {
    file: '2.jpg',
    width: 1024,
    height: 1536,
    alt: 'Outdoor brick washroom beside a boulder and stone path',
  },
  {
    file: '3.jpg',
    width: 1024,
    height: 683,
    alt: 'Timber cottage on stilts in the forest at Chembarathi Wayanad',
  },
  {
    file: '4.jpg',
    width: 1024,
    height: 1535,
    alt: 'Thatched roof and garden path at Chembarathi Wayanad',
  },
  {
    file: '5.jpg',
    width: 1024,
    height: 683,
    alt: 'Four-poster bed in the Honeymoon Suite at Chembarathi Wayanad',
  },
  {
    file: '6.jpg',
    width: 1024,
    height: 683,
    alt: 'Cottage in the misty forest at Chembarathi Wayanad',
  },
  {
    file: '7.jpg',
    width: 1024,
    height: 767,
    alt: 'Private pool villa from above at night, surrounded by forest',
  },
  {
    file: '8.jpg',
    width: 1024,
    height: 682,
    alt: 'Infinity pool and timber deck in the Wayanad forest, from above',
  },
  {
    file: '9.jpg',
    width: 1024,
    height: 683,
    alt: 'Chembarathi sign and stone path at dusk in Vaduvanchal, Wayanad',
  },
  {
    file: '10.jpg',
    width: 1024,
    height: 683,
    alt: 'Infinity pool at dusk with the mountain beyond, Chembarathi Wayanad',
  },
  {
    file: 'HoneymoonSuite.JPG',
    width: 2560,
    height: 1708,
    alt: 'Honeymoon Suite with Jacuzzi at Chembarathi Wayanad',
  },
  {
    file: 'PremiumCottage.JPG',
    width: 2560,
    height: 1708,
    alt: 'Premium Cottage bedroom with a mountain view balcony, Chembarathi Wayanad',
  },
  {
    file: 'PrivatePoolVilla.JPG',
    width: 2560,
    height: 1707,
    alt: 'Private Pool Villa bedroom at Chembarathi Wayanad',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = PHOTOS.map(
  ({ file, width, height, alt }) => ({
    id: file,
    src: `${galleryConfig.publicPath}/${encodeURIComponent(file)}`,
    alt,
    width,
    height,
    aspectRatio: width / height,
  })
);
