import React from 'react';

interface GoldenBeamProps {
  on?: boolean;
  dim?: boolean;
}

/**
 * Ambient vertical golden light shaft behind the invitation flow.
 */
export const GoldenBeam: React.FC<GoldenBeamProps> = ({
  on = true,
  dim = false,
}) => {
  const cls = ['beam', on ? 'on' : '', dim ? 'dim' : '']
    .filter(Boolean)
    .join(' ');
  return <div className={cls} aria-hidden="true" />;
};
