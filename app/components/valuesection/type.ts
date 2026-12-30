export type ValueSection = {
  title: string;
  description: string;
  ctaLabel: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  /** `h1` when this section opens a page that has no other `h1`. */
  headingLevel: 'h1' | 'h2';
  showCtaLabel: boolean;
  ctaUrl: string;
};

export interface ValueSectionWithGalleryType {
  title: string;
  eyebrow: string;
  description: string;
  multipleimgCollection: {
    items: {
      url: string;
    }[];
  };
}

export type ValueSectionVariant = 'TYPE1' | 'TYPE2' | 'TYPE3' | 'TYPE4';
