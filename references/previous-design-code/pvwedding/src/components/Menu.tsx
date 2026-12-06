import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigateView?: (view: "site" | "checkin" | "admin") => void;
}

const LINKS = [
  { href: "#hero", key: "nav.home" },
  { href: "#story", key: "nav.story" },
  { href: "#date", key: "nav.date" },
  { href: "#events", key: "nav.events" },
  { href: "#gallery", key: "nav.gallery" },
  { href: "#invite", key: "nav.invite" },
  { href: "#rsvp", key: "nav.rsvp" }
];

export function Menu({ open, onClose, onNavigateView }: Props) {
  const { t } = useI18n();
  const firstLink = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <nav className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
      {LINKS.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          onClick={() => {
            onNavigateView?.("site");
            onClose();
          }}
          ref={i === 0 ? firstLink : undefined}
          tabIndex={open ? 0 : -1}
        >
          {t(l.key)}
        </a>
      ))}

      {onNavigateView ? (
        <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
          <button
            type="button"
            className="ghost-btn"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              onNavigateView("checkin");
              onClose();
            }}
          >
            {t("nav.checkin")}
          </button>
          <button
            type="button"
            className="ghost-btn"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              onNavigateView("admin");
              onClose();
            }}
          >
            {t("nav.admin")}
          </button>
        </div>
      ) : null}

      <button type="button" className="close" onClick={onClose} tabIndex={open ? 0 : -1}>
        {t("nav.close")}
      </button>
    </nav>
  );
}
