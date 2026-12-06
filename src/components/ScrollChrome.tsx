import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';

interface ScrollChromeProps {
  progressRef: React.RefObject<HTMLDivElement | null>;
  topbarRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onReplayEnvelope: () => void;
}

const NAV_ITEMS = [
  { href: '#invitation-cover', key: 'nav.cover' },
  { href: '#introduction', key: 'nav.intro' },
  { href: '#welcome-letter', key: 'nav.letter' },
  { href: '#scratch-card', key: 'nav.scratch' },
  { href: '#wedding-date', key: 'nav.date' },
  { href: '#event-timeline', key: 'nav.timeline' },
  { href: '#ceremonies', key: 'nav.events' },
  { href: '#location', key: 'nav.venue' },
  { href: '#dress-code', key: 'nav.dress' },
  { href: '#personalized-invitation', key: 'nav.personal' },
  { href: '#rsvp', key: 'nav.rsvp' },
];

/**
 * Scroll progress bar, responsive top header, EN/Marathi language switcher,
 * reduced-motion toggle, and accessible mobile navigation drawer (<720px).
 */
export const ScrollChrome: React.FC<ScrollChromeProps> = ({
  progressRef,
  topbarRef,
  reducedMotion,
  onToggleReducedMotion,
  onReplayEnvelope,
}) => {
  const { lang, setLang, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (href === '#invitation-cover') onReplayEnvelope();
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>

      <header className="floating-topbar" ref={topbarRef}>
        <a
          href="#invitation-cover"
          className="topbar-monogram"
          onClick={onReplayEnvelope}
        >
          {t('cover.monogram')}
        </a>

        <nav className="topbar-links" aria-label="Main navigation">
          <a href="#welcome-letter">{t('nav.letter')}</a>
          <a href="#wedding-date">{t('nav.date')}</a>
          <a href="#ceremonies">{t('nav.events')}</a>
          <a href="#location">{t('nav.venue')}</a>
          <a href="#rsvp">{t('nav.rsvp')}</a>
        </nav>

        <div className="topbar-controls">
          <div className="lang-switch" role="group" aria-label={t('lang.label')}>
            <button
              type="button"
              className={`lang-switch-btn${lang === 'en' ? ' is-active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              {t('lang.en')}
            </button>
            <button
              type="button"
              className={`lang-switch-btn${lang === 'mr' ? ' is-active' : ''}`}
              onClick={() => setLang('mr')}
              aria-pressed={lang === 'mr'}
            >
              {t('lang.mr')}
            </button>
          </div>

          <button
            type="button"
            className="motion-toggle-btn topbar-desktop-motion"
            aria-pressed={reducedMotion}
            onClick={onToggleReducedMotion}
          >
            {reducedMotion ? t('nav.motionReduced') : t('nav.motionReduce')}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`hamburger-lines${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-drawer-backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-header">
          <span className="topbar-monogram">{t('cover.coupleNames')}</span>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label={t('nav.menuClose')}
            tabIndex={menuOpen ? 0 : -1}
          >
            &times;
          </button>
        </div>

        <ul className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {t(item.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer-footer">
          <div className="lang-switch lang-switch--drawer" role="group" aria-label={t('lang.label')}>
            <button
              type="button"
              className={`lang-switch-btn${lang === 'en' ? ' is-active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              tabIndex={menuOpen ? 0 : -1}
            >
              English
            </button>
            <button
              type="button"
              className={`lang-switch-btn${lang === 'mr' ? ' is-active' : ''}`}
              onClick={() => setLang('mr')}
              aria-pressed={lang === 'mr'}
              tabIndex={menuOpen ? 0 : -1}
            >
              मराठी
            </button>
          </div>

          <button
            type="button"
            className="motion-toggle-btn mobile-drawer-motion-btn"
            aria-pressed={reducedMotion}
            onClick={onToggleReducedMotion}
            tabIndex={menuOpen ? 0 : -1}
          >
            {reducedMotion ? t('nav.motionReduced') : t('nav.motionReduce')}
          </button>
        </div>
      </nav>
    </>
  );
};
