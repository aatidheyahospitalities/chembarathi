import type { FaqItemType } from '@/app/lib/type';

/** Question and answer pairs, in the shape the FAQ sections expect. */
export function toFaq(pairs: [string, string][]): FaqItemType {
  return {
    faqItemCollection: {
      items: pairs.map(([question, answer]) => ({ question, answer })),
    },
  };
}
