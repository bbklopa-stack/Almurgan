import React, { useState } from 'react';
import { Clock, Plus, X } from 'lucide-react';
import { SeafoodDish, formatPrice } from '../data/menu';

interface DishDetailModalProps {
  dish: SeafoodDish | null;
  onClose: () => void;
  onAddDish: (
    dishId: string,
    options?: { servingLabel?: string; unitPrice?: number; sourceEl?: HTMLElement | null }
  ) => void;
}

export function DishDetailModal({ dish, onClose, onAddDish }: DishDetailModalProps) {
  const [portion, setPortion] = useState<'single' | 'sharing'>('single');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  if (!dish) return null;

  const isSharing = portion === 'sharing';
  const unitPrice = isSharing ? Math.round(dish.price * 1.75) : dish.price;
  const servingLabel = isSharing ? 'Sharing (for two)' : dish.category;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    onAddDish(dish.id, {
      servingLabel,
      unitPrice,
      sourceEl: e.currentTarget,
    });
    setPortion('single');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B2023]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-ticket-reveal relative w-full max-w-[860px] bg-[#F7F4EE] text-[#132224] border border-[#B89352]/55 grid grid-cols-1 md:grid-cols-12 shadow-[0_38px_90px_rgba(0,0,0,0.55)] overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#EFEAE0] hover:bg-[#D9D0C1] text-[#0B2023] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="md:col-span-6 bg-[#0B2023] emerald-wave-pattern p-8 sm:p-10 flex items-center justify-center relative min-h-[300px]"
          style={{ perspective: '900px' }}
        >
          <div
            className="relative w-56 h-56 sm:w-72 sm:h-72 transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-full bg-[#B89352]/25 blur-2xl"
            />
            <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[#D4B476]/60 shadow-[0_24px_54px_rgba(0,0,0,0.55)] bg-[#102B2F]">
              <img
                src={dish.image}
                alt={dish.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover animate-dish-slow-orbit ${dish.cropScale}`}
                style={{ objectPosition: dish.objectPosition || 'center center' }}
              />
            </div>
          </div>

          <div className="absolute bottom-4 inset-x-0 text-center text-[11px] font-medium text-[#D4B476]/85">
            Move cursor to tilt the plate
          </div>
        </div>

        <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[#8A672B]">
              <span className="tabular-nums font-bold">{dish.number}</span>
              <span aria-hidden="true" className="text-[#B89352]">/</span>
              <span>{dish.category}</span>
              <span aria-hidden="true" className="text-[#B89352]">·</span>
              <span className="inline-flex items-center gap-1 text-[#4F6264] normal-case tracking-normal">
                <Clock className="w-3.5 h-3.5" />
                <span className="tabular-nums">{dish.prepMinutes} min</span>
              </span>
            </div>

            <h3
              id="quick-view-title"
              className="mt-2 font-display text-4xl font-bold text-[#0B2023] leading-tight"
            >
              {dish.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#405355]">
              {dish.description}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-[#D9D0C1] pt-4">
              {dish.tasteProfile.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-[#304547]">
                    <span>{metric.label}</span>
                    <span className="tabular-nums text-[#8A672B]">{metric.level}%</span>
                  </div>
                  <div className="h-[3px] w-full bg-[#E5DDD0] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0B2023] to-[#B89352] transition-all duration-500"
                      style={{ width: `${metric.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 text-xs text-[#4F6264] leading-relaxed">
              <span className="font-semibold text-[#0B2023] mr-1.5">Key ingredients:</span>
              {dish.ingredients.join(' · ')}
            </div>

            <div className="mt-6">
              <span className="block text-xs font-semibold text-[#0B2023] mb-2">
                Serving size
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPortion('single')}
                  className={`py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                    !isSharing
                      ? 'bg-[#0B2023] text-[#F7F4EE] border-[#0B2023]'
                      : 'bg-white text-[#132224] border-[#D9D0C1] hover:border-[#8A672B]'
                  }`}
                >
                  Individual · {formatPrice(dish.price)}
                </button>
                <button
                  type="button"
                  onClick={() => setPortion('sharing')}
                  className={`py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                    isSharing
                      ? 'bg-[#0B2023] text-[#F7F4EE] border-[#0B2023]'
                      : 'bg-white text-[#132224] border-[#D9D0C1] hover:border-[#8A672B]'
                  }`}
                >
                  For two · {formatPrice(Math.round(dish.price * 1.75))}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-4 border-t border-[#D9D0C1] flex items-center justify-between gap-4">
            <span className="font-display text-3xl font-bold text-[#0B2023] tabular-nums">
              {formatPrice(unitPrice)}
            </span>
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 bg-[#8A672B] hover:bg-[#735521] active:scale-[0.98] text-[#F7F4EE] px-7 py-3.5 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" strokeWidth={2.2} />
              <span>Add to bag</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
