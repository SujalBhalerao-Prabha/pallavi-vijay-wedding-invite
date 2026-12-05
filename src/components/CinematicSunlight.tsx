import React from 'react';
import type { EnvelopePhase } from '../sections/CoverEnvelopeSection';

interface CinematicSunlightProps {
  phase: EnvelopePhase;
}

/**
 * Multi-layered champagne-gold volumetric sunlight system:
 * - Pre-glows warmly behind the emerging card in Scene 4 (`emerging`)
 * - Intensifies into sweeping rays & volumetric beams in Scene 5 (`sunburst`)
 * - Settles into gentle top-arch mandap sunlight beams in Scene 6 (`illuminated`)
 */
export const CinematicSunlight: React.FC<CinematicSunlightProps> = ({
  phase,
}) => {
  const isPreGlow = phase === 'unfolding' || phase === 'emerging';
  const isBurst = phase === 'sunburst';
  const isAmbient = phase === 'illuminated';
  const active = isPreGlow || isBurst || isAmbient;

  return (
    <div
      className={[
        'cinematic-sunlight',
        active ? 'is-visible' : '',
        isPreGlow ? 'is-pre-glow' : '',
        isBurst ? 'is-burst' : '',
        isAmbient ? 'is-ambient' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      {/* 1. Central circular white-gold light bloom */}
      <div className="sunlight-bloom" />

      {/* 2. Radiating SVG sun rays spreading across the screen */}
      <svg
        viewBox="0 0 800 800"
        className="sunlight-rays-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="rayBroadGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBE8" stopOpacity="0.86" />
            <stop offset="32%" stopColor="#F7D98E" stopOpacity="0.52" />
            <stop offset="72%" stopColor="#D69F4B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#D69F4B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="rayNeedleGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#FFF2C2" stopOpacity="0.65" />
            <stop offset="78%" stopColor="#E5B968" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E5B968" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="sunlight-rays-broad" fill="url(#rayBroadGrad)">
          {[0, 30, 62, 95, 130, 165, 198, 232, 268, 302, 334].map((deg, i) => {
            const spread = i % 2 === 0 ? 12 : 8;
            return (
              <polygon
                key={`b-${deg}`}
                points={`400,400 ${400 - spread * 4},0 ${400 + spread * 4},0`}
                transform={`rotate(${deg} 400 400)`}
                opacity={i % 3 === 0 ? 0.78 : 0.5}
              />
            );
          })}
        </g>

        <g className="sunlight-rays-narrow" fill="url(#rayNeedleGrad)">
          {[14, 46, 78, 112, 148, 182, 214, 248, 284, 318, 348].map((deg, i) => (
            <polygon
              key={`n-${deg}`}
              points="400,400 392,0 408,0"
              transform={`rotate(${deg} 400 400)`}
              opacity={i % 2 === 0 ? 0.82 : 0.56}
            />
          ))}
        </g>
      </svg>

      {/* 3. Moving diagonal volumetric light beams */}
      <div className="sunlight-beam sunlight-beam--1" />
      <div className="sunlight-beam sunlight-beam--2" />
      <div className="sunlight-beam sunlight-beam--mandap" />

      {/* 4. Central golden lens flare & anamorphic streaks */}
      <div className="sunlight-flare-core" />
      <div className="sunlight-flare-streak-h" />
      <div className="sunlight-flare-streak-v" />
    </div>
  );
};
