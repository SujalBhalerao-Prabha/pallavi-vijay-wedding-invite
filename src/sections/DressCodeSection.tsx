import React from 'react';
import { DressCodeAttireSvg } from '../assets/WeddingIllustrations';
import { SectionHeader } from '../components/SectionHeader';
import type { DressCodeDetails } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';

interface DressCodeSectionProps {
  dressCode: DressCodeDetails;
}

const SWATCH_KEYS = ['dress.roseGold', 'dress.burgundy', 'dress.espresso'];

/**
 * Dress Code section with 3D-tilt interactive medallions and EN/MR localization.
 */
export const DressCodeSection: React.FC<DressCodeSectionProps> = ({
  dressCode,
}) => {
  const { t } = useI18n();

  return (
    <section
      id="dress-code"
      className="scene-section scene-peach-silk invite-dress-code-section"
      data-scene
      aria-label={t('dress.title')}
    >
      <div className="narrow-col">
        <div data-anim>
          <SectionHeader
            title={t('dress.title')}
            subtitle={t('dress.desc')}
            dividerVariant="gold-crest"
          />
        </div>

        <ul className="swatch-row" aria-label={t('dress.title')}>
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
              <span className="swatch-label">
                {SWATCH_KEYS[index] ? t(SWATCH_KEYS[index]) : swatch.name}
              </span>
            </li>
          ))}
        </ul>

        <div className="dress-code-attire-stage" data-anim="zoom" data-delay="3">
          <DressCodeAttireSvg />
        </div>
      </div>
    </section>
  );
};
