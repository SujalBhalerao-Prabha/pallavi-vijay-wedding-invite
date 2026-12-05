import React from 'react';

interface ScrollChromeProps {
  progressRef: React.RefObject<HTMLDivElement | null>;
  topbarRef: React.RefObject<HTMLDivElement | null>;
  monogram: string;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onReplayEnvelope: () => void;
}

/**
 * Minimal top hairline scroll progress bar and floating luxury header
 * with monogram, replay envelope button, and accessible reduced-motion toggle.
 */
export const ScrollChrome: React.FC<ScrollChromeProps> = ({
  progressRef,
  topbarRef,
  monogram,
  reducedMotion,
  onToggleReducedMotion,
  onReplayEnvelope,
}) => (
  <>
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-bar" ref={progressRef} />
    </div>

    <header className="floating-topbar" ref={topbarRef}>
      <a href="#invitation-cover" className="topbar-monogram" onClick={onReplayEnvelope}>
        {monogram}
      </a>

      <nav className="topbar-links" aria-label="Quick section links">
        <a href="#welcome-letter">Letter</a>
        <a href="#wedding-date">Date</a>
        <a href="#ceremonies">Events</a>
        <a href="#rsvp">RSVP</a>
      </nav>

      <button
        type="button"
        className="motion-toggle-btn"
        aria-pressed={reducedMotion}
        onClick={onToggleReducedMotion}
        title="Toggle reduced motion mode"
      >
        {reducedMotion ? 'Motion: Reduced' : 'Reduce Motion'}
      </button>
    </header>
  </>
);
