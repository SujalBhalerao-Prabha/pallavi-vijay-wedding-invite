import React from 'react';
import {
  CornerFloralCluster,
  FloralGarlandDivider,
} from '../assets/FloralDecorations';
import { SwansReflectionSvg } from '../assets/WeddingIllustrations';
import { useI18n } from '../i18n/I18nContext';

/**
 * Section 3: Parchment welcome letter on deep burgundy velvet framing
 * followed by the decorative non-photographic swans & monogram crest.
 */
export const WelcomeLetterSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <section
      id="welcome-letter"
      className="scene-section scene-burgundy-velvet welcome-letter-scene"
      data-scene
      aria-label="Welcome Letter"
    >
      <div className="velvet-silk-waves" aria-hidden="true" />

      <div className="parchment-letter-card" data-anim="mask">
        <CornerFloralCluster position="top-left" className="parchment-floral parchment-floral--tl" />
        <CornerFloralCluster position="bottom-right" className="parchment-floral parchment-floral--br" />

        <div className="parchment-letter-inner">
          <div className="gold-scroll-divider" data-anim data-delay="1" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <h2 className="parchment-script-heading" data-anim data-delay="1">
            {t('letter.heading')}
          </h2>

          <p className="parchment-copy" data-anim data-delay="2">
            {t('letter.p1')}
          </p>

          <p className="parchment-copy" data-anim data-delay="3">
            {t('letter.p2')}
          </p>

          <div className="gold-line gold-line--centered" data-anim data-delay="3" aria-hidden="true" />

          <p className="parchment-join-script" data-anim data-delay="4">
            {t('letter.joinUs')}
          </p>
          <p className="parchment-date" data-anim data-delay="4">
            {t('letter.date')}
          </p>
          <p className="parchment-time" data-anim data-delay="5">
            {t('letter.timingPending')}
          </p>
        </div>
      </div>

      <div className="decorative-union-panel" data-anim="zoom" data-delay="2">
        <FloralGarlandDivider />
        <div className="union-crest-frame">
          <SwansReflectionSvg />
          <p className="union-monogram-caption">{t('cover.coupleNames')}</p>
        </div>
      </div>
    </section>
  );
};
