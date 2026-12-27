import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { SIGNATURE_DISHES, formatPrice } from '../data/menu';

interface HouseFavouritesProps {
  onAddDish: (dishId: string, options?: { sourceEl?: HTMLElement | null }) => void;
  onInspectDish: (dishId: string) => void;
  recentlyAddedId: string | null;
}

export function HouseFavourites({
  onAddDish,
  onInspectDish,
  recentlyAddedId,
}: HouseFavouritesProps) {
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const [motionValues, setMotionValues] = useState<Array<{ rotate: number; y: number }>>(
    SIGNATURE_DISHES.map(() => ({ rotate: 0, y: 0 }))
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateTransforms = () => {
      const vh = window.innerHeight || 800;
      const next = SIGNATURE_DISHES.map((_, idx) => {
        const el = rowRefs.current[idx];
        if (!el) return { rotate: 0, y: 0 };
        const rect = el.getBoundingClientRect();
        const progress = (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh * 0.9);
        const clamped = Math.max(-1.2, Math.min(1.2, progress));
        const direction = idx % 2 === 0 ? 1 : -1;
        return {
          rotate: clamped * 26 * direction,
          y: clamped * -18,
        };
      });
      setMotionValues(next);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateTransforms();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="menu"
      className="relative bg-[#F7F4EE] paper-grain text-[#132224] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-20 pb-10 sm:pt-24 sm:pb-14 text-center">
        <h2 className="font-display font-bold text-[clamp(2.6rem,5.2vw,4.2rem)] text-[#0B2023] leading-[1.05]">
          House favourites
        </h2>
        <p className="mt-3 text-base text-[#4F6264] max-w-xl mx-auto">
          Three signature coastal bowls, from silky and bright to deep and rich — click any plate to explore its profile
        </p>
      </div>

      <div className="border-t border-[#D9D0C1]">
        {SIGNATURE_DISHES.map((dish, index) => {
          const isImageRight = index % 2 === 0;
          const isAdded = recentlyAddedId === dish.id;
          const motion = motionValues[index] ?? { rotate: 0, y: 0 };

          return (
            <article
              key={dish.id}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className="relative border-b border-[#D9D0C1] overflow-hidden"
            >
              <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Copy column */}
                <div
                  className={`md:col-span-6 flex flex-col items-start text-left ${
                    isImageRight ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#8A672B] mb-2">
                    <span className="tabular-nums font-bold">{dish.number}</span>
                    <span aria-hidden="true" className="text-[#B89352]">/</span>
                    <span>{dish.category}</span>
                    <span aria-hidden="true" className="text-[#B89352]">·</span>
                    <span className="text-[#4F6264] tabular-nums">{dish.prepMinutes} min</span>
                  </div>

                  <h3 className="font-display font-bold text-[clamp(2.5rem,4.7vw,3.9rem)] leading-[1.02] text-[#0B2023]">
                    {dish.name}
                  </h3>

                  <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#405355] max-w-md">
                    {dish.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
                    <span className="text-xl sm:text-2xl font-bold text-[#0B2023] tabular-nums">
                      {formatPrice(dish.price)}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => onAddDish(dish.id, { sourceEl: e.currentTarget })}
                      className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] ${
                        isAdded
                          ? 'bg-[#8A672B] text-[#F7F4EE]'
                          : 'bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] active:scale-[0.98]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2.5} />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-[#D4B476]" strokeWidth={2.2} />
                          <span>Add to bag</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectDish(dish.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F6264] hover:text-[#0B2023] border-b border-transparent hover:border-[#8A672B] py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-4 h-4 text-[#8A672B]" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>

                {/* Image column */}
                <div
                  className={`md:col-span-6 flex justify-center ${
                    isImageRight
                      ? 'md:order-2 md:justify-end'
                      : 'md:order-1 md:justify-start'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectDish(dish.id)}
                    aria-label={`Inspect ${dish.name}`}
                    className={`group relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[400px] lg:h-[400px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-full will-change-transform ${
                      isImageRight ? 'lg:-mr-16' : 'lg:-ml-16'
                    }`}
                    style={{
                      transform: `translate3d(0, ${motion.y}px, 0)`,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-4 rounded-full bg-[#0B2023]/18 blur-2xl translate-y-5 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_24px_54px_-14px_rgba(11,32,35,0.34)] ring-2 ring-[#B89352]/35 bg-[#EFEAE0] transition-transform duration-300 ease-out group-hover:scale-[1.035]">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover will-change-transform ${dish.cropScale}`}
                        style={{
                          objectPosition: dish.objectPosition || 'center center',
                          transform: `rotate(${motion.rotate}deg)`,
                        }}
                      />

                      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <span className="inline-flex items-center gap-1.5 bg-[#0B2023]/88 text-[#F7F4EE] border border-[#D4B476]/60 px-4 py-1.5 text-xs font-medium backdrop-blur-sm">
                          <Eye className="w-3.5 h-3.5 text-[#D4B476]" />
                          <span>Quick view</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
