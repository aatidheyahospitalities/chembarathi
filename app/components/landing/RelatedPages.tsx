import Link from 'next/link';

/** Plain links to the next useful pages. */
export default function RelatedPages({
  links,
}: Readonly<{ links: { label: string; href: string; note: string }[] }>) {
  return (
    <nav aria-label="Related pages" className="section-wrapper pt-0!">
      <ul className="grid grid-cols-3 gap-(--spacing-padding-6x) md:!grid-cols-1 md:!gap-0">
        {links.map(link => (
          <li
            key={link.href}
            className="border-t! border-(--border-color-muted)!"
          >
            <Link
              href={link.href}
              className="flex flex-col gap-(--spacing-padding-2x) py-(--spacing-padding-6x)! transition-opacity hover:opacity-70"
            >
              <span className="text-xl-regular text-(--typography-color-secondary-100)">
                {link.label}
              </span>
              <span className="text-lg-regular text-(--typography-color-primary-100)">
                {link.note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
