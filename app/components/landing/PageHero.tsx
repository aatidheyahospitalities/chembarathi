import Image from 'next/image';

import ActionLinks from './ActionLinks';

/** Full-bleed hero, matching the homepage and experience page. */
export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  topic,
  rateFor,
}: Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Completes "I would like to know more about …" in the WhatsApp message. */
  topic?: string;
  /** Completes "please send me the rate for …" on pages about a stay. */
  rateFor?: string;
}>) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center text-center gap-(--spacing-padding-6x) px-4! max-w-4xl">
        <span className="text-md-regular uppercase text-(--typography-color-secondary-300)">
          {eyebrow}
        </span>
        <h1 className="text-heading-1 text-(--typography-color-secondary-100) xs:!text-heading-3">
          {title}
        </h1>
        <p className="text-body-lg font-secondary! text-white/90 max-w-2xl">
          {description}
        </p>
        <ActionLinks topic={topic} rateFor={rateFor} centered />
      </div>
    </section>
  );
}
