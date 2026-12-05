import React from 'react';
import {
  FloralGarlandDivider,
  GoldScrollCrest,
} from '../assets/FloralDecorations';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  dividerVariant?: 'floral' | 'gold-crest' | 'none';
}

/**
 * Shared ornamental header matching the reference invitation's
 * floral/gold dividers, cursive script titles, and italic subtitles.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  dividerVariant = 'floral',
}) => (
  <header className="section-header">
    {dividerVariant === 'floral' && <FloralGarlandDivider />}
    {dividerVariant === 'gold-crest' && <GoldScrollCrest />}
    <h2 className="section-script-title">{title}</h2>
    {subtitle && <p className="section-italic-subtitle">{subtitle}</p>}
  </header>
);
