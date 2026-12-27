import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, RESTAURANT_INFO, formatPrice } from '../data/menu';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= RESTAURANT_INFO.freeDeliveryThreshold;
  const deliveryFee = items.length === 0 || qualifiesFreeDelivery ? 0 : 25;
  const grandTotal = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `MRJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(code);
    onClearCart();
  };

  const handleResetAndClose = () => {
    setOrderRef(null);
    setShowCheckoutForm(false);
    setCustomerName('');
    setCustomerPhone('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#0B2023]/65 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#F7F4EE] text-[#132224] h-full flex flex-col shadow-2xl border-l border-[#D9D0C1] text-left"
      >
        <div className="px-6 py-5 border-b border-[#D9D0C1] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8A672B]" />
            <h3 className="font-display text-2xl font-bold text-[#0B2023]">
              Your bag
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close bag"
            className="w-9 h-9 flex items-center justify-center hover:bg-[#EFEAE0] text-[#0B2023] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderRef ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-[#8A672B] mb-4" strokeWidth={1.6} />
              <h4 className="font-display text-3xl font-bold text-[#0B2023]">
                Order confirmed
              </h4>
              <p className="mt-2 text-sm text-[#4F6264] max-w-xs leading-relaxed">
                The {RESTAURANT_INFO.brand} kitchen has begun preparing your fresh seafood order.
              </p>
              <div className="mt-6 w-full border-y border-[#D9D0C1] py-4 flex items-center justify-between text-sm">
                <span className="text-[#4F6264]">Order reference</span>
                <span className="font-bold tabular-nums text-[#0B2023]">
                  #{orderRef}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-8 w-full bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to home
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full border border-[#D9D0C1] flex items-center justify-center text-[#8A672B] mb-4">
                <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <p className="font-display text-2xl font-bold text-[#0B2023]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#4F6264] max-w-xs">
                Choose from our house favourites or craft your own saffron seafood bowl
              </p>
              <a
                href="#builder"
                onClick={onClose}
                className="mt-6 bg-[#0B2023] text-[#F7F4EE] px-6 py-3 text-sm font-semibold hover:bg-[#15363B] transition-colors"
              >
                Build a bowl
              </a>
            </div>
          ) : showCheckoutForm ? (
            <form onSubmit={handleConfirmOrder} className="space-y-5">
              <p className="text-sm text-[#4F6264] leading-relaxed">
                Enter your contact details to confirm your order. Pay by cash or card upon chilled delivery.
              </p>
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-sm font-medium text-[#0B2023] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tariq Al-Harbi"
                  className="w-full bg-white border border-[#D9D0C1] focus:border-[#8A672B] focus:outline-none px-4 py-3 text-sm text-[#132224]"
                />
              </div>
              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-medium text-[#0B2023] mb-1.5"
                >
                  Phone number
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+966 5X XXX XXXX"
                  className="w-full bg-white border border-[#D9D0C1] focus:border-[#8A672B] focus:outline-none px-4 py-3 text-sm text-[#132224]"
                />
              </div>
              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="submit"
                  className="w-full bg-[#8A672B] hover:bg-[#735521] text-[#F7F4EE] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirm order · {formatPrice(grandTotal)}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCheckoutForm(false)}
                  className="w-full py-2.5 text-sm font-medium text-[#4F6264] hover:text-[#0B2023] cursor-pointer"
                >
                  Back to bag
                </button>
              </div>
            </form>
          ) : (
            <ul className="divide-y divide-[#D9D0C1]">
              {items.map((item) => (
                <li key={item.cartId} className="py-5 first:pt-1 flex gap-4">
                  <div className="w-18 h-18 rounded-full overflow-hidden shrink-0 ring-1 ring-[#B89352]/40 bg-[#EFEAE0]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${item.cropScale}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-[15px] text-[#0B2023] truncate">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#78888A] hover:text-[#9C2F24] transition-colors cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#4F6264] mt-0.5">{item.subtitle}</p>
                    {item.toppings && item.toppings.length > 0 && (
                      <p className="text-xs text-[#8A672B] mt-1 leading-relaxed">
                        {item.toppings.map((t) => t.name).join(' · ')}
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#D9D0C1] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#EFEAE0] text-[#0B2023] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#EFEAE0] text-[#0B2023] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-bold text-[15px] text-[#0B2023] tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!orderRef && items.length > 0 && !showCheckoutForm && (
          <div className="px-6 py-5 border-t border-[#D9D0C1] bg-[#EFEAE0]/60 space-y-3">
            <div className="flex items-center justify-between text-sm text-[#4F6264]">
              <span>Subtotal</span>
              <span className="tabular-nums font-medium text-[#132224]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm text-[#4F6264]">
              <span>Chilled delivery</span>
              <span className="tabular-nums font-medium text-[#132224]">
                {deliveryFee === 0 ? 'Complimentary' : formatPrice(deliveryFee)}
              </span>
            </div>
            {!qualifiesFreeDelivery && (
              <p className="text-xs text-[#8A672B]">
                Add {formatPrice(RESTAURANT_INFO.freeDeliveryThreshold - subtotal)} more for complimentary delivery
              </p>
            )}
            <div className="pt-2 border-t border-[#D9D0C1] flex items-baseline justify-between">
              <span className="font-semibold text-[#0B2023]">Total</span>
              <span className="font-display text-2xl font-bold text-[#0B2023] tabular-nums">
                {formatPrice(grandTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowCheckoutForm(true)}
              className="w-full bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
