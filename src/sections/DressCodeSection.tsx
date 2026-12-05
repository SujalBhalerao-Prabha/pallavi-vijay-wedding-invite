import React from 'react';
import { DressCodeAttireSvg } from '../assets/WeddingIllustrations';
import { SectionHeader } from '../components/SectionHeader';
import type { DressCodeDetails } from '../data/weddingData';

interface DressCodeSectionProps {
  dressCode: DressCodeDetails;
}

/**
 * Section 8/11: Dress Code with 3D-tilt interactive medallions,
 * animated rotating gold outlines, and vector attire silhouettes.
 */
export const DressCodeSection: React.FC<DressCodeSectionProps> = ({
  dressCode,
}) => (
  <section
    id="dress-code"
    className="scene-section scene-peach-silk invite-dress-code-section"
    data-scene
    aria-label="Wedding Dress Code"
  >
    <div className="narrow-col">
      <div data-anim>
        <SectionHeader
          title={dressCode.sectionTitle}
          subtitle={dressCode.description}
          dividerVariant="gold-crest"
        />
      </div>

      <ul className="swatch-row" aria-label="Recommended attire color palette">
        {dressCode.swatches.map((swatch, index) => (
          <li
            key={swatch.name}
            className="swatch-item swatch-item--3d"
            data-anim="zoom"
            data-delay={String(index + 1)}
          >
            <div className="swatch-medallion">
              <span className="swatch-gold-halo" aria-hidden="true" />
              <span
                className="swatch-circle"
                style={{
                  backgroundColor: swatch.hex,
                  boxShadow: `0 0 0 3px #fff8f2, 0 0 0 4.5px ${swatch.ringHex}`,
                }}
                aria-hidden="true"
              />
            </div>
            <span className="swatch-label">{swatch.name}</span>
          </li>
        ))}
      </ul>

      <div className="dress-code-attire-stage" data-anim="zoom" data-delay="3">
        <DressCodeAttireSvg />
      </div>
    </div>
  </section>
);
