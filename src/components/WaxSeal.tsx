import React from 'react';
import type { EnvelopePhase } from '../sections/CoverEnvelopeSection';

interface WaxSealProps {
  monogram: string;
  phase: EnvelopePhase;
  onActivate: () => void;
  disabled: boolean;
  ariaLabel: string;
}

/**
 * Royal burnished 24k gold wax seal with organic scalloped perimeter,
 * engraved double rim, delicate pearl drop charm, and multi-part breaking
 * animation when activated.
 */
export const WaxSeal: React.FC<WaxSealProps> = ({
  monogram,
  phase,
  onActivate,
  disabled,
  ariaLabel,
}) => (
  <button
    type="button"
    className={`env3d-seal-btn env3d-seal-btn--${phase}`}
    onClick={onActivate}
    disabled={disabled}
    aria-label={ariaLabel}
  >
    <span className="env3d-seal-aura" aria-hidden="true" />
    <span className="env3d-seal-ring-ripple" aria-hidden="true" />
    <span className="env3d-seal-crack-flash" aria-hidden="true" />

    <svg viewBox="0 0 120 144" className="env3d-seal-svg" aria-hidden="true">
      <defs>
        {/* Rich 24k burnished gold wax */}
        <radialGradient id="goldWaxBodyGrad" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFF7D8" />
          <stop offset="28%" stopColor="#F5D37E" />
          <stop offset="65%" stopColor="#C99235" />
          <stop offset="88%" stopColor="#9A671B" />
          <stop offset="100%" stopColor="#6D430D" />
        </radialGradient>

        {/* Recessed stamped well */}
        <radialGradient id="goldWaxWellGrad" cx="62%" cy="66%" r="72%">
          <stop offset="0%" stopColor="#FBE39E" />
          <stop offset="56%" stopColor="#CFA047" />
          <stop offset="100%" stopColor="#8E5D19" />
        </radialGradient>

        <linearGradient id="goldWaxSpecular" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="44%" stopColor="#FFF6D2" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#5C3609" stopOpacity="0.3" />
        </linearGradient>

        <radialGradient id="pearlDropGrad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#FAF0E1" />
          <stop offset="100%" stopColor="#C8B093" />
        </radialGradient>
      </defs>

      {/* Left/Upper wax seal body (separates subtly on breaking) */}
      <g className="env3d-seal-half env3d-seal-half--left">
        <path
          d="M60,7 C73,5 85,10 95,19 C105,27 112,39 112,53 C114,66 109,80 100,91 C91,102 77,110 61,111 C47,114 32,108 22,98 C12,88 7,74 8,59 C6,45 12,30 23,20 C33,11 47,9 60,7 Z"
          fill="url(#goldWaxBodyGrad)"
        />
        <path
          d="M60,7 C73,5 85,10 95,19 C105,27 112,39 112,53 C114,66 109,80 100,91 C91,102 77,110 61,111 C47,114 32,108 22,98 C12,88 7,74 8,59 C6,45 12,30 23,20 C33,11 47,9 60,7 Z"
          fill="url(#goldWaxSpecular)"
        />
        <path
          d="M24,25 C34,15 52,10 70,13"
          fill="none"
          stroke="#FFFDF4"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M95,86 C86,98 70,106 52,105"
          fill="none"
          stroke="#6A3F0D"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.52"
        />

        {/* Recessed stamped well */}
        <circle cx="60" cy="60" r="37" fill="url(#goldWaxWellGrad)" />
        <circle cx="60" cy="60" r="37" fill="none" stroke="#7A4C13" strokeWidth="2.4" opacity="0.78" />
        <circle cx="60" cy="60" r="34" fill="none" stroke="#FFF9E6" strokeWidth="1.2" opacity="0.82" />
        <circle
          cx="60"
          cy="60"
          r="30.5"
          fill="none"
          stroke="#895817"
          strokeWidth="0.95"
          strokeDasharray="2 3.2"
          opacity="0.72"
        />

        {/* Embossed Monogram */}
        <text
          x="60.5"
          y="67.5"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="24"
          fill="#FFF9E6"
          opacity="0.78"
        >
          {monogram}
        </text>
        <text
          x="60"
          y="66.5"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="24"
          fill="#633A0B"
        >
          {monogram}
        </text>
      </g>

      {/* Glowing golden fracture seam visible during activation/break */}
      <path
        className="env3d-seal-fracture"
        d="M16,60 L38,54 L54,64 L71,52 L88,63 L106,57"
        fill="none"
        stroke="#FFFBE8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Delicate gold clasp & pearl drop charm below seal */}
      <g className="env3d-seal-pearl">
        <circle cx="60" cy="113" r="3.5" fill="#F2CE72" stroke="#8C5D1B" strokeWidth="0.9" />
        <line x1="60" y1="116" x2="60" y2="122" stroke="#E5BA58" strokeWidth="1.3" />
        <path
          d="M60,120 C65,123 67,131 64,136 C62,139 58,139 56,136 C53,131 55,123 60,120 Z"
          fill="url(#pearlDropGrad)"
          stroke="rgba(229, 186, 88, 0.7)"
          strokeWidth="0.9"
        />
      </g>
    </svg>
  </button>
);
