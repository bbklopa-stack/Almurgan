interface BrandLogoProps {
  variant?: 'header' | 'footer';
  tone?: 'dark' | 'light';
}

/**
 * Luxury geometric pearl-and-coral emblem paired with a sculpted serif
 * wordmark for Murjan Seafood House.
 */
export function BrandLogo({ variant = 'header', tone = 'dark' }: BrandLogoProps) {
  const isLight = tone === 'light';
  const primaryText = isLight ? 'text-[#F7F4EE]' : 'text-[#0B2023]';
  const accentColor = isLight ? '#D4B476' : '#8A672B';
  const sealBg = isLight ? '#15363B' : '#0B2023';

  const emblem = (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-[4px] rotate-45 border border-[#B89352] shadow-sm transition-transform duration-300 group-hover:rotate-[50deg] ${
        variant === 'footer' ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-7 h-7 sm:w-8 sm:h-8'
      }`}
      style={{ backgroundColor: sealBg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="-rotate-45 w-[82%] h-[82%]" fill="none">
        <path
          d="M20 26 V13 M20 21 C15 19, 12 15, 11 11 M20 21 C25 19, 28 15, 29 11 M20 17 C16.5 15.5, 15 13, 15 9.5 M20 17 C23.5 15.5, 25 13, 25 9.5"
          stroke="#D4B476"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="20" cy="28" r="3" fill="#F7F4EE" stroke={accentColor} strokeWidth="0.6" />
        <path
          d="M9 31.5 C13 29.5, 17 33, 20 31.5 C23 30, 27 33.5, 31 31.5"
          stroke="#D4B476"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    </span>
  );

  if (variant === 'footer') {
    return (
      <div className="group inline-flex items-center gap-5">
        {emblem}
        <span className="flex flex-col items-start leading-none">
          <span
            className={`font-display font-bold text-[clamp(3.2rem,6vw,5rem)] leading-[0.9] tracking-[0.06em] uppercase ${primaryText} group-hover:text-[#8A672B] transition-colors`}
          >
            Murjan
          </span>
          <span className="mt-2.5 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.28em] text-[#8A672B] uppercase">
            <span className="inline-block w-6 h-[1px] bg-[#B89352]" aria-hidden="true" />
            <span>Seafood House</span>
            <span className="inline-block w-6 h-[1px] bg-[#B89352]" aria-hidden="true" />
          </span>
        </span>
      </div>
    );
  }

  return (
    <span className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {emblem}
      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-display font-bold text-[24px] sm:text-[26px] leading-none tracking-[0.08em] uppercase ${primaryText} group-hover:text-[#8A672B] transition-colors`}
        >
          Murjan
        </span>
        <span
          className="mt-0.5 text-[9px] font-semibold tracking-[0.26em] uppercase"
          style={{ color: accentColor }}
        >
          Seafood House
        </span>
      </span>
    </span>
  );
}
