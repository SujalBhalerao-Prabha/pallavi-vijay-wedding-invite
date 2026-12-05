import React from 'react';
import { DressCodeAttireSvg } from '../assets/WeddingIllustrations';
import { SectionHeader } from '../components/SectionHeader';
import type { DressCodeDetails } from '../data/weddingData';

interface DressCodeSectionProps {
  dressCode: DressCodeDetails;
}

/**
 * Section 11: Dress Code matching frames 00:40-00:42.
 * Color palette swatch medallions and custom vector attire silhouettes.
 */
export const DressCodeSection: React.FC<DressCodeSectionProps> = ({
  dressCode,
}) => (
  <section
    id="dress-code"
    className="invite-section invite-dress-code-section"
    aria-label="Wedding Dress Code"
  >
    <SectionHeader
      title={dressCode.sectionTitle}
      subtitle={dressCode.description}
      dividerVariant="gold-crest"
    />

    <ul className="swatch-row" aria-label="Recommended attire color palette">
      {dressCode.swatches.map((swatch) => (
        <li key={swatch.name} className="swatch-item">
          <span
            className="swatch-circle"
            style={{
              backgroundColor: swatch.hex,
              boxShadow: `0 0 0 3px #fff8f2, 0 0 0 4.5px ${swatch.ringHex}`,
            }}
            aria-hidden="true"
          />
          <span className="swatch-label">{swatch.name}</span>
        </li>
      ))}
    </ul>

    <div className="dress-code-attire-stage">
      <DressCodeAttireSvg />
    </div>
  </section>
);
