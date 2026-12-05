import { useI18n } from "@/i18n/I18nProvider";
import type { PersonPhoto } from "@/data/config";

interface Props extends PersonPhoto {
  className?: string;
  caption?: string;
  /** Reveal geometry: mask, wipe, zoom, left, right, or plain. */
  anim?: "mask" | "wipe" | "zoom" | "left" | "right" | "";
  delay?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Hero backdrops stay plain when empty instead of showing the ornament. */
  quiet?: boolean;
  priority?: boolean;
  style?: React.CSSProperties;
}

const Ornament = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 6c6 8 14 10 14 20 0 9-6 14-14 20-8-6-14-11-14-20 0-10 8-12 14-20z" />
    <circle cx="32" cy="26" r="5" />
    <path d="M12 54h40M20 58h24" />
  </svg>
);

/**
 * One photograph slot. When `src` is empty it renders as an intentional
 * gilded panel rather than a broken image, so the layout still reads while
 * the family is still collecting photographs.
 */
export function PhotoFrame({
  src,
  pos,
  alt,
  caption,
  className = "",
  anim = "",
  delay,
  quiet = false,
  priority = false,
  style
}: Props) {
  const { t } = useI18n();

  const frameStyle: React.CSSProperties = { ...style };
  if (pos) (frameStyle as Record<string, string>)["--pos"] = pos;

  return (
    <div
      className={`frame ${className}`.trim()}
      style={frameStyle}
      data-anim={anim || undefined}
      data-delay={delay}
    >
      {src ? (
        <>
          <img
            src={src}
            alt={alt ?? ""}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
          />
          {caption ? <div className="cap">{caption}</div> : null}
        </>
      ) : quiet ? null : (
        <div className="empty">
          <Ornament />
          <span>{t("photo.empty")}</span>
        </div>
      )}
    </div>
  );
}
