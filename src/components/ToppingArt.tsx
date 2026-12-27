import { ToppingId } from '../data/menu';

interface ToppingArtProps {
  id: ToppingId;
  className?: string;
}

/**
 * Custom finely shaded botanical/culinary SVG medallions for the 6 luxury seafood toppings.
 * Designed with transparent edges and soft natural highlights so each piece sits seamlessly
 * on top of the photographic saffron rice bowl when dragged or clicked.
 */
export function ToppingArt({ id, className = 'w-full h-full' }: ToppingArtProps) {
  switch (id) {
    case 'lobster':
      return (
        <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="lob-shell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D6492A" />
              <stop offset="48%" stopColor="#B8331D" />
              <stop offset="100%" stopColor="#7C1C10" />
            </linearGradient>
            <linearGradient id="lob-meat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF4E6" />
              <stop offset="55%" stopColor="#F8DFC2" />
              <stop offset="100%" stopColor="#DFA67B" />
            </linearGradient>
            <radialGradient id="lob-glaze" cx="40%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#FFF9EC" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFF9EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform="rotate(-10 90 60)">
            {/* Tail fan */}
            <path
              d="M18 58 C6 40, 12 24, 34 32 C38 42, 34 52, 28 58 Z"
              fill="url(#lob-shell)"
              stroke="#68150B"
              strokeWidth="1.2"
            />
            <path
              d="M18 62 C6 80, 14 96, 36 86 C38 76, 34 68, 28 62 Z"
              fill="url(#lob-shell)"
              stroke="#68150B"
              strokeWidth="1.2"
            />
            <path
              d="M15 60 C2 52, 2 68, 15 60 M14 60 C8 48, 26 42, 38 56 L38 64 C26 78, 8 72, 14 60 Z"
              fill="#C73F25"
              stroke="#68150B"
              strokeWidth="1.2"
            />
            {/* Shell segments along outer curve */}
            <path
              d="M36 42 C58 24, 108 18, 146 32 C164 40, 168 62, 152 78 C126 98, 72 96, 36 78 Z"
              fill="url(#lob-shell)"
              stroke="#68150B"
              strokeWidth="1.4"
            />
            {/* Exposed butter-poached lobster tail flesh */}
            <path
              d="M44 49 C68 35, 114 31, 142 44 C154 51, 152 68, 138 76 C112 88, 68 85, 44 71 Z"
              fill="url(#lob-meat)"
            />
            {/* Ribbed segment grooves */}
            <path d="M68 41 C65 55, 65 68, 68 80" stroke="#C9734B" strokeWidth="1.8" fill="none" opacity="0.65" />
            <path d="M92 37 C88 53, 88 68, 92 83" stroke="#C9734B" strokeWidth="1.8" fill="none" opacity="0.65" />
            <path d="M116 39 C112 54, 112 67, 116 81" stroke="#C9734B" strokeWidth="1.8" fill="none" opacity="0.65" />
            <path d="M137 45 C135 55, 135 65, 137 74" stroke="#C9734B" strokeWidth="1.5" fill="none" opacity="0.55" />
            {/* Glaze highlights */}
            <ellipse cx="95" cy="48" rx="34" ry="8" fill="url(#lob-glaze)" />
            {/* Delicate saffron threads */}
            <path d="M74 52 C82 48, 86 58, 96 54" stroke="#A61D17" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M104 60 C112 56, 118 65, 128 60" stroke="#B8251C" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M84 66 C92 62, 98 69, 108 64" stroke="#C98A1B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'scallop':
      return (
        <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="scal-body" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="68%" stopColor="#F0E1C6" />
              <stop offset="100%" stopColor="#C9A87B" />
            </radialGradient>
            <radialGradient id="scal-sear" cx="48%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#E6B260" />
              <stop offset="55%" stopColor="#B86B29" />
              <stop offset="100%" stopColor="#7A3C12" />
            </radialGradient>
          </defs>
          {/* Back scallop */}
          <g transform="translate(46, 8)">
            <ellipse cx="38" cy="44" rx="30" ry="26" fill="url(#scal-body)" stroke="#9B794F" strokeWidth="1" />
            <ellipse cx="38" cy="36" rx="25" ry="18" fill="url(#scal-sear)" />
            <path d="M24 31 L50 42 M26 42 L48 29" stroke="#5A280A" strokeWidth="1.1" opacity="0.45" />
            <ellipse cx="31" cy="29" rx="7" ry="3.5" fill="#FFF7E2" opacity="0.45" />
          </g>
          {/* Front scallop */}
          <g transform="translate(10, 32)">
            <ellipse cx="42" cy="46" rx="34" ry="28" fill="url(#scal-body)" stroke="#9B794F" strokeWidth="1.1" />
            <ellipse cx="42" cy="38" rx="28" ry="20" fill="url(#scal-sear)" />
            <path d="M24 34 L58 43 M28 46 L56 30 M42 22 L42 52" stroke="#5C2A0C" strokeWidth="1.2" opacity="0.42" />
            <ellipse cx="33" cy="31" rx="9" ry="4" fill="#FFF9EA" opacity="0.52" />
            {/* Tiny herb oil flecks */}
            <circle cx="52" cy="41" r="2.2" fill="#4B6E3A" opacity="0.85" />
            <circle cx="30" cy="44" r="1.7" fill="#4B6E3A" opacity="0.85" />
          </g>
        </svg>
      );

    case 'caviar':
      return (
        <svg viewBox="0 0 130 110" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="cav-bead" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#6C7672" />
              <stop offset="40%" stopColor="#262E2D" />
              <stop offset="100%" stopColor="#090D0E" />
            </radialGradient>
            <radialGradient id="cav-gold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#B89E68" />
              <stop offset="45%" stopColor="#463E2A" />
              <stop offset="100%" stopColor="#121412" />
            </radialGradient>
          </defs>
          {/* Subtle mother-of-pearl sheen cushion */}
          <ellipse cx="65" cy="56" rx="46" ry="30" fill="#181F20" opacity="0.9" />
          {/* Dense gleaming caviar quenelle pearls */}
          {[
            [45, 50, 7.5], [56, 44, 7.5], [68, 41, 7.8], [80, 44, 7.5], [91, 50, 7.2],
            [38, 59, 7.2], [49, 56, 8], [62, 52, 8], [74, 52, 8], [86, 56, 7.8], [97, 60, 6.8],
            [46, 67, 7.5], [58, 64, 8], [71, 64, 8], [83, 66, 7.6],
            [56, 73, 7], [68, 74, 7.2], [79, 72, 6.8],
            [63, 47, 7.6], [76, 48, 7.6], [53, 52, 7.2], [87, 52, 7],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={idx % 5 === 0 ? 'url(#cav-gold)' : 'url(#cav-bead)'}
                stroke="#050707"
                strokeWidth="0.6"
              />
              <circle cx={cx - r * 0.3} cy={cy - r * 0.32} r={r * 0.24} fill="#F2EFE7" opacity="0.72" />
            </g>
          ))}
        </svg>
      );

    case 'prawns':
      return (
        <svg viewBox="0 0 140 130" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="prw-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5855A" />
              <stop offset="50%" stopColor="#DC5733" />
              <stop offset="100%" stopColor="#8E2813" />
            </linearGradient>
            <linearGradient id="prw-belly" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE6D4" />
              <stop offset="100%" stopColor="#E69E7E" />
            </linearGradient>
          </defs>
          <g transform="rotate(14 70 65)">
            {/* Curved tiger prawn */}
            <path
              d="M92 22 C44 20, 22 50, 32 82 C38 100, 62 110, 82 102 C68 88, 62 72, 68 58 C74 44, 92 42, 108 42 Z"
              fill="url(#prw-body)"
              stroke="#6E1E0D"
              strokeWidth="1.2"
            />
            <path
              d="M78 36 C54 38, 42 56, 48 76 C52 88, 64 94, 76 92 C66 82, 62 68, 68 56 C74 44, 86 42, 98 42 Z"
              fill="url(#prw-belly)"
              opacity="0.85"
            />
            {/* Charred grill stripes */}
            <path d="M52 28 C58 38, 62 44, 66 48" stroke="#53170A" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
            <path d="M35 46 C44 50, 52 54, 58 58" stroke="#53170A" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
            <path d="M32 68 C42 68, 50 70, 58 72" stroke="#53170A" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
            {/* Tail fan */}
            <path d="M82 102 L106 94 L98 112 Z" fill="#B63A1F" stroke="#6E1E0D" strokeWidth="1" />
            <path d="M80 100 L96 116 L76 114 Z" fill="#9D2E16" stroke="#6E1E0D" strokeWidth="1" />
            {/* Shine highlight */}
            <path d="M74 27 C52 29, 36 44, 36 62" stroke="#FFE8DC" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.6" />
          </g>
        </svg>
      );

    case 'octopus':
      return (
        <svg viewBox="0 0 150 130" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="oct-skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9C3836" />
              <stop offset="48%" stopColor="#651F24" />
              <stop offset="100%" stopColor="#320E14" />
            </linearGradient>
            <radialGradient id="oct-sucker" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#F5DCD1" />
              <stop offset="100%" stopColor="#B86B61" />
            </radialGradient>
          </defs>
          {/* Spiraled charred octopus tentacle */}
          <path
            d="M122 36 C100 12, 48 16, 30 52 C14 84, 36 114, 72 110 C102 106, 114 82, 102 62 C92 46, 68 48, 62 64 C58 76, 68 86, 78 82"
            fill="none"
            stroke="url(#oct-skin)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Crisp smoky highlight along top ridge */}
          <path
            d="M118 34 C96 14, 52 18, 34 50 C20 76, 38 104, 68 103"
            fill="none"
            stroke="#D67C6C"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Suction cups lining inner edge */}
          {[
            [111, 43, 5.5], [97, 30, 5.5], [78, 25, 5.2], [58, 30, 5.2],
            [42, 44, 5], [34, 64, 4.8], [39, 86, 4.8], [54, 100, 4.6],
            [74, 102, 4.4], [92, 94, 4], [98, 78, 3.6], [89, 63, 3.2],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="url(#oct-sucker)"
              stroke="#481419"
              strokeWidth="0.9"
            />
          ))}
        </svg>
      );

    case 'yuzu':
      return (
        <svg viewBox="0 0 130 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="yuzu-orb" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFF7BD" />
              <stop offset="48%" stopColor="#F2C83B" />
              <stop offset="100%" stopColor="#B87E0F" />
            </radialGradient>
            <radialGradient id="herb-oil" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#A9CF73" />
              <stop offset="55%" stopColor="#567C32" />
              <stop offset="100%" stopColor="#284217" />
            </radialGradient>
          </defs>
          {/* Delicate feathery dill sprig */}
          <g stroke="#4E7736" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M22 92 C44 64, 72 42, 106 24" />
            <path d="M40 72 C32 58, 28 48, 26 42" />
            <path d="M40 72 C52 72, 64 70, 74 68" />
            <path d="M58 56 C52 44, 52 34, 52 26" />
            <path d="M58 56 C72 56, 84 56, 94 54" />
            <path d="M78 40 C74 30, 74 22, 75 16" />
            <path d="M78 40 C90 38, 100 38, 108 38" />
          </g>
          {/* Translucent golden yuzu citrus pearls */}
          {[
            [44, 48, 10.5],
            [62, 68, 11.5],
            [82, 50, 9.5],
            [50, 78, 8.5],
            [74, 34, 8],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="url(#yuzu-orb)" opacity="0.95" />
              <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.28} fill="#FFFDE8" opacity="0.82" />
            </g>
          ))}
          {/* Emerald herb oil droplets */}
          <circle cx="94" cy="70" r="6.5" fill="url(#herb-oil)" />
          <circle cx="92" cy="68" r="1.8" fill="#EBF7D7" opacity="0.7" />
          <circle cx="34" cy="64" r="5" fill="url(#herb-oil)" />
          <circle cx="68" cy="88" r="4.5" fill="url(#herb-oil)" />
          {/* Fine lemon zest curl */}
          <path
            d="M84 82 C96 74, 108 82, 100 94 C94 102, 82 96, 88 89"
            fill="none"
            stroke="#F2C83B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/** Refined ornamental sea emblem used on the hero stamp seal and brand crest */
export function MurjanCrest({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="40" cy="40" r="29" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.45" />
      {/* Stylized coral / pearl shell motif */}
      <path
        d="M40 54 V28 M40 44 C32 42, 26 36, 25 27 M40 44 C48 42, 54 36, 55 27 M40 36 C34 33, 31 28, 31 22 M40 36 C46 33, 49 28, 49 22"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="56" r="3.5" fill="currentColor" />
      <path
        d="M20 56 C27 52, 33 60, 40 56 C47 52, 53 60, 60 56"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Delicate floating sea-bream fish ornament mirroring the quiet visual life in the builder margins */
export function GildedFishOrnament({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} fill="none" aria-hidden="true">
      <path
        d="M16 36 C34 14, 72 12, 92 36 C72 60, 34 58, 16 36 Z"
        fill="#15363B"
        stroke="#B89352"
        strokeWidth="1.4"
      />
      <path d="M90 36 L112 18 L106 36 L112 54 Z" fill="#B89352" fillOpacity="0.28" stroke="#B89352" strokeWidth="1.2" />
      <path d="M44 19 C50 10, 64 9, 72 19" stroke="#B89352" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M48 53 C54 61, 64 61, 70 53" stroke="#B89352" strokeWidth="1.1" strokeLinecap="round" />
      {/* Subtle scale arcs */}
      <path d="M46 28 C51 32, 51 40, 46 44 M58 26 C63 31, 63 41, 58 46 M70 28 C74 32, 74 40, 70 44" stroke="#B89352" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
      <circle cx="30" cy="33" r="2.2" fill="#D4B476" />
    </svg>
  );
}

/** Golden saffron pearl Arborio rice cluster with crimson saffron threads */
export function SaffronRiceArt({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="rice-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2C85B" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#CF8E28" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9A6010" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="grain-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF4CC" />
          <stop offset="55%" stopColor="#F1C352" />
          <stop offset="100%" stopColor="#C4831D" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="64" rx="48" ry="34" fill="url(#rice-glow)" />
      {[
        [44, 58, -18], [56, 48, 24], [70, 44, -8], [84, 49, 32], [96, 58, -22],
        [38, 70, 12], [52, 66, -26], [66, 62, 18], [80, 62, -14], [94, 68, 28],
        [48, 80, 8], [62, 76, -12], [76, 76, 20], [88, 80, -18],
        [60, 56, 42], [74, 52, -36], [56, 72, 34], [84, 72, -32], [70, 70, 4],
      ].map(([cx, cy, rot], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx="9.5"
          ry="5.2"
          transform={`rotate(${rot} ${cx} ${cy})`}
          fill="url(#grain-gold)"
          stroke="#9D6412"
          strokeWidth="0.65"
        />
      ))}
      {/* Crimson saffron threads */}
      <path d="M52 54 C60 48, 66 56, 76 50" stroke="#A61D17" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      <path d="M68 68 C78 62, 86 70, 96 64" stroke="#B8251C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M44 68 C52 64, 56 72, 64 68" stroke="#9B1B15" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
