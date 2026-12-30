import { CommonSectionType } from '@/app/lib/type';
import { valueSectionComponentMap } from './variants/variants';
import { ValueSection, ValueSectionVariant } from './type';

/** The section's title says what the picture is for, unless it is a paragraph. */
function sectionImageAlt(title?: string) {
  return title && title.length <= 80
    ? `Chembarathi Wayanad: ${title}`
    : 'Chembarathi Wayanad Boutique Resort';
}

export default function commonSection({
  commonSectionData,
  headingLevel = 'h2',
}: {
  commonSectionData: CommonSectionType;
  headingLevel?: 'h1' | 'h2';
}) {
  const typeOfSection: ValueSectionVariant =
    (commonSectionData.contentTypeStyle || 'TYPE1') as ValueSectionVariant;

  const content = {
    eyebrow: commonSectionData?.eyebrow || '',
    title: commonSectionData?.title || '',
    description: commonSectionData?.description || '',
    ctaLabel: commonSectionData?.ctaLabel || '',
    ctaUrl: commonSectionData?.ctaUrl || '',
    image: commonSectionData?.image?.url || '',
    imageAlt: sectionImageAlt(commonSectionData?.title),
    headingLevel,
    showCtaLabel: commonSectionData?.showCtaLabel || false,
  } as ValueSection;

  const ContentComponent = valueSectionComponentMap[typeOfSection];

  return <ContentComponent field={content} />;
}
