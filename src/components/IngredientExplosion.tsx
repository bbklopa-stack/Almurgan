import { useEffect, useRef, useState } from 'react';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { ASSETS, ToppingId } from '../data/menu';
import { SaffronRiceArt, ToppingArt } from './ToppingArt';

interface IngredientBubble {
  id: 'rice' | ToppingId;
  name: string;
  line: string;
  x: number;
  y: number;
  delay: number;
  floatDir: 'up' | 'down';
}

const BUBBLES: IngredientBubble[] = [
  {
    id: 'rice',
    name: 'Saffron Arborio Rice',
    line: 'Pearl grains infused with lobster bisque and Persian saffron.',
    x: 50,
    y: 22,
    delay: 0,
    floatDir: 'up',
  },
  {
    id: 'lobster',
    name: 'Poached Lobster Tail',
    line: 'Tender tail slowly bathed in golden cultured butter.',
    x: 18,
    y: 34,
    delay: 90,
    floatDir: 'down',
  },
  {
    id: 'octopus',
    name: 'Charred Octopus',
    line: 'Slow-braised then flame-kissed for a gentle smoky depth.',
    x: 82,
    y: 34,
    delay: 140,
    floatDir: 'down',
  },
  {
    id: 'scallop',
    name: 'Seared Sea Scallops',
    line: 'Golden caramelized crust preserving a silky sweet center.',
    x: 18,
    y: 66,
    delay: 190,
    floatDir: 'up',
  },
  {
    id: 'prawns',
    name: 'Grilled King Prawns',
    line: 'Marinated in roasted garlic herb oil over open embers.',
    x: 82,
    y: 66,
    delay: 240,
    floatDir: 'up',
  },
  {
    id: 'caviar',
    name: 'Ossetra Caviar',
    line: 'Delicate briny pearls adding luminous depth to every bite.',
    x: 35,
    y: 82,
    delay: 290,
    floatDir: 'down',
  },
  {
    id: 'yuzu',
    name: 'Yuzu Pearls & Dill',
    line: 'Bright citrus bursts balancing the velvety saffron broth.',
    x: 65,
    y: 82,
    delay: 340,
    floatDir: 'up',
  },
];

type StageState = 'assembled' | 'dropped';

export function IngredientExplosion() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [stage, setStage] = useState<StageState>('assembled');
  const [hasAutoPlayed, setHasAutoPlayed] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAutoPlayed) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAutoPlayed(true);
          window.setTimeout(() => {
            setStage('dropped');
            setRippleKey((k) => k + 1);
          }, 720);
          observer.disconnect();
        }
      },
      { threshold: 0.42 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAutoPlayed]);

  const handleDrop = () => {
    setStage('dropped');
    setRippleKey((k) => k + 1);
  };

  const handleReassemble = () => {
    setActiveId(null);
    setStage('assembled');
  };

  const isDropped = stage === 'dropped';

  return (
    <section
      id="anatomy"
      ref={sectionRef}
      className="relative bg-[#0E262A] emerald-wave-pattern text-[#F7F4EE] overflow-hidden border-t border-[#B89352]/25"
    >
      {/* Top scalloped wave border transitioning smoothly from Alabaster Hero */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-[#0E262A]">
        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 block"
        >
          <path
            d="M0 0 H1440 V26 Q1380 50 1320 26 T1200 26 T1080 26 T960 26 T840 26 T720 26 T600 26 T480 26 T360 26 T240 26 T120 26 T0 26 Z"
            fill="#F7F4EE"
          />
          <path
            d="M0 28 Q60 52 120 28 T240 28 T360 28 T480 28 T600 28 T720 28 T840 28 T960 28 T1080 28 T1200 28 T1320 28 T1440 28"
            fill="none"
            stroke="#B89352"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(184,147,82,0.16)_0%,rgba(11,32,35,0)_58%)]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-[13px] font-medium text-[#D4B476] tracking-[0.14em] uppercase mb-2">
            Signature Dish Anatomy
          </p>
          <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,4.1rem)] leading-[1.04] text-[#F7F4EE] text-balance">
            Every ingredient tells its story
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C8D5D6]">
            {isDropped
              ? 'Hover any floating pearl bubble to inspect the coastal elements behind our Saffron Lobster bowl'
              : 'Watch the plate drop away as every fresh ingredient bursts into floating glass bubbles'}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            {isDropped ? (
              <button
                type="button"
                onClick={handleReassemble}
                className="inline-flex items-center gap-2 border border-[#D4B476]/80 bg-[#0B2023]/70 hover:bg-[#B89352]/20 text-[#F7F4EE] px-6 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 text-[#D4B476]" />
                <span>Reassemble plate</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDrop}
                className="inline-flex items-center gap-2 bg-[#8A672B] hover:bg-[#A07A37] text-[#F7F4EE] px-7 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <ArrowDown className="w-4 h-4" />
                <span>Drop the plate</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Interactive Drop & Floating Bubble Constellation */}
        <div className="hidden lg:block relative mt-10 h-[620px] w-full max-w-[1160px] mx-auto select-none">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B89352]/25 transition-all duration-700 ${
              isDropped ? 'w-[560px] h-[560px] opacity-100' : 'w-[340px] h-[340px] opacity-50'
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B89352]/18 transition-all duration-700 ${
              isDropped ? 'w-[760px] h-[470px] opacity-85' : 'w-[280px] h-[280px] opacity-40'
            }`}
          />

          {rippleKey > 0 && isDropped && (
            <div
              key={rippleKey}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] rounded-full border-2 border-[#D4B476]/80 animate-rim-ripple"
            />
          )}

          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-700 ${
              isDropped ? 'opacity-50' : 'opacity-0'
            }`}
          >
            {BUBBLES.map((bubble) => (
              <line
                key={bubble.id}
                x1="50"
                y1="52"
                x2={bubble.x}
                y2={bubble.y}
                stroke={activeId === bubble.id ? '#F3E2BA' : '#B89352'}
                strokeWidth={activeId === bubble.id ? '0.35' : '0.2'}
                strokeDasharray="1.2 1.2"
              />
            ))}
          </svg>

          <div
            style={{
              transform: isDropped
                ? 'translate(-50%, 158px) scale(0.46) rotate(16deg)'
                : 'translate(-50%, -50%) scale(1) rotate(0deg)',
              opacity: isDropped ? 0.28 : 1,
              transition:
                'transform 0.95s cubic-bezier(0.32, 0.04, 0.22, 1), opacity 0.8s ease-out',
            }}
            className="absolute left-1/2 top-1/2 z-10 w-[330px] h-[330px] cursor-pointer"
            onClick={() => (isDropped ? handleReassemble() : handleDrop())}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (isDropped) handleReassemble();
                else handleDrop();
              }
            }}
            aria-label={isDropped ? 'Reassemble plate' : 'Drop plate to reveal ingredients'}
          >
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-black/45 blur-2xl translate-y-6"
            />
            <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[#D4B476]/65 shadow-[0_32px_70px_rgba(0,0,0,0.5)] bg-[#0B2023]">
              <img
                src={ASSETS.lobsterSaffron}
                alt="Saffron Lobster bowl with all ingredients"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover scale-[1.34] ${
                  !isDropped ? 'animate-dish-slow-orbit' : ''
                }`}
              />
            </div>
            {!isDropped && (
              <div className="pointer-events-none absolute -bottom-11 inset-x-0 text-center">
                <span className="text-xs font-medium text-[#D4B476]">
                  Click the plate to drop it
                </span>
              </div>
            )}
          </div>

          {BUBBLES.map((bubble) => {
            const isHovered = activeId === bubble.id;
            return (
              <div
                key={bubble.id}
                onMouseEnter={() => setActiveId(bubble.id)}
                onMouseLeave={() => setActiveId(null)}
                style={{
                  left: isDropped ? `${bubble.x}%` : '50%',
                  top: isDropped ? `${bubble.y}%` : '50%',
                  opacity: isDropped ? 1 : 0,
                  transform: isDropped
                    ? `translate(-50%, -50%) scale(${isHovered ? 1.07 : 1})`
                    : 'translate(-50%, -50%) scale(0.28)',
                  transition: `left 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${bubble.delay}ms, top 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${bubble.delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${isDropped ? 0 : bubble.delay}ms, opacity 0.45s ease-out ${bubble.delay}ms`,
                  zIndex: isHovered ? 30 : 20,
                }}
                className="absolute w-[274px]"
              >
                <div
                  className={
                    isDropped && !isHovered
                      ? bubble.floatDir === 'up'
                        ? 'animate-gentle-drift'
                        : 'animate-gentle-drift-reverse'
                      : ''
                  }
                >
                  <div
                    className={`relative rounded-[28px] px-4 py-3.5 backdrop-blur-md border transition-colors duration-200 flex items-center gap-3.5 shadow-[0_20px_44px_rgba(0,0,0,0.34)] ${
                      isHovered
                        ? 'bg-[#173B40]/95 border-[#D4B476]'
                        : 'bg-[#F7F4EE]/[0.1] border-[#D4B476]/45'
                    }`}
                  >
                    <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-[#F7F4EE] via-[#EFEAE0] to-[#DFD4BF] ring-2 ring-[#D4B476]/70 shadow-inner flex items-center justify-center p-1.5">
                      {bubble.id === 'rice' ? (
                        <SaffronRiceArt />
                      ) : (
                        <ToppingArt id={bubble.id} />
                      )}
                    </div>

                    <div className="text-left min-w-0">
                      <h3 className="font-display text-[19px] font-bold text-[#F7F4EE] leading-tight">
                        {bubble.name}
                      </h3>
                      <p className="mt-0.5 text-[12px] leading-snug text-[#D6E1E2]">
                        {bubble.line}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Responsive Drop + Floating Bubble Grid */}
        <div className="lg:hidden mt-8 flex flex-col items-center">
          <button
            type="button"
            onClick={() => (isDropped ? handleReassemble() : handleDrop())}
            className="relative w-52 h-52 sm:w-60 sm:h-60 cursor-pointer transition-all duration-700"
            style={{
              transform: isDropped
                ? 'translateY(14px) scale(0.76) rotate(12deg)'
                : 'translateY(0) scale(1) rotate(0deg)',
              opacity: isDropped ? 0.55 : 1,
            }}
          >
            <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-[#D4B476]/65 shadow-[0_22px_48px_rgba(0,0,0,0.45)] bg-[#0B2023]">
              <img
                src={ASSETS.lobsterSaffron}
                alt="Saffron Lobster bowl"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.34]"
              />
            </div>
          </button>

          <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {BUBBLES.map((bubble) => (
              <div
                key={bubble.id}
                style={{
                  opacity: isDropped ? 1 : 0.25,
                  transform: isDropped ? 'translateY(0) scale(1)' : 'translateY(-16px) scale(0.94)',
                  transition: `opacity 0.5s ease-out ${bubble.delay}ms, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${bubble.delay}ms`,
                }}
                className="rounded-[24px] px-4 py-3.5 bg-[#F7F4EE]/[0.09] backdrop-blur-md border border-[#D4B476]/45 flex items-center gap-3.5 text-left"
              >
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#F7F4EE] ring-2 ring-[#D4B476]/65 flex items-center justify-center p-1.5">
                  {bubble.id === 'rice' ? (
                    <SaffronRiceArt />
                  ) : (
                    <ToppingArt id={bubble.id} />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#F7F4EE] leading-snug">
                    {bubble.name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#D6E1E2]">
                    {bubble.line}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
