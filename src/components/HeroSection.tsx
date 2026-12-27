import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { ASSETS, RESTAURANT_INFO, SIGNATURE_DISHES, formatPrice } from '../data/menu';
import { MurjanCrest } from './ToppingArt';

interface HeroSectionProps {
  onAddDish: (dishId: string, options?: { sourceEl?: HTMLElement | null }) => void;
  onInspectDish: (dishId: string) => void;
}

export function HeroSection({ onAddDish, onInspectDish }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SIGNATURE_DISHES.length);
      setCycleKey((k) => k + 1);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const dish = SIGNATURE_DISHES[activeIndex];

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setCycleKey((k) => k + 1);
  };

  const handleNext = () => selectSlide((activeIndex + 1) % SIGNATURE_DISHES.length);
  const handlePrev = () =>
    selectSlide((activeIndex - 1 + SIGNATURE_DISHES.length) % SIGNATURE_DISHES.length);

  const handlePlatePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handlePlatePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#F7F4EE] paper-grain overflow-hidden min-h-[calc(100svh-4rem)] sm:min-h-[680px] flex flex-col justify-between"
    >
      {/* Horizon coastal illustration blending smoothly into the alabaster sky */}
      <div className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[56%] sm:h-[62%] z-0">
        <img
          src={ASSETS.coastalWaves}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 sm:h-44 bg-gradient-to-b from-[#F7F4EE] via-[#F7F4EE]/75 to-transparent"
        />
      </div>

      {/* Main editorial split */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center my-auto">
        {/* Leading column (Left in LTR): Monumental editorial typography */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Quiet unboxed metadata kicker */}
          <div className="flex items-center gap-3 text-[13px] font-medium text-[#4F6264] mb-5 sm:mb-7">
            <span className="inline-flex w-7 h-7 rounded-[2px] border border-[#8A672B] bg-[#0B2023] text-[#D4B476] font-display text-sm font-bold leading-none items-center justify-center">
              M
            </span>
            <span className="tracking-wide text-[#8A672B] font-semibold">Mediterranean Catch</span>
            <span aria-hidden="true" className="text-[#B89352]">/</span>
            <span>{RESTAURANT_INFO.city}</span>
          </div>

          {/* Cycling luxury Cormorant Garamond headline */}
          <div key={dish.id} className="animate-text-rise">
            <h1 className="font-display font-bold text-[#0B2023] text-[clamp(3.6rem,7.6vw,6.5rem)] leading-[0.92] tracking-[-0.02em] text-balance">
              <span className="block">{dish.titleLineOne}</span>
              <span className="block italic text-[#8A672B] mt-0.5">{dish.titleLineTwo}</span>
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#304547] max-w-md leading-relaxed font-normal">
              {dish.subtitle}
            </p>
          </div>

          {/* Primary action row */}
          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#builder"
              className="inline-flex items-center gap-2.5 bg-[#0B2023] text-[#F7F4EE] hover:bg-[#15363B] active:scale-[0.98] transition-all duration-150 px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
            >
              <span>Build a bowl</span>
              <ArrowDownRight className="w-4 h-4 text-[#D4B476]" />
            </a>

            <button
              type="button"
              onClick={(e) => onAddDish(dish.id, { sourceEl: e.currentTarget })}
              className="inline-flex items-center gap-2 py-2.5 text-[15px] font-semibold text-[#0B2023] border-b border-[#8A672B] hover:text-[#8A672B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Order this dish</span>
              <span className="tabular-nums text-[#8A672B]">· {formatPrice(dish.price)}</span>
            </button>
          </div>

          {/* Editorial slide selector with animated progress hairline & arrow controls */}
          <div className="mt-10 sm:mt-12 flex items-center gap-5 border-t border-[#D9D0C1]/90 pt-4 w-full max-w-lg bg-[#F7F4EE]/55 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none">
            <div
              className="flex items-center gap-5 sm:gap-6 flex-1 min-w-0"
              role="tablist"
              aria-label="Featured dishes"
            >
              {SIGNATURE_DISHES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectSlide(idx)}
                    className={`group relative flex flex-col items-start text-left cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-sm px-0.5 py-0.5 ${
                      isActive ? 'text-[#0B2023]' : 'text-[#5A6D6F] hover:text-[#0B2023]'
                    }`}
                  >
                    <span className="text-[11px] font-semibold tabular-nums text-[#8A672B]">
                      {item.number}
                    </span>
                    <span className="text-[13px] font-medium mt-0.5 pb-1.5">
                      {item.name}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D9D0C1]/70 overflow-hidden">
                      {isActive && (
                        <span
                          key={cycleKey}
                          className={`block h-full w-full bg-[#8A672B] animate-progress-sweep ${
                            isPaused ? 'paused-anim' : ''
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dish"
                className="w-8 h-8 border border-[#D9D0C1] hover:border-[#8A672B] text-[#0B2023] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next dish"
                className="w-8 h-8 border border-[#D9D0C1] hover:border-[#8A672B] text-[#0B2023] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Trailing column (Right in LTR): Living Floating & Tiltable Circular Seafood Bowl */}
        <div
          className="lg:col-span-6 flex items-center justify-center lg:justify-end relative"
          style={{ perspective: '1000px' }}
        >
          <div
            onPointerMove={handlePlatePointerMove}
            onPointerLeave={handlePlatePointerLeave}
            onClick={() => onInspectDish(dish.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onInspectDish(dish.id);
              }
            }}
            aria-label={`Inspect ${dish.name}`}
            className="group relative w-[300px] h-[300px] sm:w-[410px] sm:h-[410px] lg:w-[465px] lg:h-[465px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-full"
          >
            {/* Delicate floating warm aroma wisps */}
            <div aria-hidden="true" className="pointer-events-none absolute -top-6 inset-x-1/4 h-16 flex justify-center gap-6 z-0">
              <span className="w-5 h-12 rounded-full bg-white/40 blur-md animate-steam-rise" />
              <span className="w-6 h-14 rounded-full bg-white/35 blur-md animate-steam-rise [animation-delay:1.4s]" />
              <span className="w-4 h-10 rounded-full bg-white/35 blur-md animate-steam-rise [animation-delay:2.6s]" />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-full bg-[#0B2023]/22 blur-2xl translate-y-6 transition-transform duration-300 group-hover:scale-105"
            />

            <div className={`w-full h-full ${tilt.hovering ? '' : 'animate-dish-float'}`}>
              <div
                key={dish.id}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className="animate-bowl-enter relative w-full h-full rounded-full overflow-hidden shadow-[0_28px_60px_-15px_rgba(11,32,35,0.44)] ring-2 ring-[#B89352]/45 bg-[#EFEAE0] transition-transform duration-200 ease-out"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover animate-dish-slow-orbit ${
                    isPaused && tilt.hovering ? 'paused-anim' : ''
                  } ${dish.cropScale}`}
                  style={{ objectPosition: dish.objectPosition || 'center center' }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
                  style={{
                    opacity: tilt.hovering ? 0.32 : 0,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,250,235,0.95) 0%, rgba(255,250,235,0) 58%)`,
                  }}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="inline-flex items-center gap-1.5 bg-[#0B2023]/88 text-[#F7F4EE] border border-[#D4B476]/60 px-4 py-1.5 text-xs font-medium backdrop-blur-sm">
                    <Eye className="w-3.5 h-3.5 text-[#D4B476]" />
                    <span>View details</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Embossed antique-gold culinary stamp seal anchored cleanly on lower-left edge */}
            <div
              className="animate-seal-sway pointer-events-none absolute -bottom-3 -left-2 sm:bottom-5 sm:-left-7 w-24 h-24 sm:w-[118px] sm:h-[118px] rounded-full bg-[#F7F4EE] border-2 border-[#B89352] shadow-[0_12px_28px_rgba(11,32,35,0.22)] flex flex-col items-center justify-center text-[#0B2023] select-none"
              aria-label="Fresh daily catch"
            >
              <div className="w-[84%] h-[84%] rounded-full border border-dashed border-[#B89352]/70 flex flex-col items-center justify-center gap-0.5 px-1 text-center">
                <MurjanCrest className="w-7 h-7 sm:w-8 sm:h-8 text-[#8A672B]" />
                <span className="font-display text-xs sm:text-[13px] font-bold tracking-[0.08em] leading-none text-[#0B2023] uppercase">
                  Murjan
                </span>
                <span className="text-[9px] font-semibold tracking-wider text-[#8A672B] uppercase leading-tight">
                  Daily Catch
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
