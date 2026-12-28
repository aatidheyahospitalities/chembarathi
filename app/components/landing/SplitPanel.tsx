import Image from 'next/image';
import type { ReactNode } from 'react';

/**
 * Picture on one side, words on the other, like the experience panels.
 * `portrait` is for the upright photographs.
 */
export default function SplitPanel({
  id,
  tag,
  title,
  image,
  alt,
  reversed = false,
  portrait = false,
  children,
}: Readonly<{
  id?: string;
  tag: string;
  title: string;
  image: string;
  alt: string;
  reversed?: boolean;
  portrait?: boolean;
  children: ReactNode;
}>) {
  return (
    <article
      id={id}
      className={`scroll-mt-24 flex items-center gap-(--spacing-padding-16x) md:!flex-col md:!items-stretch md:!gap-(--spacing-padding-6x) ${
        reversed ? 'flex-row-reverse' : ''
      }`}
    >
      <div
        className={`relative shrink-0 rounded-4xl overflow-hidden md:!w-full xs:!rounded-[16px] ${
          portrait ? 'w-[40%] aspect-[4/5]' : 'w-[50%] aspect-[3/2]'
        }`}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-padding-4x)">
        <span className="text-md-regular uppercase text-(--typography-color-secondary-500)">
          {tag}
        </span>
        <h2 className="text-heading-3 text-(--typography-color-secondary-100) xs:!text-heading-4">
          {title}
        </h2>
        <div className="flex flex-col gap-(--spacing-padding-4x) text-xl-regular text-(--typography-color-secondary-800) xs:!text-body-lg">
          {children}
        </div>
      </div>
    </article>
  );
}

export function PanelGroup({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="section-wrapper flex flex-col gap-(--spacing-padding-20x) xs:!gap-(--spacing-padding-16x)">
      {children}
    </div>
  );
}
