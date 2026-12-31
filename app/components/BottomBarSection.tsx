'use client';

import { useSyncExternalStore, type MouseEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTransitionRouter } from './PageTransition';
import {
  navigateToPolicyLink,
  navigateWithScrollReset,
  getPolicyFooterHref,
} from '../policy/utils';
import { BOOKING_ENGINE_URL, RESORT } from '../lib/resort';
import { SITE_MAP_PATH, SITE_SECTIONS } from '../lib/sitePages';

type FooterLink = { label: string; href: string };

const BOOK_ONLINE: FooterLink = {
  label: 'Book Online',
  href: BOOKING_ENGINE_URL,
};

const VISIT_LINKS: FooterLink[] = [
  { label: RESORT.phoneDisplay, href: RESORT.phoneHref },
  { label: 'Get Directions', href: RESORT.directionsUrl },
  BOOK_ONLINE,
  { label: 'Site Map', href: SITE_MAP_PATH },
];

const POLICY_LABELS = [
  'Privacy Policy',
  'Terms & Conditions',
  'Cancellation Policy',
];

/**
 * The year for the copyright line. Pages are saved for weeks, so the saved page
 * and the visitor's clock can disagree. Both start from the same number, and
 * the browser corrects it after the page has loaded.
 */
const noUpdates = () => () => {};
function useCopyrightYear() {
  return useSyncExternalStore(
    noUpdates,
    () => Math.max(2027, new Date().getFullYear()),
    () => 2027
  );
}

/** A click that should open a new tab is left to the browser. */
const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

export default function BottomBarSection() {
  const router = useTransitionRouter();
  const year = useCopyrightYear();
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
          className="px-(--spacing-padding-10x)! text-lg-regular! text-secondary-1000! py-(--spacing-padding-3x)! rounded-full! bg-(--typography-color-secondary-100)! shrink-0 whitespace-nowrap hover:cursor-pointer"
        >
          Book Your Stay Today
        </button>
      </div>

      {/* Links */}
      <div className="flex flex-col section-wrapper gap-(--spacing-padding-10x)! xs:!gap-(--spacing-padding-8x)!">
        <nav
          aria-label="Footer"
          className="grid grid-cols-4 gap-[52px] md:!grid-cols-2 sm:!grid-cols-1"
        >
          {SITE_SECTIONS.map(section => (
            <Column key={section.title} title={section.title}>
              {section.pages.map(({ label, href }) => (
                <FooterItem key={label} label={label} href={href} />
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

        <div className="flex items-center justify-between gap-8 xs:!items-start xs:!flex-col-reverse xs:!gap-[24px]">
          <span
            className="text-xl-regular lg:!text-md-regular leading-normal!"
            style={{ color: 'var(--typography-color-primary-400)' }}
          >
            © {year} Chembarathi Wayanad. All Rights Reserved.
          </span>

          <div className="flex shrink-0 gap-12 lg:!gap-6 sm:!gap-[12px] sm:!flex-col">
            {POLICY_LABELS.map(label => {
              const href = getPolicyFooterHref(label);

              return (
                <Link
                  prefetch={false}
                  key={label}
                  href={href}
                  onClick={event => {
                    if (!isPlainClick(event)) return;
                    event.preventDefault();
                    void navigateToPolicyLink(href, router, pathname);
                  }}
                  className="text-xl-regular lg:!text-md-regular text-left whitespace-nowrap cursor-pointer hover:opacity-70 transition"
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
        prefetch={false}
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
