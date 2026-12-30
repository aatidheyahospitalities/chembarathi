import { buildWhatsAppUrl } from '@/app/Services/openWhatsApp';
import { BOOKING_ENGINE_URL, RESORT } from '@/app/lib/resort';

/**
 * Check dates, WhatsApp and call. Real links rather than buttons, so they work
 * without scripts and can be followed and tracked.
 */
export default function ActionLinks({
  topic,
  centered = false,
}: Readonly<{ topic: string; centered?: boolean }>) {
  const secondary =
    'text-lg-regular text-(--typography-color-secondary-100)! underline! underline-offset-8 decoration-(--typography-color-primary-400)! transition-opacity hover:opacity-70';

  return (
    <div
      className={`flex flex-wrap items-center gap-x-(--spacing-padding-8x) gap-y-(--spacing-padding-5x) ${
        centered ? 'justify-center' : ''
      }`}
    >
      <a
        href={BOOKING_ENGINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="px-(--spacing-padding-10x)! py-(--spacing-padding-3x)! rounded-full bg-(--typography-color-secondary-100) text-lg-regular text-secondary-1000!"
      >
        Check Dates
      </a>
      <a
        href={buildWhatsAppUrl(
          `Hi, I would like to know more about ${topic}. My dates are:`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={secondary}
      >
        WhatsApp us
      </a>
      <a href={RESORT.phoneHref} className={secondary}>
        {RESORT.phoneDisplay}
      </a>
    </div>
  );
}
