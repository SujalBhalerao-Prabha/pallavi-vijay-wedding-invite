import React from 'react';
import { CeremonyCard } from '../components/CeremonyCard';
import { SectionHeader } from '../components/SectionHeader';
import type { CeremonyDetails } from '../data/weddingData';

interface CeremoniesSectionProps {
  ceremonies: CeremonyDetails[];
}

/**
 * Sections 6-9: Mandatory Mehendi, Haldi, Sangeet, and Wedding ceremony showcases
 * with per-ceremony color temperature, decorative artwork, and scroll motion.
 */
export const CeremoniesSection: React.FC<CeremoniesSectionProps> = ({
  ceremonies,
}) => (
  <section
    id="ceremonies"
    className="scene-section scene-peach-silk invite-ceremonies-section"
    data-scene
    aria-label="Wedding Ceremonies"
  >
    <div className="wide-col">
      <div data-anim>
        <SectionHeader
          title="Wedding Ceremonies"
          subtitle="Four cherished celebrations uniting Pallavi & Vijay"
          dividerVariant="none"
        />
      </div>

      <div className="ceremonies-grid">
        {ceremonies.map((ceremony, idx) => (
          <section
            key={ceremony.id}
            id={`ceremony-${ceremony.id}`}
            className="ceremony-section-item"
            aria-label={ceremony.title}
          >
            <CeremonyCard ceremony={ceremony} delayIndex={idx + 1} />
          </section>
        ))}
      </div>
    </div>
  </section>
);
