import React from 'react';

interface CornerFloralProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

/**
 * Asymmetric rose, blossom, and sage-foliage corner cluster
 * matching the reference invitation's painterly floral corners.
 */
export const CornerFloralCluster: React.FC<CornerFloralProps> = ({
  position,
  className = '',
}) => {
  const transformMap: Record<CornerFloralProps['position'], string> = {
    'top-left': 'none',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 220 220"
      className={`floral-corner floral-corner--${position} ${className}`}
      aria-hidden="true"
      style={{ transform: transformMap[position] }}
    >
      <defs>
        <radialGradient id="roseDeep" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#C43846" />
          <stop offset="55%" stopColor="#8A1622" />
          <stop offset="100%" stopColor="#520911" />
        </radialGradient>
        <radialGradient id="roseBlush" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FFE5DF" />
          <stop offset="55%" stopColor="#F0B1A8" />
          <stop offset="100%" stopColor="#D67C78" />
        </radialGradient>
        <radialGradient id="roseCream" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="65%" stopColor="#FBE5D8" />
          <stop offset="100%" stopColor="#E6BBA8" />
        </radialGradient>
        <linearGradient id="leafSage" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8EA07D" />
          <stop offset="60%" stopColor="#607352" />
          <stop offset="100%" stopColor="#425138" />
        </linearGradient>
        <linearGradient id="leafGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3C37D" />
          <stop offset="100%" stopColor="#A97D35" />
        </linearGradient>
      </defs>

      {/* Trailing sage & olive foliage with midribs */}
      <g>
        <path
          d="M12,155 C24,125 46,105 72,96 C52,118 38,142 12,155 Z"
          fill="url(#leafSage)"
          stroke="#425138"
          strokeWidth="0.6"
        />
        <path d="M14,153 Q42,124 68,98" stroke="#BACAA8" strokeWidth="0.7" fill="none" opacity="0.65" />

        <path
          d="M18,125 C12,92 26,64 46,44 C42,74 34,102 18,125 Z"
          fill="url(#leafSage)"
          stroke="#425138"
          strokeWidth="0.6"
        />
        <path d="M19,122 Q30,84 44,48" stroke="#BACAA8" strokeWidth="0.7" fill="none" opacity="0.65" />

        <path
          d="M110,16 C135,10 162,18 184,36 C154,32 130,28 110,16 Z"
          fill="url(#leafSage)"
          stroke="#425138"
          strokeWidth="0.6"
        />
        <path d="M113,17 Q148,22 180,34" stroke="#BACAA8" strokeWidth="0.7" fill="none" opacity="0.65" />

        <path
          d="M90,48 C118,32 148,34 170,52 C142,50 116,52 90,48 Z"
          fill="url(#leafSage)"
          opacity="0.88"
        />
        <path
          d="M42,102 C68,84 98,78 126,86 C98,94 68,100 42,102 Z"
          fill="url(#leafGold)"
          opacity="0.76"
        />
        <path
          d="M68,26 C88,10 116,4 138,12 C112,20 90,26 68,26 Z"
          fill="url(#leafGold)"
          opacity="0.8"
        />
      </g>

      {/* Delicate stem accents & gold buds */}
      <g stroke="#B88E46" strokeWidth="1.2" fill="none" opacity="0.85">
        <path d="M18,170 Q42,130 92,98" />
        <path d="M98,28 Q138,34 188,26" />
        <path d="M150,48 C151,44 155,44 155,48 C155,52 151,52 150,48 Z" fill="#D4AC63" stroke="none" />
        <path d="M46,146 C47,142 51,142 51,146 C51,150 47,150 46,146 Z" fill="#D4AC63" stroke="none" />
      </g>

      {/* Main Sculpted Burgundy Rose (overlapping asymmetric petals, zero concentric circles) */}
      <g transform="translate(54, 54)">
        <path
          d="M-30,-8 C-34,-26 -14,-36 4,-30 C-4,-18 -16,-12 -30,-8 Z"
          fill="#620B15"
          stroke="#46060D"
          strokeWidth="0.6"
        />
        <path
          d="M2,-32 C18,-36 34,-22 30,-4 C18,-10 8,-18 2,-32 Z"
          fill="#8E1624"
          stroke="#5C0A13"
          strokeWidth="0.6"
        />
        <path
          d="M30,-4 C36,12 24,30 4,32 C10,18 20,8 30,-4 Z"
          fill="#73101B"
          stroke="#46060D"
          strokeWidth="0.6"
        />
        <path
          d="M4,32 C-14,34 -30,22 -28,4 C-16,12 -6,22 4,32 Z"
          fill="#981B29"
          stroke="#5C0A13"
          strokeWidth="0.6"
        />
        <path
          d="M-28,4 C-32,-8 -24,-18 -14,-22 C-14,-10 -18,0 -28,4 Z"
          fill="#AE2636"
        />
        <path
          d="M-18,-10 C-20,-22 -2,-26 10,-19 C4,-10 -8,-7 -18,-10 Z"
          fill="#BE3342"
        />
        <path
          d="M10,-19 C22,-14 25,4 14,15 C10,4 10,-7 10,-19 Z"
          fill="#961A28"
        />
        <path
          d="M14,15 C2,24 -15,19 -18,3 C-7,7 4,11 14,15 Z"
          fill="#C94150"
          opacity="0.88"
        />
        <path
          d="M-11,-4 C-12,-14 2,-17 9,-9 C13,-2 10,7 1,9 C-7,10 -12,4 -11,-4 Z"
          fill="#5B0912"
        />
        <path
          d="M-7,-5 C-3,-11 6,-10 7,-3 C4,1 -3,0 -7,-5 Z"
          fill="#DF6874"
          opacity="0.72"
        />
        <path
          d="M-3,-2 C-1,-5 3,-4 3,-1 C3,3 -2,3 -3,0"
          fill="none"
          stroke="#F4B2B8"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>

      {/* Sculpted Blush Rose (Right of main) */}
      <g transform="translate(108, 36)">
        <path
          d="M-18,-5 C-20,-17 -6,-23 5,-18 C16,-14 22,-2 17,10 C12,20 -4,23 -14,16 C-22,10 -20,2 -18,-5 Z"
          fill="url(#roseBlush)"
        />
        <path
          d="M-14,-4 C-13,-14 0,-18 9,-11 C15,-4 12,10 1,12 C-9,13 -15,4 -14,-4 Z"
          fill="#F6C6BF"
        />
        <path
          d="M-8,-3 C-7,-10 3,-11 7,-4 C9,2 4,8 -2,8 C-8,7 -9,2 -8,-3 Z"
          fill="#D47474"
        />
        <path
          d="M-4,-2 C-2,-6 3,-5 3,-1 C2,3 -2,4 -4,1 Z"
          fill="#FFF3EE"
          opacity="0.88"
        />
      </g>

      {/* Sculpted Cream Blossom (Below main) */}
      <g transform="translate(32, 108)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg})`}
            d="M0,0 C-6,-6 -7,-16 0,-19 C7,-16 6,-6 0,0 Z"
            fill="url(#roseCream)"
            stroke="#DFB59E"
            strokeWidth="0.6"
          />
        ))}
        <path
          d="M-4,0 C-4,-4 4,-4 4,0 C4,4 -4,4 -4,0 Z"
          fill="#D59B57"
          opacity="0.85"
        />
      </g>

      {/* Small Rose Buds */}
      <g transform="translate(146, 26) rotate(18)">
        <ellipse cx="0" cy="0" rx="9" ry="6" fill="#B72B3A" />
        <path d="M-8,0 C-4,-6 4,-6 9,0 C4,4 -4,4 -8,0 Z" fill="#E37C84" opacity="0.65" />
      </g>
      <g transform="translate(22, 146) rotate(-52)">
        <ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#DF8C89" />
        <path d="M-7,0 C-3,-5 3,-5 8,0 C3,3 -3,3 -7,0 Z" fill="#FADAD4" opacity="0.75" />
      </g>
    </svg>
  );
};

/**
 * Centered horizontal floral garland divider (frames 00:10, 00:33, 00:42).
 */
export const FloralGarlandDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 360 92"
    className={`floral-garland-divider ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="divRoseCenter" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#CA3D4C" />
        <stop offset="60%" stopColor="#8B1623" />
        <stop offset="100%" stopColor="#540A12" />
      </radialGradient>
      <radialGradient id="divBlush" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#FFF0EA" />
        <stop offset="60%" stopColor="#E9A8A1" />
        <stop offset="100%" stopColor="#CA7270" />
      </radialGradient>
    </defs>

    {/* Tapered horizontal foliage stems */}
    <g fill="#697B59" opacity="0.9">
      <path d="M180,46 C142,30 105,34 72,46 C106,52 142,54 180,46 Z" />
      <path d="M180,46 C218,30 255,34 288,46 C254,52 218,54 180,46 Z" />
      <path d="M140,42 C122,22 100,18 82,24 C104,34 122,42 140,42 Z" opacity="0.8" />
      <path d="M220,42 C238,22 260,18 278,24 C256,34 238,42 220,42 Z" opacity="0.8" />
      <path d="M132,52 C110,64 88,68 68,62 C92,54 114,50 132,52 Z" opacity="0.72" />
      <path d="M228,52 C250,64 272,68 292,62 C268,54 246,50 228,52 Z" opacity="0.72" />
    </g>

    {/* Gold sprigs */}
    <g stroke="#C69B53" strokeWidth="1.1" fill="none">
      <path d="M126,46 Q84,48 44,46" opacity="0.7" />
      <path d="M234,46 Q276,48 316,46" opacity="0.7" />
      <circle cx="96" cy="36" r="2.6" fill="#D5AE65" stroke="none" />
      <circle cx="264" cy="36" r="2.6" fill="#D5AE65" stroke="none" />
      <circle cx="114" cy="60" r="2.2" fill="#D5AE65" stroke="none" />
      <circle cx="246" cy="60" r="2.2" fill="#D5AE65" stroke="none" />
    </g>

    {/* Flanking cream & blush roses */}
    <g transform="translate(136, 48)">
      <circle cx="0" cy="0" r="15" fill="url(#divBlush)" />
      <circle cx="0" cy="0" r="6" fill="#FFF7F1" opacity="0.85" />
    </g>
    <g transform="translate(224, 48)">
      <circle cx="0" cy="0" r="15" fill="url(#divBlush)" />
      <circle cx="0" cy="0" r="6" fill="#FFF7F1" opacity="0.85" />
    </g>

    {/* Small side cream blossoms */}
    <g transform="translate(154, 30)">
      <circle cx="0" cy="0" r="10" fill="#FCEADF" />
      <circle cx="0" cy="0" r="4" fill="#D89E59" opacity="0.75" />
    </g>
    <g transform="translate(206, 30)">
      <circle cx="0" cy="0" r="10" fill="#FCEADF" />
      <circle cx="0" cy="0" r="4" fill="#D89E59" opacity="0.75" />
    </g>

    {/* Center Crimson Rose */}
    <g transform="translate(180, 44)">
      <circle cx="0" cy="0" r="24" fill="url(#divRoseCenter)" />
      <path
        d="M-16,-6 C-16,-18 2,-22 12,-14 C20,-6 16,12 4,16 C-10,18 -18,6 -16,-6 Z"
        fill="#AC2534"
        opacity="0.82"
      />
      <path
        d="M-8,-2 C-8,-10 4,-12 8,-4 C10,4 4,10 -3,8 C-9,7 -9,2 -8,-2 Z"
        fill="#6A0F18"
      />
      <circle cx="1" cy="-1" r="3" fill="#E37B84" opacity="0.55" />
    </g>
  </svg>
);

/**
 * Gold scrollwork crest ornament above "Schedule of Events" (frame 00:25).
 */
export const GoldScrollCrest: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 280 56"
    className={`gold-scroll-crest ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#B88B42" />
        <stop offset="50%" stopColor="#E6C682" />
        <stop offset="100%" stopColor="#B88B42" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#crestGold)" strokeWidth="1.6" strokeLinecap="round">
      {/* Center diamond fleur */}
      <path d="M140,8 L146,20 L140,34 L134,20 Z" fill="url(#crestGold)" opacity="0.88" />
      <path d="M140,34 C132,42 122,42 118,34 C115,27 122,20 130,24" />
      <path d="M140,34 C148,42 158,42 162,34 C165,27 158,20 150,24" />
      {/* Left wing scroll */}
      <path d="M118,34 C96,34 86,16 64,22 C50,26 50,42 64,42 C74,42 78,33 70,30" />
      <path d="M96,34 C76,46 42,42 18,34" opacity="0.8" />
      {/* Right wing scroll */}
      <path d="M162,34 C184,34 194,16 216,22 C230,26 230,42 216,42 C206,42 202,33 210,30" />
      <path d="M184,34 C204,46 238,42 262,34" opacity="0.8" />
      {/* Accent dots */}
      <circle cx="140" cy="44" r="2.2" fill="url(#crestGold)" stroke="none" />
      <circle cx="38" cy="36" r="1.8" fill="url(#crestGold)" stroke="none" />
      <circle cx="242" cy="36" r="1.8" fill="url(#crestGold)" stroke="none" />
    </g>
  </svg>
);

/**
 * 8-point gold star node used on the vertical timeline spine (frame 00:27).
 */
export const GoldStarNode: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 28 28"
    className={`gold-star-node ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="starGrad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#F5DDA6" />
        <stop offset="55%" stopColor="#C89B4F" />
        <stop offset="100%" stopColor="#8F6727" />
      </radialGradient>
    </defs>
    <path
      d="M14,1 L16.4,10.2 L24,6 L17.8,11.6 L27,14 L17.8,16.4 L24,22 L16.4,17.8 L14,27 L11.6,17.8 L4,22 L10.2,16.4 L1,14 L10.2,11.6 L4,6 L11.6,10.2 Z"
      fill="url(#starGrad)"
    />
    <circle cx="14" cy="14" r="2.6" fill="#FFF7E2" opacity="0.8" />
  </svg>
);
