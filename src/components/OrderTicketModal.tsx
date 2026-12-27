import { Check, X } from 'lucide-react';
import {
  BUILDER_BASE,
  RESTAURANT_INFO,
  SeafoodTopping,
  TOPPINGS,
  ToppingId,
  formatExtrasCount,
  formatPrice,
} from '../data/menu';
import { ToppingArt } from './ToppingArt';

interface OrderTicketModalProps {
  isOpen: boolean;
  toppingIds: ToppingId[];
  onClose: () => void;
  onViewMenu: () => void;
  onOpenBag: () => void;
}

export function OrderTicketModal({
  isOpen,
  toppingIds,
  onClose,
  onViewMenu,
  onOpenBag,
}: OrderTicketModalProps) {
  if (!isOpen) return null;

  const selectedToppings = toppingIds
    .map((id) => TOPPINGS.find((t) => t.id === id))
    .filter((t): t is SeafoodTopping => Boolean(t));

  const totalPrice =
    BUILDER_BASE.price + selectedToppings.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B2023]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-ticket-reveal relative w-full max-w-[820px] grid grid-cols-1 md:grid-cols-12 shadow-[0_36px_90px_rgba(0,0,0,0.55)] overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ticket"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#EFEAE0] hover:bg-[#D9D0C1] text-[#0B2023] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Ticket Half (Abyssal Emerald Velvet) */}
        <div className="md:col-span-6 relative bg-[#102B2F] emerald-wave-pattern text-[#F7F4EE] px-7 py-8 sm:py-10 flex flex-col items-center justify-between text-center border-b md:border-b-0 md:border-r border-dashed border-[#B89352]/70">
          <span
            aria-hidden="true"
            className="hidden md:block absolute -top-3.5 -right-3.5 w-7 h-7 rounded-full bg-[#0B2023]/80"
          />
          <span
            aria-hidden="true"
            className="hidden md:block absolute -bottom-3.5 -right-3.5 w-7 h-7 rounded-full bg-[#0B2023]/80"
          />

          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4B476]">
            {RESTAURANT_INFO.brand} · {RESTAURANT_INFO.district}
          </p>

          <h3
            id="ticket-title"
            className="mt-1.5 font-display text-4xl sm:text-[42px] font-bold leading-tight text-[#F7F4EE]"
          >
            Custom Saffron
          </h3>

          <div className="relative my-6 w-48 h-48 sm:w-52 sm:h-52">
            <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-[#F7F4EE]/90 shadow-[0_18px_36px_rgba(0,0,0,0.45)] bg-[#0B2023]">
              <img
                src={BUILDER_BASE.image}
                alt="Custom Saffron bowl"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${BUILDER_BASE.cropScale}`}
              />
              {selectedToppings.map((topping) => (
                <div
                  key={topping.id}
                  style={{
                    left: `${topping.x}%`,
                    top: `${topping.y}%`,
                    width: `${topping.widthPercent}%`,
                    zIndex: topping.zIndex,
                    transform: `translate(-50%, -50%) rotate(${topping.rotation}deg)`,
                  }}
                  className="absolute pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                >
                  <ToppingArt id={topping.id} />
                </div>
              ))}
            </div>

            <div className="absolute -bottom-1 -right-1 w-14 h-14 rounded-full bg-[#F7F4EE] border-2 border-[#B89352] shadow-lg flex items-center justify-center text-[#0B2023]">
              <div className="w-[82%] h-[82%] rounded-full border border-[#8A672B]/50 flex items-center justify-center">
                <Check className="w-6 h-6 text-[#8A672B]" strokeWidth={2.75} />
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-[13px] text-[#C8D5D6] font-medium tracking-wide uppercase">
            1 bowl
            {selectedToppings.length > 0 && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#B89352]">·</span>
                <span>{formatExtrasCount(selectedToppings.length)}</span>
              </>
            )}
          </p>
        </div>

        {/* Right Ticket Half (Alabaster Pearl Receipt) */}
        <div className="md:col-span-6 bg-[#FAF7F1] text-[#132224] px-7 py-8 sm:py-10 flex flex-col justify-between text-left">
          <div>
            <h4 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2023]">
              Your order
            </h4>

            <div className="mt-6 space-y-3 border-t border-[#D9D0C1] pt-5">
              <div className="flex items-center justify-between gap-4 text-[14px]">
                <span className="flex items-center gap-2.5 text-[#132224] font-medium">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#B89352] shrink-0"
                  />
                  <span>{BUILDER_BASE.name}</span>
                </span>
                <span className="tabular-nums font-semibold text-[#0B2023] shrink-0">
                  {formatPrice(BUILDER_BASE.price)}
                </span>
              </div>

              {selectedToppings.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 text-[14px]"
                >
                  <span className="flex items-center gap-2.5 text-[#304547]">
                    <span className="w-6 h-6 shrink-0 flex items-center justify-center">
                      <ToppingArt id={item.id} />
                    </span>
                    <span>{item.name}</span>
                  </span>
                  <span className="tabular-nums font-medium text-[#0B2023] shrink-0">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D9D0C1]">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <span className="text-sm font-medium text-[#4F6264]">Total</span>
              <span className="font-display text-3xl font-bold text-[#8A672B] tabular-nums">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onViewMenu}
                className="flex-1 bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] py-3.5 px-5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                View house menu
              </button>
              <button
                type="button"
                onClick={onOpenBag}
                className="flex-1 border border-[#0B2023] hover:bg-[#EFEAE0] text-[#0B2023] py-3.5 px-5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Open bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
