import React from 'react';

interface GoldFramedCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'ivory' | 'gold-foil' | 'mehendi' | 'haldi' | 'sangeet' | 'wedding';
}

/**
 * Reusable double-bordered invitation card matching the reference
 * date plaque, RSVP card, and bespoke ceremony modules.
 */
export const GoldFramedCard: React.FC<GoldFramedCardProps> = ({
  children,
  className = '',
  variant = 'ivory',
}) => (
  <div className={`gold-framed-card gold-framed-card--${variant} ${className}`}>
    <div className="gold-framed-card__inner">{children}</div>
  </div>
);
