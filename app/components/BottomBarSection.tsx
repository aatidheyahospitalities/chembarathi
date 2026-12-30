'use client';

import type { MouseEvent, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTransitionRouter } from './PageTransition';
import {
  navigateToPolicyLink,
  navigateWithScrollReset,
  getPolicyFooterHref,
} from '../policy/utils';
import { BOOKING_ENGINE_URL, RESORT, STAYS } from '../lib/resort';

type FooterLink = { label: string; href: string };

const { villa, suite, poolMountain, mountain, forest, lawn } = STAYS;

/**
 * Every page of the site is linked from here, except single journal posts, so
 * a new page should get a line in one of these columns.
 */
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Suites & Cottages',
    links: [
      ...[villa, suite, poolMountain, mountain, forest, lawn].map(stay => ({
        label: stay.name,
        href: stay.path,
      })),
      { label: 'Room Rates', href: '/rates' },
    ],
  },
  {
    title: 'Plan Your Stay',
    links: [
      { label: 'Honeymoon Package', href: '/honeymoon' },
      { label: 'Infinity Pool', href: '/infinity-pool' },
      { label: 'Couples and House Rules', href: '/couples-policy-faq' },
      { label: 'Guest Reviews', href: '/reviews' },
      { label: 'How to Reach Us', href: '/location' },
      {
        label: 'Near Edakkal Caves',
        href: '/near/edakkal-ambalavayal-vaduvanchal',
      },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Experience', href: '/experience' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book Online', href: BOOKING_ENGINE_URL },
    ],
  },
];

const VISIT_LINKS: FooterLink[] = [
  { label: RESORT.phoneDisplay, href: RESORT.phoneHref },
  { label: 'Get Directions', href: RESORT.directionsUrl },
];

const POLICY_LABELS = [
  'Privacy Policy',
  'Terms & Conditions',
  'Cancellation Policy',
];

/** A click that should open a new tab is left to the browser. */
const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

export default function BottomBarSection() {
  const router = useTransitionRouter();
  const pathname = usePathname();

  return (
    <footer dir="ltr" className="flex flex-col">
      {/* CTA */}
      <div
        className="flex items-center xs:!items-start justify-between w-full border-b section-wrapper gap-16 xs:!gap-[27px] xs:!flex-col"
        style={{ borderColor: 'var(--surface-primary-500)' }}
      >
        <h2
          className="text-heading-2 xs:!text-heading-4"
          style={{ color: 'var(--typography-color-secondary-100)' }}
        >
          Reconnect With Nature
        </h2>

        <button
          onClick={() =>
            window.open(
              'https://bookingengine.stayflexi.com/?hotel_id=28009',
              '_blank'
            )
          }
          className="px-(--spacing-padding-10x)! text-lg-regular! text-secondary-1000! py-(--spacing-padding-3x)! rounded-full! bg-(--typography-color-secondary-100)! hover:cursor-pointer"
        >
          Book Your Stay Today
        </button>
      </div>

      {/* Links */}
      <div className="flex flex-col section-wrapper gap-(--spacing-padding-10x)! xs:!gap-(--spacing-padding-8x)!">
        <nav
          aria-label="Footer"
          className="grid grid-cols-4 gap-[52px] md:!grid-cols-2 xs:!grid-cols-1"
        >
          {COLUMNS.map(column => (
            <Column key={column.title} title={column.title}>
              {column.links.map(link => (
                <FooterItem key={link.label} {...link} />
              ))}
            </Column>
          ))}

          <Column title="Visit Us">
            <li
              className="text-lg-regular"
              style={{ color: 'var(--typography-color-secondary-700)' }}
            >
              {RESORT.name}, {RESORT.street}, Wayanad, {RESORT.region}{' '}
              {RESORT.postalCode}
            </li>
            {VISIT_LINKS.map(link => (
              <FooterItem key={link.label} {...link} />
            ))}
          </Column>
        </nav>

        <span
          aria-hidden
          className="font-primary text-center"
          style={{
            fontSize: 'clamp(2rem, 15vw, 12.5rem)',
            color: 'var(--typography-color-primary-600)',
          }}
        >
          Chembarathi
        </span>

        <div className="flex justify-between xs:!flex-col-reverse xs:!gap-[24px]">
          <span
            className="text-xl-regular xs:!text-md-regular"
            style={{ color: 'var(--typography-color-primary-400)' }}
          >
            © {new Date().getFullYear()} Chembarathi Wayanad. All Rights
            Reserved.
          </span>

          <div className="flex gap-12 xs:!gap-[12px] xs:!flex-col">
            {POLICY_LABELS.map(label => {
              const href = getPolicyFooterHref(label);

              return (
                <Link
                  key={label}
                  href={href}
                  onClick={event => {
                    if (!isPlainClick(event)) return;
                    event.preventDefault();
                    void navigateToPolicyLink(href, router, pathname);
                  }}
                  className="text-xl-regular xs:!text-md-regular text-left cursor-pointer hover:opacity-70 transition"
                  style={{ color: 'var(--typography-color-primary-400)' }}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

function Column({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <div className="flex flex-col gap-(--spacing-padding-3x)">
      <h3
        className="text-lg-regular uppercase"
        style={{ color: 'var(--typography-color-primary-400)' }}
      >
        {title}
      </h3>

      <ul className="flex flex-col gap-(--spacing-padding-2x)">{children}</ul>
    </div>
  );
}

function FooterItem({ label, href }: Readonly<FooterLink>) {
  const router = useTransitionRouter();
  const pathname = usePathname();
  const className =
    'text-lg-regular text-left cursor-pointer hover:opacity-70 transition';
  const style = { color: 'var(--typography-color-secondary-700)' };

  if (!href.startsWith('/')) {
    const newTab = href.startsWith('http');

    return (
      <li>
        <a
          href={href}
          {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
          className={className}
          style={style}
        >
          {label}
        </a>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={href}
        onClick={event => {
          if (!isPlainClick(event)) return;
          event.preventDefault();

          /* Already on the page: only the section changes, and the page's own
             `ScrollToHash` listens for that. */
          const [path, hash] = href.split('#');
          if (hash && path === pathname) {
            window.history.pushState(null, '', href);
            window.dispatchEvent(new Event('hashchange'));
            return;
          }

          void navigateWithScrollReset(href, router, pathname);
        }}
        className={className}
        style={style}
      >
        {label}
      </Link>
    </li>
  );
}
