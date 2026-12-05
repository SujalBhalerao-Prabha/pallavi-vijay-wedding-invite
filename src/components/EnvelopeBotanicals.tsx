import React from 'react';

interface BotanicalProps {
  lit?: boolean;
}

/**
 * Reusable sculpted multi-petal engraved rose (13 asymmetric overlapping paths,
 * curled center spiral, cupped shading, rich antique-gold rim).
 */
const EngravedRose: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, rotate = 0, idPrefix }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M-32,-8 C-36,-28 -14,-40 8,-36 C30,-32 42,-10 34,14 C28,34 -2,40 -22,28 C-38,18 -35,2 -32,-8 Z"
      fill="#260307"
      opacity="0.48"
    />
    <path
      d="M-28,-12 C-34,-28 -14,-38 2,-32 C-4,-20 -16,-14 -28,-12 Z"
      fill={`url(#${idPrefix}-petalDark)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.95"
    />
    <path
      d="M2,-34 C18,-38 36,-24 32,-6 C20,-12 8,-20 2,-34 Z"
      fill={`url(#${idPrefix}-petalMid)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.95"
    />
    <path
      d="M32,-6 C38,10 26,30 6,32 C12,18 22,8 32,-6 Z"
      fill={`url(#${idPrefix}-petalDark)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.95"
    />
    <path
      d="M6,32 C-12,36 -30,24 -30,6 C-18,14 -6,22 6,32 Z"
      fill={`url(#${idPrefix}-petalMid)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.95"
    />
    <path
      d="M-30,6 C-34,-6 -28,-16 -18,-22 C-16,-10 -20,0 -30,6 Z"
      fill={`url(#${idPrefix}-petalLit)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.9"
    />
    <path
      d="M-20,-10 C-22,-24 -4,-28 10,-22 C4,-12 -8,-8 -20,-10 Z"
      fill={`url(#${idPrefix}-petalLit)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.9"
    />
    <path
      d="M10,-22 C24,-18 28,2 16,16 C12,4 12,-8 10,-22 Z"
      fill={`url(#${idPrefix}-petalMid)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.9"
    />
    <path
      d="M16,16 C4,26 -16,22 -20,4 C-8,8 4,12 16,16 Z"
      fill={`url(#${idPrefix}-petalLit)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.9"
    />
    <path
      d="M-12,-4 C-14,-16 2,-19 11,-11 C15,-4 12,8 2,11 C-8,12 -14,5 -12,-4 Z"
      fill={`url(#${idPrefix}-petalDark)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="1"
    />
    <path
      d="M-8,-6 C-4,-13 7,-12 9,-4 C6,1 -2,0 -8,-6 Z"
      fill={`url(#${idPrefix}-petalLit)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.85"
    />
    <path
      d="M-6,1 C-2,8 8,7 9,-1 C4,2 -1,2 -6,1 Z"
      fill={`url(#${idPrefix}-petalMid)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.8"
    />
    <path
      d="M-3,-2 C-1,-6 4,-5 4,-1 C4,3 -2,4 -3,0 C-3,-2 -1,-3 1,-2"
      fill="none"
      stroke={`url(#${idPrefix}-goldBright)`}
      strokeWidth="1.15"
      strokeLinecap="round"
    />
  </g>
);

const EngravedLeaf: React.FC<{
  d: string;
  veinMain: string;
  veinBranches: string[];
  idPrefix: string;
}> = ({ d, veinMain, veinBranches, idPrefix }) => (
  <g>
    <path
      d={d}
      fill={`url(#${idPrefix}-leafFill)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.95"
    />
    <path
      d={veinMain}
      fill="none"
      stroke={`url(#${idPrefix}-goldBright)`}
      strokeWidth="0.85"
      opacity="0.88"
    />
    {veinBranches.map((vb, idx) => (
      <path
        key={idx}
        d={vb}
        fill="none"
        stroke={`url(#${idPrefix}-goldRim)`}
        strokeWidth="0.6"
        opacity="0.72"
      />
    ))}
  </g>
);

const EngravedBlossom: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  idPrefix: string;
}> = ({ x, y, scale = 1, rotate = 0, idPrefix }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    {[0, 72, 144, 216, 288].map((deg) => (
      <path
        key={deg}
        transform={`rotate(${deg})`}
        d="M0,0 C-5,-6 -6,-15 0,-17 C6,-15 5,-6 0,0 Z"
        fill={`url(#${idPrefix}-petalLit)`}
        stroke={`url(#${idPrefix}-goldRim)`}
        strokeWidth="0.8"
      />
    ))}
    <path
      d="M-2.5,0 C-2.5,-2.5 2.5,-2.5 2.5,0 C2.5,2.5 -2.5,2.5 -2.5,0 Z"
      fill={`url(#${idPrefix}-goldBright)`}
    />
  </g>
);

const EngravedBud: React.FC<{
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  idPrefix: string;
}> = ({ x, y, rotate = 0, scale = 1, idPrefix }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M-5,6 C-6,-2 -3,-12 0,-16 C3,-12 6,-2 5,6 C2,8 -2,8 -5,6 Z"
      fill={`url(#${idPrefix}-petalMid)`}
      stroke={`url(#${idPrefix}-goldRim)`}
      strokeWidth="0.85"
    />
    <path
      d="M-2,4 C-2,-3 0,-11 2,-13 C4,-6 3,2 1,5 Z"
      fill={`url(#${idPrefix}-petalLit)`}
      opacity="0.88"
    />
    <path
      d="M-6,6 C-3,3 0,4 0,9 C0,4 3,3 6,6"
      fill="none"
      stroke={`url(#${idPrefix}-goldBright)`}
      strokeWidth="1.05"
    />
  </g>
);

const BotanicalDefs: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <defs>
    <linearGradient id={`${idPrefix}-petalDark`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#9A6826" />
      <stop offset="52%" stopColor="#5C1619" />
      <stop offset="100%" stopColor="#31060B" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-petalMid`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#CFA04E" />
      <stop offset="55%" stopColor="#894426" />
      <stop offset="100%" stopColor="#4B0B11" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-petalLit`} x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stopColor="#FBE5A4" />
      <stop offset="48%" stopColor="#CE9842" />
      <stop offset="100%" stopColor="#7C431C" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-leafFill`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#C89B48" />
      <stop offset="55%" stopColor="#734521" />
      <stop offset="100%" stopColor="#3D090F" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-goldRim`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FFF0BD" />
      <stop offset="50%" stopColor="#D6A34B" />
      <stop offset="100%" stopColor="#8E6020" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-goldBright`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#FFF8D8" />
      <stop offset="50%" stopColor="#ECC56E" />
      <stop offset="100%" stopColor="#BD8836" />
    </linearGradient>
  </defs>
);

/**
 * Left or Right triangular side flap botanical gold embroidery for landscape envelope.
 */
export const EngravedPanelBotanicals: React.FC<{
  side: 'left' | 'right';
} & BotanicalProps> = ({ side, lit = false }) => {
  const idPrefix = `panel-${side}`;
  return (
    <svg
      viewBox="0 0 245 300"
      className={`env-engraving-svg env-engraving-svg--${side}${lit ? ' is-lit' : ''}`}
      aria-hidden="true"
      style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <BotanicalDefs idPrefix={idPrefix} />

      {/* Outer gold border & corner scrollwork */}
      <g fill="none" stroke={`url(#${idPrefix}-goldRim)`} strokeLinecap="round">
        <path d="M10,12 L232,150 L10,288" strokeWidth="1.6" opacity="0.88" />
        <path d="M20,24 L218,150 L20,276" strokeWidth="0.8" opacity="0.58" />
      </g>

      {/* Arching stems climbing from lower corner */}
      <g fill="none" stroke={`url(#${idPrefix}-goldBright)`} strokeWidth="1.25">
        <path d="M16,276 C44,234 74,208 118,194" />
        <path d="M24,226 C52,202 84,186 126,178" />
        <path d="M18,166 C46,162 72,156 102,146" />
      </g>

      <EngravedLeaf
        idPrefix={idPrefix}
        d="M20,206 C42,190 68,192 84,210 C60,218 36,216 20,206 Z"
        veinMain="M22,206 Q54,203 80,209"
        veinBranches={['M40,202 L48,196', 'M56,202 L64,197']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M66,242 C88,226 116,228 132,246 C106,254 82,252 66,242 Z"
        veinMain="M68,242 Q100,239 128,245"
        veinBranches={['M86,238 L94,232', 'M102,238 L110,233']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M20,148 C36,126 60,118 82,126 C66,144 44,152 20,148 Z"
        veinMain="M22,147 Q52,137 78,127"
        veinBranches={['M42,140 L48,132', 'M56,134 L62,126']}
      />

      <EngravedRose x={46} y={248} scale={0.95} rotate={-14} idPrefix={idPrefix} />
      <EngravedRose x={98} y={208} scale={0.62} rotate={20} idPrefix={idPrefix} />
      <EngravedBlossom x={42} y={182} scale={0.76} rotate={12} idPrefix={idPrefix} />
      <EngravedBlossom x={96} y={262} scale={0.68} rotate={-18} idPrefix={idPrefix} />
      <EngravedBud x={136} y={190} rotate={62} scale={0.88} idPrefix={idPrefix} />
      <EngravedBud x={122} y={142} rotate={78} scale={0.82} idPrefix={idPrefix} />
    </svg>
  );
};

/**
 * Top triangular flap botanical & gold V-edge engraving for landscape envelope.
 */
export const EngravedTopFlapBotanicals: React.FC<BotanicalProps> = ({
  lit = false,
}) => {
  const idPrefix = 'flap-top';
  return (
    <svg
      viewBox="0 0 460 190"
      className={`env-engraving-svg env-engraving-svg--top${lit ? ' is-lit' : ''}`}
      aria-hidden="true"
    >
      <BotanicalDefs idPrefix={idPrefix} />

      {/* Double royal gold V-trim along top flap */}
      <g fill="none" stroke={`url(#${idPrefix}-goldBright)`}>
        <path d="M10,6 L230,174 L450,6" strokeWidth="2.1" />
        <path d="M24,14 L230,162 L436,14" strokeWidth="0.95" opacity="0.78" />
      </g>

      {/* Symmetrical gold floral vine along upper V edges */}
      <g fill="none" stroke={`url(#${idPrefix}-goldRim)`} strokeWidth="1.2">
        <path d="M56,18 C114,44 152,78 192,126" />
        <path d="M404,18 C346,44 308,78 268,126" />
        <path d="M148,38 C178,24 206,32 230,52 C254,32 282,24 312,38" opacity="0.82" />
      </g>

      <EngravedLeaf
        idPrefix={idPrefix}
        d="M84,22 C108,16 130,24 142,44 C118,46 96,38 84,22 Z"
        veinMain="M86,24 Q114,31 138,42"
        veinBranches={['M104,28 L112,22', 'M118,32 L126,27']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M376,22 C352,16 330,24 318,44 C342,46 364,38 376,22 Z"
        veinMain="M374,24 Q346,31 322,42"
        veinBranches={['M356,28 L348,22', 'M342,32 L334,27']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M148,66 C168,66 184,82 188,100 C168,96 154,84 148,66 Z"
        veinMain="M150,68 Q170,80 185,98"
        veinBranches={['M164,78 L172,73']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M312,66 C292,66 276,82 272,100 C292,96 306,84 312,66 Z"
        veinMain="M310,68 Q290,80 275,98"
        veinBranches={['M296,78 L288,73']}
      />

      <EngravedRose x={122} y={44} scale={0.72} rotate={-14} idPrefix={idPrefix} />
      <EngravedRose x={338} y={44} scale={0.72} rotate={14} idPrefix={idPrefix} />
      <EngravedBlossom x={230} y={42} scale={0.86} idPrefix={idPrefix} />
      <EngravedBlossom x={174} y={84} scale={0.65} rotate={-22} idPrefix={idPrefix} />
      <EngravedBlossom x={286} y={84} scale={0.65} rotate={22} idPrefix={idPrefix} />
      <EngravedBud x={198} y={122} rotate={135} scale={0.8} idPrefix={idPrefix} />
      <EngravedBud x={262} y={122} rotate={-135} scale={0.8} idPrefix={idPrefix} />
    </svg>
  );
};

/**
 * Rich gold filigree lining visible on the inside of the opened top flap (Scenes 3 & 4).
 */
export const EngravedTopFlapLining: React.FC = () => (
  <svg
    viewBox="0 0 460 190"
    className="env-lining-filigree-svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="liningGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9D6A1F" />
        <stop offset="50%" stopColor="#FFF3C4" />
        <stop offset="100%" stopColor="#9D6A1F" />
      </linearGradient>
    </defs>
    <path
      d="M16,184 L230,14 L444,184"
      fill="none"
      stroke="url(#liningGoldLine)"
      strokeWidth="2"
      opacity="0.88"
    />
    <path
      d="M36,178 L230,28 L424,178"
      fill="none"
      stroke="url(#liningGoldLine)"
      strokeWidth="1"
      opacity="0.62"
    />
    {/* Royal Mughal/Mandap filigree arch motif inside top flap */}
    <path
      d="M150,164 C168,120 196,94 230,80 C264,94 292,120 310,164"
      fill="none"
      stroke="url(#liningGoldLine)"
      strokeWidth="1.2"
      opacity="0.72"
    />
    <path
      d="M188,166 C200,136 214,120 230,112 C246,120 260,136 272,166"
      fill="none"
      stroke="url(#liningGoldLine)"
      strokeWidth="0.95"
      opacity="0.64"
    />
    <circle cx="230" cy="64" r="5" fill="#FFF2BF" opacity="0.8" />
    <circle cx="230" cy="64" r="10" fill="none" stroke="url(#liningGoldLine)" strokeWidth="0.85" opacity="0.68" />
  </svg>
);

/**
 * Bottom front pocket floral bouquets & golden trim for landscape envelope.
 */
export const EngravedBottomFlapBotanicals: React.FC<BotanicalProps> = ({
  lit = false,
}) => {
  const idPrefix = 'flap-bottom';
  return (
    <svg
      viewBox="0 0 460 185"
      className={`env-engraving-svg env-engraving-svg--bottom${lit ? ' is-lit' : ''}`}
      aria-hidden="true"
    >
      <BotanicalDefs idPrefix={idPrefix} />

      {/* Crisp gold V-trim along pocket mouth */}
      <g fill="none" stroke={`url(#${idPrefix}-goldBright)`}>
        <path d="M8,6 L230,118 L452,6" strokeWidth="1.9" opacity="0.92" />
        <path d="M22,18 L230,108 L438,18" strokeWidth="0.9" opacity="0.65" />
      </g>

      {/* Lush bottom-left & bottom-right golden rose garlands matching storyboard Frames 1-3 */}
      <g fill="none" stroke={`url(#${idPrefix}-goldRim)`} strokeWidth="1.2">
        <path d="M22,172 C58,142 98,128 154,132" />
        <path d="M438,172 C402,142 362,128 306,132" />
        <path d="M36,174 C76,162 118,158 164,166" opacity="0.82" />
        <path d="M424,174 C384,162 342,158 296,166" opacity="0.82" />
      </g>

      <EngravedLeaf
        idPrefix={idPrefix}
        d="M36,144 C56,124 84,122 104,138 C82,150 56,152 36,144 Z"
        veinMain="M38,143 Q72,135 100,138"
        veinBranches={['M60,138 L68,131', 'M76,137 L84,131']}
      />
      <EngravedLeaf
        idPrefix={idPrefix}
        d="M424,144 C404,124 376,122 356,138 C378,150 404,152 424,144 Z"
        veinMain="M422,143 Q388,135 360,138"
        veinBranches={['M400,138 L392,131', 'M384,137 L376,131']}
      />

      {/* Left corner floral cluster */}
      <EngravedRose x={52} y={148} scale={0.92} rotate={-16} idPrefix={idPrefix} />
      <EngravedRose x={108} y={158} scale={0.62} rotate={18} idPrefix={idPrefix} />
      <EngravedBlossom x={86} y={126} scale={0.72} rotate={-12} idPrefix={idPrefix} />
      <EngravedBud x={148} y={146} rotate={76} scale={0.85} idPrefix={idPrefix} />

      {/* Right corner floral cluster */}
      <EngravedRose x={408} y={148} scale={0.92} rotate={16} idPrefix={idPrefix} />
      <EngravedRose x={352} y={158} scale={0.62} rotate={-18} idPrefix={idPrefix} />
      <EngravedBlossom x={374} y={126} scale={0.72} rotate={12} idPrefix={idPrefix} />
      <EngravedBud x={312} y={146} rotate={-76} scale={0.85} idPrefix={idPrefix} />

      {/* Center subtle royal lotus flourish */}
      <EngravedBlossom x={230} y={152} scale={0.62} idPrefix={idPrefix} />
    </svg>
  );
};
