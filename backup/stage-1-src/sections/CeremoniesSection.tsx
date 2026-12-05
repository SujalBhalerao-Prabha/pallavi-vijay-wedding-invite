import React from 'react';
import { CeremonyCard } from '../components/CeremonyCard';
import { SectionHeader } from '../components/SectionHeader';
import type { CeremonyDetails } from '../data/weddingData';

interface CeremoniesSectionProps {
  ceremonies: CeremonyDetails[];
}

/**
 * Sections 6-9: Dedicated ceremony sections for Mehendi, Haldi, Sangeet,
 * and the main Wedding Ceremony (10 February 2027).
 */
export const CeremoniesSection: React.FC<CeremoniesSectionProps> = ({
  ceremonies,
}) => (
  <section
    id="ceremonies"
    className="invite-section invite-ceremonies-section"
    aria-label="Wedding Ceremonies"
  >
    <SectionHeader
      title="Wedding Ceremonies"
      subtitle="Four cherished celebrations uniting Pallavi & Vijay"
      dividerVariant="none"
    />

    <div className="ceremonies-grid">
      {ceremonies.map((ceremony) => (
        <section
          key={ceremony.id}
          id={`ceremony-${ceremony.id}`}
          className="ceremony-section-item"
          aria-label={ceremony.title}
        >
          <CeremonyCard ceremony={ceremony} />
        </section>
      ))}
    </div>
  </section>
);
