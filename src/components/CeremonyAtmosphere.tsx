import React from 'react';
import type { CeremonyTheme } from '../data/weddingData';

interface CeremonyAtmosphereProps {
  theme: CeremonyTheme;
}

/**
 * Tailored pure-CSS ambient motion per wedding ceremony:
 * - Mehendi: warm lantern glows + drifting white/yellow jasmine petals
 * - Haldi: golden sunlight wash + gently drifting marigold petals
 * - Sangeet: dramatic burgundy/violet stage light sweeps + sparkling glints
 * - Wedding: divine golden mandap light rays & champagne bokeh
 */
export const CeremonyAtmosphere: React.FC<CeremonyAtmosphereProps> = ({
  theme,
}) => {
  if (theme === 'mehendi') {
    return (
      <div className="ev-layer ev-layer--mehendi" aria-hidden="true">
        <span className="lantern lantern--1" />
        <span className="lantern lantern--2" />
        <span className="lantern lantern--3" />
        {Array.from({ length: 6 }, (_, idx) => (
          <i
            key={idx}
            className="jasmine-petal"
            style={
              {
                left: `${10 + idx * 15}%`,
                animationDuration: `${8 + (idx % 3) * 2.4}s`,
                animationDelay: `${-idx * 1.7}s`,
                '--dx': `${(idx % 2 === 0 ? 1 : -1) * (12 + idx * 2)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (theme === 'haldi') {
    return (
      <div className="ev-layer ev-layer--haldi" aria-hidden="true">
        <span className="haldi-sun-wash" />
        {Array.from({ length: 9 }, (_, idx) => (
          <i
            key={idx}
            className="marigold-petal"
            style={
              {
                left: `${8 + idx * 11}%`,
                animationDuration: `${7 + (idx % 4) * 2.1}s`,
                animationDelay: `${-idx * 1.3}s`,
                '--dx': `${(idx % 2 === 0 ? 1 : -1) * (14 + idx * 3)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (theme === 'sangeet') {
    return (
      <div className="ev-layer ev-layer--sangeet" aria-hidden="true">
        <span className="stage-sweep">
          <i />
        </span>
        <span className="stage-sweep stage-sweep--alt">
          <i />
        </span>
        {Array.from({ length: 8 }, (_, idx) => (
          <i
            key={idx}
            className="sangeet-sparkle"
            style={{
              left: `${12 + idx * 11}%`,
              top: `${16 + ((idx * 23) % 62)}%`,
              animationDelay: `${-idx * 0.55}s`,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="ev-layer ev-layer--wedding" aria-hidden="true">
      <span className="divine-rays" />
      <span className="bokeh bokeh--1" />
      <span className="bokeh bokeh--2" />
    </div>
  );
};
