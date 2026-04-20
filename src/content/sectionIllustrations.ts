/**
 * Local Freepik exports: add files under public/illustrations/ matching these paths.
 * See public/illustrations/README.md for licensing and naming.
 */
export type SectionIllustration = {
  /** Public URL; null shows MD3 placeholder until you add the file */
  src: string | null;
  alt: string;
  /** Optional visible attribution (Freepik often requires this for free assets) */
  creditLine?: string;
};

export const SECTION_ILLUSTRATIONS: SectionIllustration[] = [
  {
    src: '/illustrations/section-1-icebreaker.webp',
    alt: 'Illustration for sound association icebreaker',
    creditLine: 'Illustration: Freepik (add after export)',
  },
  {
    src: '/illustrations/section-2-fundamentals.webp',
    alt: 'Illustration for sound design fundamentals',
    creditLine: 'Illustration: Freepik (add after export)',
  },
  {
    src: '/illustrations/section-3-sonic-audit.webp',
    alt: 'Illustration for sonic audit activity',
    creditLine: 'Illustration: Freepik (add after export)',
  },
  {
    src: '/illustrations/section-4-creative.webp',
    alt: 'Illustration for creative sound challenge',
    creditLine: 'Illustration: Freepik (add after export)',
  },
  {
    src: '/illustrations/section-5-share.webp',
    alt: 'Illustration for group share-back',
    creditLine: 'Illustration: Freepik (add after export)',
  },
  {
    src: '/illustrations/section-6-resources.webp',
    alt: 'Illustration for resources and Q&A',
    creditLine: 'Illustration: Freepik (add after export)',
  },
];

export function getSectionIllustration(index: number): SectionIllustration {
  return (
    SECTION_ILLUSTRATIONS[index] ?? {
      src: null,
      alt: '',
    }
  );
}
