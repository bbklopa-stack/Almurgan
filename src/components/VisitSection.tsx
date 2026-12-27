import { Calendar, Clock, MapPin, Phone } from 'lucide-react';
import { ASSETS, RESTAURANT_INFO } from '../data/menu';

interface VisitSectionProps {
  onOpenReservation: () => void;
}

export function VisitSection({ onOpenReservation }: VisitSectionProps) {
  return (
    <section
      id="visit"
      className="relative bg-[#0B2023] text-[#F7F4EE] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[500px] lg:min-h-[560px]">
        {/* Left Column (Leading in LTR): Abyssal Emerald Editorial Invite */}
        <div className="lg:col-span-5 relative z-10 emerald-wave-pattern px-6 sm:px-10 lg:px-14 py-16 sm:py-20 flex flex-col justify-center items-start text-left">
          <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#D4B476] mb-4">
            <span className="inline-flex w-6 h-6 items-center justify-center border border-[#B89352] font-display text-xs font-bold">
              M
            </span>
            <span>Visit {RESTAURANT_INFO.brand}</span>
          </div>

          <h2 className="font-display font-bold text-[clamp(2.8rem,5vw,4.25rem)] leading-[1.02] text-[#F7F4EE] text-balance">
            Pull up a seat.
          </h2>

          <ul className="mt-8 space-y-4 text-[15px] text-[#DCE5E6]">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D4B476] mt-1 shrink-0" />
              <span>{RESTAURANT_INFO.fullAddress}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#D4B476] mt-1 shrink-0" />
              <span>{RESTAURANT_INFO.hours}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D4B476] mt-1 shrink-0" />
              <span className="tabular-nums">{RESTAURANT_INFO.phone}</span>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 bg-[#8A672B] hover:bg-[#A07A37] active:scale-[0.98] text-[#F7F4EE] px-7 py-3.5 text-[15px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B476]"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve a table</span>
            </button>
          </div>
        </div>

        {/* Right Column: Candlelit Marble Oyster Bar Photo with Scalloped Seam */}
        <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full">
          <img
            src={ASSETS.diningSalon}
            alt="Murjan emerald marble seafood counter illuminated by candlelight"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B2023]/40 via-transparent to-transparent"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 44 600"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-[-1px] h-full w-10 z-10"
          >
            <path
              d="M0 0 H26 Q44 25 26 50 T26 100 T26 150 T26 200 T26 250 T26 300 T26 350 T26 400 T26 450 T26 500 T26 550 T26 600 H0 Z"
              fill="#0B2023"
            />
            <path
              d="M28 0 Q46 25 28 50 T28 100 T28 150 T28 200 T28 250 T28 300 T28 350 T28 400 T28 450 T28 500 T28 550 T28 600"
              fill="none"
              stroke="#B89352"
              strokeWidth="1.4"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
