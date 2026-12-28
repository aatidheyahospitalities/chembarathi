import type { ReactNode } from 'react';

import SectionHeading from '../SectionHeading';

/** A heading and whatever sits under it, on the site's usual spacing. */
export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: Readonly<{
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}>) {
  return (
    <section
      id={id}
      className="section-wrapper flex flex-col gap-(--spacing-padding-16x) xs:!gap-(--spacing-padding-8x)"
    >
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {children}
    </section>
  );
}
