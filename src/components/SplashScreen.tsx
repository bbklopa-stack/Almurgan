import { useEffect, useState } from 'react';
import { ASSETS } from '../data/menu';

interface SplashScreenProps {
  onFinish: () => void;
}

const BRAND_LETTERS = ['A', 'L', ' ', 'M', 'U', 'R', 'J', 'A', 'N'];

/**
 * Full-screen olive-green luxury opening veil featuring "AL MURJAN" in gold
 * revealed gracefully letter by letter over the coastal boat and golden moon horizon.
 */
export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdMs = prefersReduced ? 1500 : 5400;
    const exitDurationMs = 950;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      onFinish();
    }, holdMs + exitDurationMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onFinish, 550);
  };

  return (
    <div
      role="status"
      aria-label="Al Murjan Seafood House"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #475637 0%, #344128 48%, #222B1A 100%)',
      }}
    >
      {/* Subtle atmospheric fine grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(235, 214, 162, 0.35) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Same coastal boat & golden moon horizon scene as the footer */}
      <div className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[48vh] sm:h-[54vh] min-h-[260px]">
        <div
          aria-hidden="true"
          className="animate-moon-breathe absolute left-1/2 bottom-[28%] sm:bottom-[30%] w-44 h-44 sm:w-64 sm:h-64 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #F6E4B7 0%, #D9B773 48%, #9A7738 92%)',
            boxShadow:
              '0 0 90px rgba(212, 180, 118, 0.48), 0 0 180px rgba(212, 180, 118, 0.22)',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#1A2213]/85 via-[#2C3721]/30 to-transparent"
        />

        <img
          src={ASSETS.coastalWaves}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-full object-cover object-bottom mix-blend-multiply opacity-90"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#344128] via-[#344128]/55 to-transparent z-20"
        />
      </div>

      {/* Centered Golden English Wordmark — individual letter-by-letter animation */}
      <div className="relative z-30 flex flex-col items-center justify-center text-center px-6 -mt-20 sm:-mt-28">
        <div className="relative inline-block">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 rounded-full bg-[#D4B476]/22 blur-3xl"
          />

          <h1
            aria-label="AL MURJAN"
            className="relative font-display font-bold select-none flex items-center justify-center leading-none tracking-[0.16em] text-[clamp(2.8rem,9.5vw,6.8rem)] whitespace-nowrap"
          >
            {BRAND_LETTERS.map((char, index) => {
              if (char === ' ') {
                return (
                  <span key={index} aria-hidden="true" className="inline-block w-[0.45em]" />
                );
              }
              return (
                <span
                  key={index}
                  aria-hidden="true"
                  className="animate-latin-letter-in inline-block"
                  style={{
                    animationDelay: `${0.3 + index * 0.16}s`,
                    backgroundImage:
                      'linear-gradient(180deg, #FBF0CF 0%, #DFBE78 46%, #A67F36 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 8px 24px rgba(15, 22, 10, 0.55))',
                  }}
                >
                  {char}
                </span>
              );
            })}
          </h1>
        </div>

        <div
          aria-hidden="true"
          className="animate-splash-line-expand mt-5 h-[1px] w-44 sm:w-56 bg-gradient-to-r from-transparent via-[#DFBE78] to-transparent origin-center"
        />

        <p className="animate-splash-sub-rise mt-3.5 text-[11px] sm:text-xs font-semibold uppercase text-[#EAD5A1] tracking-[0.34em]">
          Luxury Seafood House
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 z-40 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAD5A1]/80 hover:text-[#FBF0CF] border-b border-[#EAD5A1]/35 hover:border-[#FBF0CF] pb-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B476]"
      >
        Skip
      </button>
    </div>
  );
}
