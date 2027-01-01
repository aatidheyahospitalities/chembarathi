import Image from 'next/image';
import Link from 'next/link';

import SectionHeading from '../SectionHeading';
import { STAYS, type StayKey } from '@/app/lib/resort';

/** Links to other stays, each with its photograph and what sets it apart. */
export default function StayCards({
  title,
  stays,
}: Readonly<{ title: string; stays: StayKey[] }>) {
  return (
    <section className="section-wrapper flex flex-col gap-(--spacing-padding-10x)">
      <SectionHeading eyebrow="Suites & Cottages" title={title} />

      <ul
        className={`grid gap-(--spacing-padding-6x) md:!grid-cols-2 sm:!grid-cols-1 ${
          stays.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {stays.map(key => {
          const stay = STAYS[key];

          return (
            <li key={key}>
              <Link
                href={stay.path}
                className="group flex flex-col gap-(--spacing-padding-4x)"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden rounded-4xl xs:!rounded-[16px]">
                  <Image
                    src={stay.image}
                    alt={stay.imageAlt}
                    fill
                    sizes={`(max-width: 640px) 100vw, (max-width: 768px) 50vw, ${stays.length === 2 ? '50vw' : '33vw'}`}
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <h3 className="text-xl-regular text-(--typography-color-secondary-100)">
                  {stay.name}
                </h3>
                <p className="text-lg-regular text-(--typography-color-primary-100)">
                  {stay.features[0]}. Up to {stay.maxGuests} guests, with
                  breakfast.
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
