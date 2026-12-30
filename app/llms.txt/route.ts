import { SITE_NAME, SITE_URL } from '@/app/lib/metadata';
import {
  BOOKING_ENGINE_URL,
  HIGHEST_RATE,
  LOWEST_RATE,
  RATES_CHECKED,
  RESORT,
  STAY_LIST,
  rupees,
  withGst,
} from '@/app/lib/resort';
import { POLICY_PAGE, SITE_SECTIONS } from '@/app/lib/sitePages';

/**
 * A plain-text summary of the site for chat assistants and other tools that
 * ask for one. It is written from the same facts as the pages, so a changed
 * rate or a new page shows up here without editing this file.
 */
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${RESORT.name} is a boutique resort in Vaduvanchal, Wayanad, Kerala, India. It has a private pool villa, a honeymoon suite with a jacuzzi, four cottage types and a shared infinity pool facing a forested valley.`,
    '',
    '## Key facts',
    '',
    `- Address: ${RESORT.street}, Wayanad, ${RESORT.region} ${RESORT.postalCode}, India`,
    `- Phone and WhatsApp: ${RESORT.phoneDisplay}`,
    `- Book direct: ${BOOKING_ENGINE_URL}`,
    `- Check-in from ${RESORT.checkIn}, check-out by ${RESORT.checkOut}`,
    `- Rooms cost ${rupees(LOWEST_RATE)} to ${rupees(HIGHEST_RATE)} a night plus 18% GST, with breakfast (checked ${RATES_CHECKED}; the booking page has the rate for each date)`,
    '- Best suited to couples, honeymoons and anniversaries. Children are welcome. Pets are not allowed.',
    '- Nearest airport: Calicut (CCJ), about 104 km, 3 to 3.5 hours by road',
    '- Edakkal Caves are about 18 km away',
    '- Candlelight dinner and floating breakfast can be arranged on request',
    '- Free cancellation up to 14 days before check-in',
    '',
    '## Rooms and prices',
    '',
    ...STAY_LIST.map(
      stay =>
        `- [${stay.name}](${SITE_URL}${stay.path}): ${stay.summary} Up to ${stay.maxGuests} guests. ${rupees(stay.rate)} a night plus GST, ${rupees(withGst(stay.rate))} in total.`
    ),
    ...SITE_SECTIONS.slice(1).flatMap(section => [
      '',
      `## ${section.title}`,
      '',
      ...section.pages.map(
        page => `- [${page.label}](${SITE_URL}${page.href}): ${page.note}`
      ),
    ]),
    `- [${POLICY_PAGE.label}](${SITE_URL}${POLICY_PAGE.href}): ${POLICY_PAGE.note}`,
    `- [Room Rates](${SITE_URL}/rates): All six stays with GST and breakfast, and how to book.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
