/** Shared motion & text helpers. Zero external dependencies. */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.dataset.reducedMotion === 'true') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface GraphemeSegment {
  segment: string;
}

interface SegmenterLike {
  segment(input: string): Iterable<GraphemeSegment>;
}

type SegmenterCtor = new (
  locale: string,
  options: { granularity: 'grapheme' },
) => SegmenterLike;

export function graphemes(word: string, locale = 'en'): string[] {
  const Ctor = (Intl as unknown as { Segmenter?: SegmenterCtor }).Segmenter;
  if (Ctor) {
    const segments = new Ctor(locale, { granularity: 'grapheme' }).segment(word);
    return Array.from(segments, (s: GraphemeSegment) => s.segment);
  }
  return Array.from(word);
}
