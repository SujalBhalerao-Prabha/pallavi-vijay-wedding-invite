import React from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import type { EnvelopePhase } from '../sections/CoverEnvelopeSection';

interface RoyalStageDecorProps {
  phase: EnvelopePhase;
}

const HANGING_LANTERNS = [
  { id: 'l1', left: '8%', height: 92, delay: '0s', type: 'bell' as const },
  { id: 'l2', left: '19%', height: 128, delay: '-1.8s', type: 'lantern' as const },
  { id: 'l3', left: '32%', height: 74, delay: '-3.1s', type: 'bell' as const },
  { id: 'l4', left: '68%', height: 78, delay: '-2.4s', type: 'bell' as const },
  { id: 'l5', left: '81%', height: 126, delay: '-0.9s', type: 'lantern' as const },
  { id: 'l6', left: '92%', height: 90, delay: '-3.8s', type: 'bell' as const },
];

/**
 * Atmospheric luxury Indian wedding stage framing for Scenes 1-4:
 * hanging brass bells & warm glowing lanterns along the upper edge,
 * plus depth-of-field blurred rose arrangements on the sides.
 * Fades out cleanly when Scene 5 transitions into the Golden Mandap.
 */
export const RoyalStageDecor: React.FC<RoyalStageDecorProps> = ({ phase }) => {
  const hiddenForMandap = phase === 'sunburst' || phase === 'illuminated';

  return (
    <div
      className={`royal-stage-decor${hiddenForMandap ? ' is-hidden' : ''}`}
      aria-hidden="true"
    >
      {/* Overhead warm golden chandelier spotlight */}
      <div className="royal-overhead-glow" />

      {/* Hanging golden bells & warm glowing lanterns */}
      <div className="royal-hangings">
        {HANGING_LANTERNS.map((item) => (
          <div
            key={item.id}
            className={`royal-hanging-item royal-hanging-item--${item.type}`}
            style={{
              left: item.left,
              height: `${item.height}px`,
              animationDelay: item.delay,
            }}
          >
            <span className="royal-hanging-cord" />
            {item.type === 'lantern' ? (
              <svg viewBox="0 0 44 64" className="royal-lantern-svg">
                <defs>
                  <radialGradient id={`lanternGlow-${item.id}`} cx="50%" cy="55%" r="55%">
                    <stop offset="0%" stopColor="#FFFCE6" />
                    <stop offset="45%" stopColor="#F8C868" />
                    <stop offset="100%" stopColor="#A6651C" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="22" cy="36" r="21" fill={`url(#lanternGlow-${item.id})`} opacity="0.72" />
                <path
                  d="M15,12 L29,12 L33,22 L31,46 L22,54 L13,46 L11,22 Z"
                  fill="rgba(255, 224, 150, 0.28)"
                  stroke="#E5B965"
                  strokeWidth="1.4"
                />
                <path d="M18,12 L18,50 M26,12 L26,50" stroke="#D39D46" strokeWidth="0.9" opacity="0.75" />
                <ellipse cx="22" cy="34" rx="4.5" ry="7" fill="#FFF8DA" />
              </svg>
            ) : (
              <svg viewBox="0 0 32 42" className="royal-bell-svg">
                <path
                  d="M16,4 C11,4 9,10 8,19 L5,28 L27,28 L24,19 C23,10 21,4 16,4 Z"
                  fill="#DFB15B"
                  stroke="#FFF1C2"
                  strokeWidth="0.8"
                />
                <circle cx="16" cy="31" r="2.6" fill="#FFE8A8" />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Depth-of-field blurred rose & jasmine side framing */}
      <div className="royal-dof-floral royal-dof-floral--left">
        <CornerFloralCluster position="top-left" />
      </div>
      <div className="royal-dof-floral royal-dof-floral--right">
        <CornerFloralCluster position="top-right" />
      </div>
      <div className="royal-dof-floral royal-dof-floral--bottom-left">
        <CornerFloralCluster position="bottom-left" />
      </div>
      <div className="royal-dof-floral royal-dof-floral--bottom-right">
        <CornerFloralCluster position="bottom-right" />
      </div>
    </div>
  );
};
