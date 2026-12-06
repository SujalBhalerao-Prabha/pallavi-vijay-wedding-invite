/** Small shared helpers. No dependencies on React. */

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Strip control characters and cap length. Applied to every guest input. */
export function clean(value: string, max = 300): string {
  // eslint-disable-next-line no-control-regex
  return String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

/** Digits only — what wa.me and the Cloud API both expect. */
export function digitsOnly(value: string): string {
  return String(value ?? "").replace(/\D/g, "");
}

export function slug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function titleCase(value: string): string {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Split a string into user-perceived characters. Devanagari conjuncts must
 * never be split apart, so we segment by grapheme where the browser supports
 * it and keep the word whole otherwise.
 */
interface GraphemeSegment {
  segment: string;
}
interface SegmenterLike {
  segment(input: string): Iterable<GraphemeSegment>;
}
type SegmenterCtor = new (
  locale: string,
  options: { granularity: "grapheme" }
) => SegmenterLike;

export function graphemes(word: string, locale: string): string[] {
  const Ctor = (Intl as unknown as { Segmenter?: SegmenterCtor }).Segmenter;
  if (Ctor) {
    const segments = new Ctor(locale, { granularity: "grapheme" }).segment(word);
    return Array.from(segments, (s: GraphemeSegment) => s.segment);
  }
  // Without Intl.Segmenter, never risk breaking a conjunct apart.
  return /[\u0900-\u097F]/.test(word) ? [word] : Array.from(word);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the textarea trick */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function openWhatsApp(numberDigits: string, message: string): void {
  const base = numberDigits ? `https://wa.me/${numberDigits}` : "https://wa.me/";
  window.open(`${base}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota or private mode — the page still works */
  }
}
