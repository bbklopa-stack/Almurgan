import { useEffect, useState } from 'react';
import { Check, MonitorPlay } from 'lucide-react';
import {
  BUILDER_BASE,
  CartItem,
  SIGNATURE_DISHES,
  TOPPINGS,
  ToppingId,
  formatExtrasCount,
} from './data/menu';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IngredientExplosion } from './components/IngredientExplosion';
import { DishBuilder } from './components/DishBuilder';
import { OrderTicketModal } from './components/OrderTicketModal';
import { HouseFavourites } from './components/HouseFavourites';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ReservationModal } from './components/ReservationModal';
import { DishDetailModal } from './components/DishDetailModal';
import { SplashScreen } from './components/SplashScreen';
import { ShowcaseReel } from './components/ShowcaseReel';

const STORAGE_KEY = 'murjan_cart_v1';

interface FlyingToken {
  id: number;
  image: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  active: boolean;
}

function loadInitialCart(): CartItem[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const isEmbed =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('embed') === '1';

  const [viewMode, setViewMode] = useState<'reel' | 'site'>(isEmbed ? 'site' : 'reel');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [inspectedDishId, setInspectedDishId] = useState<string | null>(null);
  const [ticketState, setTicketState] = useState<{ open: boolean; toppingIds: ToppingId[] }>({
    open: false,
    toppingIds: [],
  });
  const [activeSection, setActiveSection] = useState('home');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [bagPulse, setBagPulse] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [flyingTokens, setFlyingTokens] = useState<FlyingToken[]>([]);

  // Lock page scrolling while the intro splash screen is visible
  useEffect(() => {
    if (!showSplash) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showSplash]);

  // Persist cart locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  // Track active navigation link on scroll
  useEffect(() => {
    const sections = ['home', 'anatomy', 'builder', 'menu', 'visit'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5], rootMargin: '-12% 0px -30% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close overlays on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTicketState((prev) => ({ ...prev, open: false }));
        setIsBagOpen(false);
        setIsReservationOpen(false);
        setInspectedDishId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerBagPulse = () => {
    setBagPulse(false);
    requestAnimationFrame(() => {
      setBagPulse(true);
      window.setTimeout(() => setBagPulse(false), 420);
    });
  };

  // Launch a graceful miniature dish flying into the Bag button
  const launchFlyingDish = (image: string, sourceEl?: HTMLElement | null) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sourceEl) {
      triggerBagPulse();
      return;
    }

    const bagBtn = document.getElementById('murjan-bag-btn');
    if (!bagBtn) {
      triggerBagPulse();
      return;
    }

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = bagBtn.getBoundingClientRect();
    const id = Date.now() + Math.floor(Math.random() * 1000);

    const token: FlyingToken = {
      id,
      image,
      startX: srcRect.left + srcRect.width / 2,
      startY: srcRect.top + srcRect.height / 2,
      endX: dstRect.left + dstRect.width / 2,
      endY: dstRect.top + dstRect.height / 2,
      active: false,
    };

    setFlyingTokens((prev) => [...prev, token]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingTokens((prev) =>
          prev.map((item) => (item.id === id ? { ...item, active: true } : item))
        );
      });
    });

    window.setTimeout(() => {
      setFlyingTokens((prev) => prev.filter((item) => item.id !== id));
      triggerBagPulse();
    }, 620);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddSignatureDish = (
    dishId: string,
    options?: { servingLabel?: string; unitPrice?: number; sourceEl?: HTMLElement | null }
  ) => {
    const dish = SIGNATURE_DISHES.find((d) => d.id === dishId);
    if (!dish) return;

    const unitPrice = options?.unitPrice ?? dish.price;
    const servingLabel = options?.servingLabel ?? dish.category;
    const cartKey = options?.unitPrice && options.unitPrice !== dish.price ? `${dish.id}-sharing` : dish.id;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId: cartKey,
          name: dish.name,
          subtitle: servingLabel,
          price: unitPrice,
          quantity: 1,
          image: dish.image,
          cropScale: dish.cropScale,
        },
      ];
    });

    launchFlyingDish(dish.image, options?.sourceEl);
    setRecentlyAddedId(dish.id);
    showToast(`Added "${dish.name}" to your bag`);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === dish.id ? null : curr));
    }, 1500);
  };

  const handleAddTopping = (id: ToppingId) => {
    setSelectedToppings((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleTopping = (id: ToppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCommitCustomDish = () => {
    const snapshot = [...selectedToppings];
    const resolvedToppings = snapshot
      .map((id) => TOPPINGS.find((t) => t.id === id))
      .filter((t): t is (typeof TOPPINGS)[number] => Boolean(t))
      .map((t) => ({ id: t.id, name: t.name, price: t.price }));

    const totalPrice =
      BUILDER_BASE.price + resolvedToppings.reduce((sum, item) => sum + item.price, 0);

    const customKey = `custom-${[...snapshot].sort().join('-') || 'base'}`;

    const subtitle =
      resolvedToppings.length === 0
        ? BUILDER_BASE.shortLabel
        : `${BUILDER_BASE.shortLabel} · ${formatExtrasCount(resolvedToppings.length)}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === customKey);
      if (existing) {
        return prev.map((item) =>
          item.cartId === customKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId: customKey,
          name: 'Custom Saffron',
          subtitle,
          price: totalPrice,
          quantity: 1,
          image: BUILDER_BASE.image,
          cropScale: BUILDER_BASE.cropScale,
          isCustom: true,
          toppings: resolvedToppings,
        },
      ];
    });

    triggerBagPulse();
    setTicketState({ open: true, toppingIds: snapshot });
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const inspectedDish = SIGNATURE_DISHES.find((d) => d.id === inspectedDishId) ?? null;

  if (!isEmbed && viewMode === 'reel') {
    return <ShowcaseReel onOpenFullSite={() => setViewMode('site')} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#132224]">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Header
        bagCount={bagCount}
        bagPulse={bagPulse}
        onOpenBag={() => setIsBagOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          onAddDish={handleAddSignatureDish}
          onInspectDish={(id) => setInspectedDishId(id)}
        />

        <IngredientExplosion />

        <DishBuilder
          selectedIds={selectedToppings}
          onAddTopping={handleAddTopping}
          onToggleTopping={handleToggleTopping}
          onReset={() => setSelectedToppings([])}
          onCommitCustomDish={handleCommitCustomDish}
        />

        <HouseFavourites
          onAddDish={handleAddSignatureDish}
          onInspectDish={(id) => setInspectedDishId(id)}
          recentlyAddedId={recentlyAddedId}
        />

        <VisitSection onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      <Footer />

      {/* Flying miniature dishes arcing smoothly into the Bag button */}
      {flyingTokens.map((token) => (
        <div
          key={token.id}
          aria-hidden="true"
          style={{
            left: 0,
            top: 0,
            transform: token.active
              ? `translate3d(${token.endX - 26}px, ${token.endY - 26}px, 0) scale(0.35) rotate(180deg)`
              : `translate3d(${token.startX - 26}px, ${token.startY - 26}px, 0) scale(1) rotate(0deg)`,
            opacity: token.active ? 0.2 : 1,
            transition:
              'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out',
          }}
          className="fixed z-50 pointer-events-none w-13 h-13 rounded-full overflow-hidden ring-2 ring-[#D4B476] shadow-2xl bg-[#0B2023]"
        >
          <img
            src={token.image}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-125"
          />
        </div>
      ))}

      {/* Quick-View editorial dish detail modal */}
      <DishDetailModal
        dish={inspectedDish}
        onClose={() => setInspectedDishId(null)}
        onAddDish={handleAddSignatureDish}
      />

      {/* Perforated two-part receipt modal after building a custom dish */}
      <OrderTicketModal
        isOpen={ticketState.open}
        toppingIds={ticketState.toppingIds}
        onClose={() => setTicketState((prev) => ({ ...prev, open: false }))}
        onViewMenu={() => {
          setTicketState((prev) => ({ ...prev, open: false }));
          document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenBag={() => {
          setTicketState((prev) => ({ ...prev, open: false }));
          setIsBagOpen(true);
        }}
      />

      {/* Slide-over shopping bag drawer */}
      <CartDrawer
        isOpen={isBagOpen}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {/* Table reservation modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Subtle transient feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 bg-[#0B2023] text-[#F7F4EE] border border-[#B89352]/70 px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm font-medium animate-text-rise"
        >
          <Check className="w-4 h-4 text-[#D4B476]" strokeWidth={2.5} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Discreet button to re-enter the centered Reel Showcase when browsing full site */}
      {!isEmbed && viewMode === 'site' && !showSplash && (
        <button
          type="button"
          onClick={() => setViewMode('reel')}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#0B2023]/92 hover:bg-[#15363B] text-[#F7F4EE] border border-[#B89352]/65 px-3.5 py-2.5 text-xs font-semibold shadow-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <MonitorPlay className="w-3.5 h-3.5 text-[#D4B476]" />
          <span>Showcase Reel</span>
        </button>
      )}
    </div>
  );
}
