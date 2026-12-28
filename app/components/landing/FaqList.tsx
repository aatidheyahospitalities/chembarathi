import type { FaqItemType } from '@/app/lib/type';

/**
 * Same look as `FaqSection`, but built on `<details>` so every answer is in
 * the page itself and not added on click.
 */
export default function FaqList({
  title,
  faq,
  name,
}: Readonly<{ title: string; faq: FaqItemType; name: string }>) {
  return (
    <section
      id="faqs"
      className="section-wrapper flex flex-col gap-(--spacing-padding-8x)"
    >
      <div className="flex flex-col gap-(--spacing-padding-3x) w-[50%] xs:!w-full">
        <span className="text-md-regular uppercase text-(--typography-color-secondary-500)">
          Frequently asked questions
        </span>
        <h2 className="text-heading-2 text-(--typography-color-secondary-100) xs:!text-heading-4">
          {title}
        </h2>
      </div>

      <div className="w-full max-w-[974px]">
        {faq.faqItemCollection.items.map(item => (
          <details
            key={item.question}
            name={name}
            className="group border-t! border-[#2B2B2B]!"
          >
            <summary className="flex! list-none items-center justify-between gap-4 cursor-pointer py-5! text-xl-regular xs:!text-lg-regular text-(--typography-color-secondary-600) [&::-webkit-details-marker]:hidden">
              <h3>{item.question}</h3>
              <span
                aria-hidden
                className="material-symbols-outlined group-open:hidden!"
              >
                add
              </span>
              <span
                aria-hidden
                className="material-symbols-outlined hidden! group-open:block!"
              >
                remove
              </span>
            </summary>
            <p className="pb-5! max-w-[80ch] text-lg-regular text-(--typography-color-secondary-800)">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
