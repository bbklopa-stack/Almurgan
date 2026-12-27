import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  bagCount: number;
  bagPulse: boolean;
  onOpenBag: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'anatomy', label: 'Ingredients', href: '#anatomy' },
  { id: 'builder', label: 'Build a Bowl', href: '#builder' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'visit', label: 'Visit Us', href: '#visit' },
];

export function Header({ bagCount, bagPulse, onOpenBag, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (total <= 0) {
          setScrollProgress(0);
        } else {
          setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#D9D0C1]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo mark & serif wordmark */}
        <a
          href="#home"
          aria-label={RESTAURANT_INFO.brand}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-sm shrink-0"
        >
          <BrandLogo variant="header" tone="dark" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#4F6264]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded-sm ${
                  isActive
                    ? 'text-[#0B2023] font-semibold'
                    : 'hover:text-[#0B2023]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#8A672B] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="murjan-bag-btn"
            type="button"
            onClick={onOpenBag}
            aria-label={`Open bag (${bagCount})`}
            className={`inline-flex items-center gap-2.5 bg-[#0B2023] text-[#F7F4EE] hover:bg-[#15363B] active:scale-[0.98] transition-all duration-150 px-4 sm:px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE] ${
              bagPulse ? 'animate-bag-bump' : ''
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-[#D4B476]" strokeWidth={1.75} />
            <span>Bag</span>
            <span className="tabular-nums text-[#D4B476] font-semibold">
              ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B2023] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8A672B] via-[#D4B476] to-[#B89352] origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D9D0C1] bg-[#F7F4EE] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 px-2 text-base font-medium border-b border-[#EFEAE0] last:border-none transition-colors ${
                activeSection === link.id ? 'text-[#8A672B]' : 'text-[#132224]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
