import { ASSETS, RESTAURANT_INFO } from '../data/menu';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="relative bg-[#F7F4EE] paper-grain text-[#132224] overflow-hidden pt-16 sm:pt-20">
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pb-36 sm:pb-48 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-6 text-left">
          <a
            href="#home"
            aria-label={RESTAURANT_INFO.brand}
            className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-sm"
          >
            <BrandLogo variant="footer" tone="dark" />
          </a>

          <p className="mt-4 text-[15px] text-[#4F6264] max-w-sm leading-relaxed">
            Coastal fine dining prepared daily from the freshest catch, infused with Persian saffron, cultured butter, and bright citrus notes.
          </p>
        </div>

        <div className="md:col-span-6 grid grid-cols-2 gap-8 md:justify-items-end md:pt-8 text-left">
          <div>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A672B] mb-4">
              Explore
            </h3>
            <ul className="space-y-3 text-[15px] font-medium text-[#0B2023]">
              <li>
                <a href="#anatomy" className="hover:text-[#8A672B] transition-colors">
                  Ingredients
                </a>
              </li>
              <li>
                <a href="#builder" className="hover:text-[#8A672B] transition-colors">
                  Build a bowl
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#8A672B] transition-colors">
                  House menu
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#8A672B] transition-colors">
                  Visit us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A672B] mb-4">
              Find us
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#304547]">
              <li>{RESTAURANT_INFO.district}, {RESTAURANT_INFO.city}</li>
              <li>Open every day</li>
              <li className="tabular-nums">1:00 PM – 12:30 AM</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none relative w-full h-40 sm:h-52 -mt-32 sm:-mt-40">
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-10 sm:bottom-14 w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-[#D4B476] via-[#B89352] to-[#8A672B] opacity-90 shadow-[0_0_60px_rgba(184,147,82,0.3)]"
        />

        <img
          src={ASSETS.coastalWaves}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-full object-cover object-bottom mix-blend-multiply opacity-95"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F7F4EE] to-transparent z-20"
        />
      </div>

      <div className="bg-[#0B2023] text-[#C8D5D6] py-4 px-5 sm:px-8 text-xs">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} {RESTAURANT_INFO.brand} Seafood House. All rights reserved.</span>
          <span className="text-[#D4B476]">{RESTAURANT_INFO.district} · {RESTAURANT_INFO.city}</span>
        </div>
      </div>
    </footer>
  );
}
