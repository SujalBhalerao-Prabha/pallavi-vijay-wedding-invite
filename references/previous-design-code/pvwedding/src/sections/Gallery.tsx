import { useEffect, useMemo, useRef, useState } from "react";
import { GALLERY } from "@/data/config";
import { EVENT_SCENES } from "@/data/events";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

interface EnrichedGalleryItem {
  src: string;
  pos?: string;
  alt?: string;
  caption?: string;
  layout: "a" | "b" | "wide" | "c" | "d" | "tall";
  category: "ceremonies" | "couple" | "family";
}

/**
 * Scene 23 — Premium editorial gallery with category filtering, lazy loading,
 * Cloudinary optimization, and full-screen lightbox viewer with swipe support.
 */
export function Gallery() {
  const { t, pick } = useI18n();
  const [category, setCategory] = useState<"all" | "ceremonies" | "couple" | "family">("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items = useMemo<EnrichedGalleryItem[]>(() => {
    const customFilled = GALLERY.filter((g) => Boolean(g.src)).map((g, i) => ({
      ...g,
      src: optimizeCloudinaryUrl(g.src, 1400),
      category: (i % 2 === 0 ? "couple" : "family") as "couple" | "family"
    }));

    const ceremonyItems: EnrichedGalleryItem[] = EVENT_SCENES.map((ev, idx) => ({
      src: ev.image,
      pos: ev.pos,
      alt: `${ev.titleEn} — Pallavi & Vijay`,
      caption: `${pick(ev.titleEn, ev.titleMr)} · ${pick(ev.dressCodeEn, ev.dressCodeMr)}`,
      layout: (["a", "b", "wide", "c", "d"][idx % 5] ?? "a") as EnrichedGalleryItem["layout"],
      category: "ceremonies"
    }));

    const placeholders: EnrichedGalleryItem[] = GALLERY.filter((g) => !g.src).map((g, i) => ({
      ...g,
      category: (i % 2 === 0 ? "couple" : "family") as "couple" | "family"
    }));

    return [...customFilled, ...ceremonyItems, ...placeholders];
  }, [pick]);

  const filtered = useMemo(
    () => (category === "all" ? items : items.filter((item) => item.category === category)),
    [items, category]
  );

  const viewables = useMemo(() => filtered.filter((i) => Boolean(i.src)), [filtered]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % Math.max(viewables.length, 1)));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((idx) =>
          idx === null ? null : (idx - 1 + Math.max(viewables.length, 1)) % Math.max(viewables.length, 1)
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, viewables.length]);

  const currentLightbox = lightboxIdx !== null ? viewables[lightboxIdx] : null;

  return (
    <section className="scene" id="gallery">
      <div className="wrap">
        <div className="center" style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>
          <p className="kicker" data-anim>
            {t("gallery.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("gallery.title")}
          </h2>
        </div>

        <div className="gal-filters" data-anim data-delay="2">
          {(["all", "ceremonies", "couple", "family"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className="chip"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {t(`gallery.${cat}`)}
            </button>
          ))}
        </div>

        <div className="gal">
          {filtered.map((item, i) => {
            const viewableIndex = item.src ? viewables.indexOf(item) : -1;
            return (
              <div
                key={`${item.layout}-${i}-${item.category}`}
                className={`g-${item.layout}${item.layout === "wide" ? " g-wide" : ""}`}
                onClick={() => {
                  if (viewableIndex >= 0) setLightboxIdx(viewableIndex);
                }}
                style={{ cursor: item.src ? "zoom-in" : "default" }}
              >
                <PhotoFrame
                  src={item.src}
                  pos={item.pos}
                  alt={item.alt}
                  caption={item.caption}
                  className="w-full h-full"
                  anim={i % 2 ? "mask" : "zoom"}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {currentLightbox ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(dx) > 45) {
              setLightboxIdx((idx) =>
                idx === null
                  ? null
                  : dx < 0
                  ? (idx + 1) % viewables.length
                  : (idx - 1 + viewables.length) % viewables.length
              );
            }
            touchStartX.current = null;
          }}
        >
          <div className="lightbox-img-wrap" onClick={(e) => e.stopPropagation()}>
            <img src={currentLightbox.src} alt={currentLightbox.alt ?? ""} />
          </div>
          {currentLightbox.caption ? (
            <p className="sub" style={{ marginTop: 14, fontSize: "1.05rem" }}>
              {currentLightbox.caption}
            </p>
          ) : null}
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ghost-btn"
              onClick={() =>
                setLightboxIdx((idx) =>
                  idx === null ? 0 : (idx - 1 + viewables.length) % viewables.length
                )
              }
            >
              Prev
            </button>
            <span className="kicker">
              {(lightboxIdx ?? 0) + 1} / {viewables.length}
            </span>
            <button
              type="button"
              className="ghost-btn"
              onClick={() =>
                setLightboxIdx((idx) => (idx === null ? 0 : (idx + 1) % viewables.length))
              }
            >
              Next
            </button>
            <button type="button" className="ghost-btn" onClick={() => setLightboxIdx(null)}>
              {t("nav.close")}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
