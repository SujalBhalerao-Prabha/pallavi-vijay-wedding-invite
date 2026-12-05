import React from 'react';
import type { CeremonyTheme } from '../data/weddingData';

/**
 * Ornamental burgundy wedding envelope with embossed damask pattern,
 * crisp gold diagonal trims, and centered gold wax seal (frames 00:00-00:01).
 */
export const BurgundyEnvelopeSvg: React.FC<{ monogram: string }> = ({
  monogram,
}) => (
  <svg
    viewBox="0 0 340 440"
    className="burgundy-envelope-svg"
    role="img"
    aria-label={`Burgundy ornamental wedding envelope sealed with gold wax monogram ${monogram}`}
  >
    <defs>
      {/* Velvet Burgundy Base */}
      <linearGradient id="envBase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C121E" />
        <stop offset="50%" stopColor="#5C0B15" />
        <stop offset="100%" stopColor="#3E050B" />
      </linearGradient>

      {/* Top & Side Flap Gradients */}
      <linearGradient id="flapTop" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#941927" />
        <stop offset="100%" stopColor="#5D0B14" />
      </linearGradient>
      <linearGradient id="flapBottom" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#640D17" />
        <stop offset="100%" stopColor="#861522" />
      </linearGradient>
      <linearGradient id="flapSide" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#6D0F19" />
        <stop offset="100%" stopColor="#4C0810" />
      </linearGradient>

      {/* Gold Metallic Trim */}
      <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5DC9F" />
        <stop offset="45%" stopColor="#C89B4F" />
        <stop offset="100%" stopColor="#8E6526" />
      </linearGradient>

      {/* Gold Wax Seal */}
      <radialGradient id="waxGold" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FAEAAC" />
        <stop offset="35%" stopColor="#DFB970" />
        <stop offset="78%" stopColor="#B88B42" />
        <stop offset="100%" stopColor="#8A6124" />
      </radialGradient>

      {/* Embossed Damask Filigree Pattern */}
      <pattern
        id="damaskPattern"
        width="38"
        height="38"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M19,2 C22,9 28,13 35,15 C28,18 22,22 19,29 C16,22 10,18 3,15 C10,13 16,9 19,2 Z"
          fill="#370409"
          opacity="0.32"
        />
        <path
          d="M19,7 C21,12 24,14 29,15 C24,17 21,19 19,24 C17,19 14,17 9,15 C14,14 17,12 19,7 Z"
          fill="none"
          stroke="#B53846"
          strokeWidth="0.7"
          opacity="0.35"
        />
        <path
          d="M19,29 C24,32 29,36 36,38 M19,29 C14,32 9,36 2,38 M19,2 C14,5 9,1 2,0 M19,2 C24,5 29,1 36,0"
          stroke="#A82937"
          strokeWidth="0.8"
          fill="none"
          opacity="0.28"
        />
        <circle cx="19" cy="15.5" r="2" fill="#C54856" opacity="0.26" />
        <circle cx="0" cy="34" r="1.8" fill="#370409" opacity="0.28" />
        <circle cx="38" cy="34" r="1.8" fill="#370409" opacity="0.28" />
      </pattern>

      <filter id="envShadow" x="-12%" y="-8%" width="124%" height="122%">
        <feDropShadow
          dx="0"
          dy="14"
          stdDeviation="12"
          floodColor="#4A0B12"
          floodOpacity="0.28"
        />
      </filter>
      <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx="0"
          dy="5"
          stdDeviation="5"
          floodColor="#240306"
          floodOpacity="0.5"
        />
      </filter>
    </defs>

    {/* Envelope Body */}
    <g filter="url(#envShadow)">
      <rect
        x="24"
        y="22"
        width="292"
        height="396"
        rx="8"
        fill="url(#envBase)"
        stroke="url(#goldTrim)"
        strokeWidth="2"
      />

      {/* Left & Right Flaps */}
      <polygon points="24,22 170,220 24,418" fill="url(#flapSide)" />
      <polygon points="24,22 170,220 24,418" fill="url(#damaskPattern)" />

      <polygon points="316,22 170,220 316,418" fill="url(#flapSide)" />
      <polygon points="316,22 170,220 316,418" fill="url(#damaskPattern)" />

      {/* Bottom Flap */}
      <polygon points="24,418 170,202 316,418" fill="url(#flapBottom)" />
      <polygon points="24,418 170,202 316,418" fill="url(#damaskPattern)" />

      {/* Top Flap */}
      <polygon points="24,22 316,22 170,236" fill="url(#flapTop)" />
      <polygon points="24,22 316,22 170,236" fill="url(#damaskPattern)" />

      {/* Gold Fold Lines */}
      <g stroke="url(#goldTrim)" strokeWidth="1.6" fill="none" opacity="0.9">
        <line x1="24" y1="22" x2="170" y2="236" />
        <line x1="316" y1="22" x2="170" y2="236" />
        <line x1="24" y1="418" x2="170" y2="202" />
        <line x1="316" y1="418" x2="170" y2="202" />
      </g>

      {/* Ornate Corner Gold Filigree Flourishes on Top Flap */}
      <g stroke="url(#goldTrim)" strokeWidth="1.2" fill="none" opacity="0.72">
        <path d="M40,34 L72,34 M40,34 L40,64" />
        <path d="M300,34 L268,34 M300,34 L300,64" />
        <path d="M40,406 L72,406 M40,406 L40,376" />
        <path d="M300,406 L268,406 M300,406 L300,376" />
      </g>
    </g>

    {/* Centered Gold Wax Seal */}
    <g transform="translate(170, 224)" filter="url(#sealShadow)">
      {/* Organic melted wax edge */}
      <path
        d="M0,-47 C13,-48 25,-42 35,-33 C43,-25 48,-12 46,2 C48,15 41,28 31,37 C21,45 7,49 -6,46 C-20,48 -33,40 -40,29 C-47,18 -49,3 -44,-11 C-45,-25 -36,-37 -24,-43 C-16,-47 -8,-46 0,-47 Z"
        fill="url(#waxGold)"
      />
      {/* Inner recessed seal ring */}
      <circle
        cx="0"
        cy="0"
        r="34"
        fill="none"
        stroke="#8B6323"
        strokeWidth="2.2"
        opacity="0.7"
      />
      <circle
        cx="0"
        cy="0"
        r="31.5"
        fill="none"
        stroke="#FFF2C4"
        strokeWidth="1"
        opacity="0.65"
      />
      {/* Monogram */}
      <text
        x="-1"
        y="6"
        textAnchor="middle"
        fontFamily="'Great Vibes', 'Cormorant Garamond', cursive"
        fontSize="19"
        fill="#6D4B16"
        letterSpacing="0.5"
      >
        {monogram}
      </text>
    </g>
  </svg>
);

/**
 * Ornate scalloped & floral gold arch frame surrounding the Hero card (frames 00:06-00:08).
 */
export const OrnateGoldArchFrame: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="hero-arch-wrapper">
    <svg
      viewBox="0 0 360 440"
      className="hero-arch-svg"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="archGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9CC8B" />
          <stop offset="50%" stopColor="#C19248" />
          <stop offset="100%" stopColor="#9A6E2B" />
        </linearGradient>
        <linearGradient id="archCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#FDF3EB" />
        </linearGradient>
      </defs>

      {/* Outer ornamental arch silhouette */}
      <path
        d="M28,424 L28,158 C28,84 88,28 180,20 C272,28 332,84 332,158 L332,424 Z"
        fill="url(#archCardBg)"
        stroke="url(#archGoldGrad)"
        strokeWidth="3"
      />

      {/* Scalloped inner arch molding */}
      <path
        d="M40,414 L40,162 C40,95 96,44 180,36 C264,44 320,95 320,162 L320,414 Z"
        fill="none"
        stroke="url(#archGoldGrad)"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <path
        d="M48,406 L48,166 C48,104 100,56 180,48 C260,56 312,104 312,166 L312,406 Z"
        fill="none"
        stroke="url(#archGoldGrad)"
        strokeWidth="0.9"
        strokeDasharray="4 3"
        opacity="0.65"
      />

      {/* Crown finial at top apex */}
      <g transform="translate(180, 20)" fill="url(#archGoldGrad)">
        <path d="M0,-14 L6,-2 L0,8 L-6,-2 Z" />
        <circle cx="-12" cy="4" r="2.6" />
        <circle cx="12" cy="4" r="2.6" />
      </g>
    </svg>
    <div className="hero-arch-content">{children}</div>
  </div>
);

/**
 * Symmetrical vector white swans facing each other over water ripples (frames 00:08-00:09).
 */
export const SwansReflectionSvg: React.FC = () => (
  <svg
    viewBox="0 0 340 150"
    className="swans-svg"
    role="img"
    aria-label="Pair of decorative vector swans facing each other over calm water ripples"
  >
    <defs>
      <linearGradient id="swanBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#FBF1EB" />
        <stop offset="100%" stopColor="#E6CFC6" />
      </linearGradient>
      <linearGradient id="waterShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(220, 175, 160, 0)" />
        <stop offset="50%" stopColor="rgba(202, 145, 128, 0.35)" />
        <stop offset="100%" stopColor="rgba(220, 175, 160, 0)" />
      </linearGradient>
    </defs>

    {/* Subtle water reflection ripples */}
    <g opacity="0.72">
      <ellipse cx="170" cy="108" rx="135" ry="6" fill="url(#waterShimmer)" />
      <line x1="72" y1="116" x2="268" y2="116" stroke="#D4ABA0" strokeWidth="1" opacity="0.55" />
      <line x1="96" y1="123" x2="244" y2="123" stroke="#D4ABA0" strokeWidth="0.9" opacity="0.42" />
      <line x1="120" y1="130" x2="220" y2="130" stroke="#D4ABA0" strokeWidth="0.8" opacity="0.32" />
    </g>

    {/* Reflected silhouette ghosts */}
    <g opacity="0.22" transform="translate(0, 212) scale(1, -0.45)">
      <path
        d="M84,104 C92,82 114,76 130,86 C140,62 134,36 146,24 C156,16 168,26 168,38 C160,34 152,40 150,56 C148,76 154,96 146,104 Z"
        fill="#B68B82"
      />
      <path
        d="M256,104 C248,82 226,76 210,86 C200,62 206,36 194,24 C184,16 172,26 172,38 C180,34 188,40 190,56 C192,76 186,96 194,104 Z"
        fill="#B68B82"
      />
    </g>

    {/* Left Swan */}
    <g>
      <path
        d="M66,102 C76,84 102,74 126,84 C138,62 128,32 146,20 C156,14 168,22 168,36 C163,34 158,34 154,39 C144,52 156,82 144,102 Z"
        fill="url(#swanBody)"
        stroke="#DFC4B8"
        strokeWidth="1"
      />
      {/* Feathered wing */}
      <path
        d="M72,96 C88,76 116,74 134,90 C122,98 96,101 72,96 Z"
        fill="#FFFDFB"
        stroke="#E4CCC1"
        strokeWidth="0.9"
      />
      {/* Beak */}
      <path d="M167,33 L172,38 L165,37 Z" fill="#C98A55" />
    </g>

    {/* Right Swan */}
    <g>
      <path
        d="M274,102 C264,84 238,74 214,84 C202,62 212,32 194,20 C184,14 172,22 172,36 C177,34 182,34 186,39 C196,52 184,82 196,102 Z"
        fill="url(#swanBody)"
        stroke="#DFC4B8"
        strokeWidth="1"
      />
      <path
        d="M268,96 C252,76 224,74 206,90 C218,98 244,101 268,96 Z"
        fill="#FFFDFB"
        stroke="#E4CCC1"
        strokeWidth="0.9"
      />
      <path d="M173,33 L168,38 L175,37 Z" fill="#C98A55" />
    </g>
  </svg>
);

/**
 * Custom decorative motif for each of the four wedding ceremonies.
 */
export const CeremonyMotifSvg: React.FC<{ theme: CeremonyTheme }> = ({
  theme,
}) => {
  if (theme === 'mehendi') {
    return (
      <svg
        viewBox="0 0 96 64"
        className="ceremony-motif-svg"
        aria-hidden="true"
      >
        {/* Paisley / Henna mandala & leaves */}
        <g fill="none" stroke="#637556" strokeWidth="1.5">
          <path d="M48,10 C62,14 68,28 62,42 C56,54 40,54 34,42 C28,28 34,14 48,10 Z" />
          <path d="M48,16 C56,20 58,32 54,40 C50,46 46,46 42,40 C38,32 40,20 48,16 Z" />
          <circle cx="48" cy="31" r="4" fill="#C79C52" stroke="none" />
          <path d="M30,40 C20,38 14,30 18,22 C24,26 28,32 30,40 Z" fill="#7D916D" opacity="0.35" />
          <path d="M66,40 C76,38 82,30 78,22 C72,26 68,32 66,40 Z" fill="#7D916D" opacity="0.35" />
          <circle cx="24" cy="48" r="2.2" fill="#8B1523" stroke="none" />
          <circle cx="72" cy="48" r="2.2" fill="#8B1523" stroke="none" />
        </g>
      </svg>
    );
  }

  if (theme === 'haldi') {
    return (
      <svg
        viewBox="0 0 96 64"
        className="ceremony-motif-svg"
        aria-hidden="true"
      >
        {/* Marigold blossoms & golden haldi bowl */}
        <g>
          <circle cx="24" cy="24" r="10" fill="#F2B734" opacity="0.88" />
          <circle cx="24" cy="24" r="5" fill="#D4841A" />
          <circle cx="72" cy="24" r="10" fill="#F2B734" opacity="0.88" />
          <circle cx="72" cy="24" r="5" fill="#D4841A" />
          {/* Center marigold & brass bowl */}
          <path
            d="M34,36 L62,36 C60,48 54,54 48,54 C42,54 36,48 34,36 Z"
            fill="#C79C52"
          />
          <ellipse cx="48" cy="36" rx="14" ry="4.5" fill="#F5C443" />
          <circle cx="48" cy="20" r="11" fill="#EAA526" />
          <circle cx="48" cy="20" r="5.5" fill="#FFF3C8" opacity="0.7" />
        </g>
      </svg>
    );
  }

  if (theme === 'sangeet') {
    return (
      <svg
        viewBox="0 0 96 64"
        className="ceremony-motif-svg"
        aria-hidden="true"
      >
        {/* Musical notes, hanging lantern & festive stars */}
        <g fill="none" stroke="#C79C52" strokeWidth="1.5">
          <line x1="48" y1="6" x2="48" y2="16" />
          <path
            d="M40,22 L48,14 L56,22 L54,44 L48,50 L42,44 Z"
            fill="#8B1523"
            fillOpacity="0.14"
            stroke="#8B1523"
          />
          <circle cx="48" cy="31" r="4" fill="#E3C179" stroke="none" />
          {/* Musical notes */}
          <path d="M22,42 L22,22 L32,19 L32,38" stroke="#74121D" />
          <circle cx="19.5" cy="43" r="3.5" fill="#74121D" stroke="none" />
          <circle cx="29.5" cy="39" r="3.5" fill="#74121D" stroke="none" />
          <path d="M68,38 L68,20 L76,23" stroke="#C79C52" />
          <circle cx="65.5" cy="39" r="3.2" fill="#C79C52" stroke="none" />
        </g>
      </svg>
    );
  }

  // Wedding Ceremony: royal mandap arch & dual lotus motif
  return (
    <svg
      viewBox="0 0 96 64"
      className="ceremony-motif-svg"
      aria-hidden="true"
    >
      <g fill="none" stroke="#C79C52" strokeWidth="1.5">
        <path d="M22,52 L22,28 C22,15 34,8 48,8 C62,8 74,15 74,28 L74,52" />
        <path d="M30,52 L30,30 C30,20 38,14 48,14 C58,14 66,20 66,30 L66,52" opacity="0.7" />
        <path
          d="M48,24 C53,29 53,37 48,42 C43,37 43,29 48,24 Z"
          fill="#8B1523"
          stroke="none"
        />
        <path
          d="M48,30 C56,31 60,36 58,42 C52,42 49,38 48,30 Z"
          fill="#C79C52"
          stroke="none"
          opacity="0.75"
        />
        <path
          d="M48,30 C40,31 36,36 38,42 C44,42 47,38 48,30 Z"
          fill="#C79C52"
          stroke="none"
          opacity="0.75"
        />
      </g>
    </svg>
  );
};

/**
 * Architectural estate / palace venue vector illustration (frames 00:35-00:37).
 * Strictly vector SVG — zero photographs.
 */
export const EstatePalaceSvg: React.FC = () => (
  <svg
    viewBox="0 0 380 165"
    className="estate-palace-svg"
    role="img"
    aria-label="Vector architectural illustration of a classic wedding estate with arches, cypress trees, and floral gardens"
  >
    <defs>
      <linearGradient id="villaWall" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FDF4EA" />
        <stop offset="100%" stopColor="#EEDAC8" />
      </linearGradient>
      <linearGradient id="villaRoof" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#C97F6B" />
        <stop offset="100%" stopColor="#9A5344" />
      </linearGradient>
      <linearGradient id="cypressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#6D805B" />
        <stop offset="100%" stopColor="#46573A" />
      </linearGradient>
    </defs>

    {/* Warm sky wash */}
    <ellipse cx="190" cy="110" rx="175" ry="42" fill="#F6E2D5" opacity="0.65" />

    {/* Distant cypresses */}
    <g fill="url(#cypressGrad)">
      <ellipse cx="64" cy="86" rx="10" ry="38" />
      <ellipse cx="86" cy="92" rx="9" ry="32" />
      <ellipse cx="294" cy="92" rx="9" ry="32" />
      <ellipse cx="316" cy="86" rx="10" ry="38" />
    </g>

    {/* Left & Right Estate Wings */}
    <rect x="96" y="76" width="52" height="54" fill="url(#villaWall)" stroke="#D4B59A" strokeWidth="1" />
    <polygon points="92,76 122,60 152,76" fill="url(#villaRoof)" />
    <rect x="232" y="76" width="52" height="54" fill="url(#villaWall)" stroke="#D4B59A" strokeWidth="1" />
    <polygon points="228,76 258,60 288,76" fill="url(#villaRoof)" />

    {/* Center Grand Pavilion */}
    <rect x="144" y="56" width="92" height="74" fill="url(#villaWall)" stroke="#C9A27E" strokeWidth="1.2" />
    <polygon points="138,56 190,30 242,56" fill="url(#villaRoof)" />
    <path d="M180,30 Q190,14 200,30 Z" fill="#C79C52" opacity="0.9" />

    {/* Grand Arches */}
    <g fill="#7A4C43" opacity="0.82">
      <path d="M156,130 L156,96 C156,88 168,88 168,96 L168,130 Z" />
      <path d="M181,130 L181,90 C181,78 199,78 199,90 L199,130 Z" />
      <path d="M212,130 L212,96 C212,88 224,88 224,96 L224,130 Z" />
      <path d="M108,130 L108,100 C108,94 118,94 118,100 L118,130 Z" />
      <path d="M126,130 L126,100 C126,94 136,94 136,100 L136,130 Z" />
      <path d="M244,130 L244,100 C244,94 254,94 254,100 L254,130 Z" />
      <path d="M262,130 L262,100 C262,94 272,94 272,100 L272,130 Z" />
    </g>

    {/* Courtyard & Path */}
    <polygon points="175,130 205,130 232,158 148,158" fill="#E8D2BF" />
    <line x1="28" y1="130" x2="352" y2="130" stroke="#C79C52" strokeWidth="1" opacity="0.6" />

    {/* Foreground Rose Hedges */}
    <g>
      <ellipse cx="48" cy="134" rx="28" ry="16" fill="#687A57" />
      <ellipse cx="332" cy="134" rx="28" ry="16" fill="#687A57" />
      <circle cx="38" cy="130" r="6" fill="#9E1E2B" />
      <circle cx="52" cy="126" r="5" fill="#EAAEA6" />
      <circle cx="62" cy="134" r="5.5" fill="#9E1E2B" />
      <circle cx="320" cy="132" r="5.5" fill="#9E1E2B" />
      <circle cx="332" cy="126" r="6" fill="#EAAEA6" />
      <circle cx="344" cy="132" r="5" fill="#9E1E2B" />
    </g>
  </svg>
);

/**
 * Stylized vector map preview card matching frames 00:37-00:38.
 */
export const StaticMapPreviewSvg: React.FC = () => (
  <svg
    viewBox="0 0 340 160"
    className="static-map-svg"
    role="img"
    aria-label="Stylized static venue map preview placeholder"
  >
    <rect x="0" y="0" width="340" height="160" rx="12" fill="#F4ECE1" />
    {/* Soft park blocks */}
    <rect x="18" y="18" width="84" height="52" rx="6" fill="#EAE0D1" />
    <rect x="210" y="18" width="110" height="44" rx="6" fill="#EAE0D1" />
    <rect x="24" y="96" width="96" height="46" rx="6" fill="#EAE0D1" />

    {/* Water curve */}
    <path
      d="M230,160 C235,120 264,104 294,96 C318,88 332,76 340,66 L340,160 Z"
      fill="#D7E4E5"
    />

    {/* Subtle streets */}
    <g stroke="#DFCBB3" strokeWidth="5" strokeLinecap="round" fill="none">
      <path d="M0,78 Q130,84 340,56" />
      <path d="M128,0 Q138,88 156,160" />
      <path d="M214,0 L204,160" strokeWidth="3.5" />
    </g>

    {/* Centered Burgundy Pin */}
    <g transform="translate(170, 74)">
      <ellipse cx="0" cy="24" rx="12" ry="4" fill="#8C6D63" opacity="0.3" />
      <path
        d="M0,-24 C-12,-24 -20,-15 -20,-4 C-20,9 0,24 0,24 C0,24 20,9 20,-4 C20,-15 12,-24 0,-24 Z"
        fill="#8E1623"
      />
      <circle cx="0" cy="-5" r="7" fill="#FFF8F2" />
    </g>
  </svg>
);

/**
 * Stylized coordinated wedding attire vector silhouettes (frame 00:41).
 * Pure SVG vector artwork — zero photographs.
 */
export const DressCodeAttireSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 155"
    className="dress-code-attire-svg"
    role="img"
    aria-label="Vector silhouette showcase of coordinated formal attire in Rose Gold, Burgundy, and Warm Espresso tones"
  >
    {/* Subtle pedestal shadow */}
    <ellipse cx="180" cy="144" rx="158" ry="6" fill="#DEC1B4" opacity="0.45" />

    {/* Figure 1: Warm Espresso Formal Suit */}
    <g transform="translate(46, 22)">
      <circle cx="14" cy="12" r="7" fill="#5D4037" />
      <path d="M4,24 C4,20 24,20 24,24 L26,72 L20,72 L19,118 L14,118 L14,76 L13,76 L12,118 L7,118 L6,72 L2,72 Z" fill="#4E342E" />
      <path d="M11,22 L14,34 L17,22 Z" fill="#F9EFE6" />
    </g>

    {/* Figure 2: Rose Gold Gown */}
    <g transform="translate(94, 24)">
      <circle cx="16" cy="11" r="6.8" fill="#8C5B53" />
      <path d="M10,22 L22,22 L20,48 L30,116 L2,116 L12,48 Z" fill="#D9A79C" />
      <path d="M11,22 L21,22 L19,44 L13,44 Z" fill="#C68B7E" />
    </g>

    {/* Figure 3: Burgundy Gown */}
    <g transform="translate(144, 20)">
      <circle cx="16" cy="11" r="7" fill="#61121B" />
      <path d="M9,22 L23,22 L20,48 L32,120 L0,120 L12,48 Z" fill="#74121D" />
      <path d="M10,22 L22,22 L20,42 L12,42 Z" fill="#8E1B28" />
    </g>

    {/* Figure 4: Burgundy / Espresso Sherwani-Suit */}
    <g transform="translate(198, 18)">
      <circle cx="14" cy="12" r="7.2" fill="#4E342E" />
      <path d="M3,24 C3,20 25,20 25,24 L26,80 L21,80 L20,122 L15,122 L14,80 L13,80 L12,122 L7,122 L6,80 L2,80 Z" fill="#6D4C41" />
      <line x1="14" y1="22" x2="14" y2="76" stroke="#C79C52" strokeWidth="1.2" />
    </g>

    {/* Figure 5: Rose Gold Draped Saree/Gown */}
    <g transform="translate(246, 23)">
      <circle cx="16" cy="11" r="6.8" fill="#7A4942" />
      <path d="M9,22 L23,22 L21,49 L31,117 L1,117 L11,49 Z" fill="#E0B4A8" />
      <path d="M9,22 L23,46 L18,52 L8,28 Z" fill="#C79C52" opacity="0.5" />
    </g>

    {/* Figure 6: Deep Burgundy Suit */}
    <g transform="translate(294, 22)">
      <circle cx="14" cy="12" r="7" fill="#540A12" />
      <path d="M4,24 C4,20 24,20 24,24 L26,72 L20,72 L19,118 L14,118 L14,76 L13,76 L12,118 L7,118 L6,72 L2,72 Z" fill="#5B0E17" />
      <path d="M11,22 L14,34 L17,22 Z" fill="#FFF7F0" />
    </g>
  </svg>
);

/**
 * Deep Burgundy RSVP Wax Seal (frames 00:43, 00:47).
 */
export const BurgundyRsvpSealSvg: React.FC<{ label?: string }> = ({
  label = 'RSVP',
}) => (
  <svg
    viewBox="0 0 160 160"
    className="rsvp-wax-seal-svg"
    role="img"
    aria-label="Burgundy wax seal engraved with RSVP"
  >
    <defs>
      <radialGradient id="rsvpWaxGrad" cx="36%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#C42535" />
        <stop offset="45%" stopColor="#8E1421" />
        <stop offset="85%" stopColor="#630B14" />
        <stop offset="100%" stopColor="#42050B" />
      </radialGradient>
      <filter id="rsvpSealDrop" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow
          dx="0"
          dy="8"
          stdDeviation="6"
          floodColor="#3F060C"
          floodOpacity="0.34"
        />
      </filter>
    </defs>

    <g transform="translate(80, 80)" filter="url(#rsvpSealDrop)">
      <path
        d="M0,-64 C18,-66 36,-57 48,-45 C60,-34 66,-16 64,2 C66,20 57,38 44,50 C30,61 10,66 -8,63 C-28,65 -46,55 -55,40 C-64,25 -66,4 -60,-15 C-62,-34 -49,-51 -33,-59 C-22,-64 -11,-63 0,-64 Z"
        fill="url(#rsvpWaxGrad)"
      />
      <circle
        cx="0"
        cy="0"
        r="48"
        fill="none"
        stroke="#48060D"
        strokeWidth="3"
        opacity="0.72"
      />
      <circle
        cx="0"
        cy="0"
        r="45"
        fill="none"
        stroke="#E5B975"
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* Tiny crest crown */}
      <path
        d="M-10,-20 L-6,-28 L0,-22 L6,-28 L10,-20 Z"
        fill="#E9C985"
        opacity="0.9"
      />
      <text
        x="0"
        y="8"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        fontWeight="700"
        letterSpacing="3"
        fill="#F3D89B"
      >
        {label}
      </text>
    </g>
  </svg>
);

/**
 * Sparkling champagne-gold chandelier vector ornament for the Hero card (frames 00:07-00:10).
 */
export const ChandelierSvg: React.FC = () => (
  <svg
    viewBox="0 0 220 110"
    className="chandelier-svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="chandGlow" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#E4BE73" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#C79C52" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="chandMetal" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#A67930" />
        <stop offset="50%" stopColor="#F4DA9B" />
        <stop offset="100%" stopColor="#A67930" />
      </linearGradient>
    </defs>

    <ellipse cx="110" cy="60" rx="86" ry="42" fill="url(#chandGlow)" />
    <line x1="110" y1="0" x2="110" y2="28" stroke="url(#chandMetal)" strokeWidth="2" />
    <path
      d="M44,54 C64,74 90,78 110,64 C130,78 156,74 176,54"
      fill="none"
      stroke="url(#chandMetal)"
      strokeWidth="2"
    />
    <path
      d="M66,38 C82,56 96,58 110,46 C124,58 138,56 154,38"
      fill="none"
      stroke="url(#chandMetal)"
      strokeWidth="1.6"
    />
    {/* Crystal teardrops & candle lights */}
    {[44, 66, 88, 110, 132, 154, 176].map((cx, i) => {
      const cy = i === 3 ? 34 : i === 1 || i === 5 ? 36 : 48;
      return (
        <g key={cx}>
          <ellipse cx={cx} cy={cy - 6} rx="3.2" ry="6" fill="#FFF7D6" opacity="0.95" />
          <path
            d={`M${cx},${cy + 18} L${cx + 4},${cy + 28} L${cx},${cy + 36} L${cx - 4},${cy + 28} Z`}
            fill="#FFF3CF"
            opacity="0.72"
          />
        </g>
      );
    })}
  </svg>
);

/**
 * Ornate champagne-gold courtyard fountain with white vector swans/doves (frames 00:07-00:10).
 * Strictly decorative vector artwork replacing any human couple photograph.
 */
export const FountainSwansSvg: React.FC = () => (
  <svg
    viewBox="0 0 340 190"
    className="fountain-swans-svg"
    role="img"
    aria-label="Vector illustration of an ornamental golden fountain flanked by two white swans"
  >
    <defs>
      <linearGradient id="fountainGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5DC9F" />
        <stop offset="50%" stopColor="#C89B4F" />
        <stop offset="100%" stopColor="#8B6123" />
      </linearGradient>
      <linearGradient id="waterArc" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#E6C9A8" stopOpacity="0.25" />
      </linearGradient>
    </defs>

    {/* Basin water & ripples */}
    <ellipse cx="170" cy="166" rx="134" ry="12" fill="#EBD0C4" opacity="0.52" />
    <ellipse cx="170" cy="164" rx="92" ry="7" fill="none" stroke="#FFF9F0" strokeWidth="1.2" opacity="0.8" />

    {/* Shimmering fountain water arcs */}
    <g fill="none" stroke="url(#waterArc)" strokeWidth="1.6" strokeLinecap="round">
      <path d="M170,60 C158,36 142,46 138,88" />
      <path d="M170,60 C182,36 198,46 202,88" />
      <path d="M170,92 C148,80 124,104 118,154" />
      <path d="M170,92 C192,80 216,104 222,154" />
    </g>

    {/* Tiered Gold Fountain */}
    <g fill="url(#fountainGold)">
      <path d="M132,156 L208,156 L200,142 L140,142 Z" />
      <rect x="163" y="96" width="14" height="48" rx="3" />
      <path d="M126,96 C126,110 214,110 214,96 Z" />
      <rect x="165" y="62" width="10" height="36" rx="2" />
      <path d="M144,62 C144,72 196,72 196,62 Z" />
      <circle cx="170" cy="52" r="5" fill="#FFF3C8" />
    </g>

    {/* Flanking Graceful White Swans */}
    <g>
      <path
        d="M54,158 C64,142 88,134 108,144 C118,124 112,96 126,86 C135,80 144,88 143,98 C139,96 134,98 131,104 C124,118 134,142 122,158 Z"
        fill="#FFFDFB"
        stroke="#DFC4B8"
        strokeWidth="1"
      />
      <path d="M143,96 L148,100 L141,100 Z" fill="#C98A55" />

      <path
        d="M286,158 C276,142 252,134 232,144 C222,124 228,96 214,86 C205,80 196,88 197,98 C201,96 206,98 209,104 C216,118 206,142 218,158 Z"
        fill="#FFFDFB"
        stroke="#DFC4B8"
        strokeWidth="1"
      />
      <path d="M197,96 L192,100 L199,100 Z" fill="#C98A55" />
    </g>
  </svg>
);

/**
 * Glowing ivory & gold candles vector cluster for velvet countdown & satin venue scenes (frames 00:17-00:21).
 */
export const GlowingCandlesSvg: React.FC = () => (
  <svg
    viewBox="0 0 140 130"
    className="glowing-candles-svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="flameAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF7D4" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#F6C45B" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#D6942C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="candleWax" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E9D6BE" />
        <stop offset="45%" stopColor="#FFF9F0" />
        <stop offset="100%" stopColor="#D5BC9F" />
      </linearGradient>
    </defs>

    {/* Glow Halos */}
    <circle cx="44" cy="40" r="24" fill="url(#flameAura)" className="candle-halo" />
    <circle cx="72" cy="28" r="28" fill="url(#flameAura)" className="candle-halo candle-halo--alt" />
    <circle cx="100" cy="48" r="22" fill="url(#flameAura)" className="candle-halo" />

    {/* Candle Pillars */}
    <rect x="34" y="54" width="20" height="62" rx="4" fill="url(#candleWax)" />
    <rect x="61" y="42" width="22" height="74" rx="4" fill="url(#candleWax)" />
    <rect x="89" y="62" width="20" height="54" rx="4" fill="url(#candleWax)" />

    {/* Flames */}
    <path d="M44,32 C48,38 48,46 44,49 C40,46 40,38 44,32 Z" fill="#FFE89C" className="candle-flame" />
    <path d="M72,18 C77,25 77,35 72,38 C67,35 67,25 72,18 Z" fill="#FFE89C" className="candle-flame candle-flame--alt" />
    <path d="M99,40 C103,46 103,54 99,57 C95,54 95,46 99,40 Z" fill="#FFE89C" className="candle-flame" />

    {/* Gold Tray Base */}
    <ellipse cx="72" cy="117" rx="52" ry="6" fill="#C79C52" opacity="0.85" />
  </svg>
);
