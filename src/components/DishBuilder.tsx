import React, { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw, Sparkles, Wand2 } from 'lucide-react';
import {
  BUILDER_BASE,
  SeafoodTopping,
  TOPPINGS,
  ToppingId,
  formatExtrasCount,
  formatPrice,
} from '../data/menu';
import { GildedFishOrnament, ToppingArt } from './ToppingArt';

interface DishBuilderProps {
  selectedIds: ToppingId[];
  onToggleTopping: (id: ToppingId) => void;
  onAddTopping: (id: ToppingId) => void;
  onReset: () => void;
  onCommitCustomDish: () => void;
}

interface PointerDragState {
  id: ToppingId;
  x: number;
  y: number;
  moved: boolean;
  startX: number;
  startY: number;
}

const CHEF_PRESET_IDS: ToppingId[] = ['lobster', 'scallop', 'caviar', 'yuzu'];

export function DishBuilder({
  selectedIds,
  onToggleTopping,
  onAddTopping,
  onReset,
  onCommitCustomDish,
}: DishBuilderProps) {
  const [pointerDrag, setPointerDrag] = useState<PointerDragState | null>(null);
  const [isOverBowl, setIsOverBowl] = useState(false);
  const [justAddedId, setJustAddedId] = useState<ToppingId | null>(null);
  const [rippleKey, setRippleKey] = useState(0);
  const [isBowlSpinning, setIsBowlSpinning] = useState(true);
  const [isPlatingChefMix, setIsPlatingChefMix] = useState(false);

  const bowlRef = useRef<HTMLDivElement | null>(null);
  const chefTimersRef = useRef<number[]>([]);

  const leftToppings = TOPPINGS.filter((t) => t.side === 'left');
  const rightToppings = TOPPINGS.filter((t) => t.side === 'right');

  const selectedToppings = selectedIds
    .map((id) => TOPPINGS.find((t) => t.id === id))
    .filter((t): t is SeafoodTopping => Boolean(t));

  const totalPrice =
    BUILDER_BASE.price + selectedToppings.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    return () => {
      chefTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerAddWithFeedback = (id: ToppingId) => {
    if (!selectedIds.includes(id)) {
      onAddTopping(id);
      setJustAddedId(id);
      setRippleKey((k) => k + 1);
      window.setTimeout(() => setJustAddedId((curr) => (curr === id ? null : curr)), 480);
    }
  };

  useEffect(() => {
    if (!pointerDrag) return;

    const checkOverBowl = (clientX: number, clientY: number) => {
      const rect = bowlRef.current?.getBoundingClientRect();
      if (!rect) return false;
      return (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    };

    const handleMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDrag.startX, e.clientY - pointerDrag.startY);
      setPointerDrag((curr) =>
        curr
          ? {
              ...curr,
              x: e.clientX,
              y: e.clientY,
              moved: curr.moved || dist > 6,
            }
          : null
      );
      setIsOverBowl(checkOverBowl(e.clientX, e.clientY));
    };

    const handleUp = (e: PointerEvent) => {
      const droppedOnBowl = checkOverBowl(e.clientX, e.clientY);
      if (pointerDrag.moved) {
        if (droppedOnBowl) {
          onAddTopping(pointerDrag.id);
          setJustAddedId(pointerDrag.id);
          setRippleKey((k) => k + 1);
          window.setTimeout(
            () => setJustAddedId((curr) => (curr === pointerDrag.id ? null : curr)),
            480
          );
        }
      } else {
        if (selectedIds.includes(pointerDrag.id)) {
          onToggleTopping(pointerDrag.id);
        } else {
          onAddTopping(pointerDrag.id);
          setJustAddedId(pointerDrag.id);
          setRippleKey((k) => k + 1);
          window.setTimeout(
            () => setJustAddedId((curr) => (curr === pointerDrag.id ? null : curr)),
            480
          );
        }
      }
      setPointerDrag(null);
      setIsOverBowl(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [pointerDrag, onAddTopping, onToggleTopping, selectedIds]);

  const handleCardPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    topping: SeafoodTopping
  ) => {
    const isAdded = selectedIds.includes(topping.id);
    if (isAdded) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    setPointerDrag({
      id: topping.id,
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    });
  };

  const handleChefPreset = () => {
    if (isPlatingChefMix) return;
    chefTimersRef.current.forEach((id) => window.clearTimeout(id));
    chefTimersRef.current = [];
    onReset();
    setIsPlatingChefMix(true);

    CHEF_PRESET_IDS.forEach((id, idx) => {
      const timer = window.setTimeout(() => {
        onAddTopping(id);
        setJustAddedId(id);
        setRippleKey((k) => k + 1);
        if (idx === CHEF_PRESET_IDS.length - 1) {
          setIsPlatingChefMix(false);
          window.setTimeout(() => setJustAddedId(null), 500);
        }
      }, idx * 280 + 120);
      chefTimersRef.current.push(timer);
    });
  };

  const handleResetAll = () => {
    chefTimersRef.current.forEach((id) => window.clearTimeout(id));
    chefTimersRef.current = [];
    setIsPlatingChefMix(false);
    onReset();
  };

  const toppingLabel =
    selectedIds.length === 0
      ? BUILDER_BASE.shortLabel
      : `${BUILDER_BASE.shortLabel} + ${formatExtrasCount(selectedIds.length)}`;

  const draggingTopping = pointerDrag
    ? TOPPINGS.find((t) => t.id === pointerDrag.id)
    : null;

  const renderRailCard = (topping: SeafoodTopping) => {
    const isAdded = selectedIds.includes(topping.id);
    const isDragging = pointerDrag?.id === topping.id && pointerDrag.moved;

    return (
      <button
        key={topping.id}
        type="button"
        onPointerDown={(e) => handleCardPointerDown(e, topping)}
        onClick={() => {
          if (isAdded) {
            onToggleTopping(topping.id);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (isAdded) {
              onToggleTopping(topping.id);
            } else {
              triggerAddWithFeedback(topping.id);
            }
          }
        }}
        aria-pressed={isAdded}
        className={`group relative w-full flex flex-col items-center justify-center py-4 px-3 transition-all duration-200 border select-none touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B476] ${
          isAdded
            ? 'bg-[#0B2023]/70 border-[#B89352]/70 cursor-pointer hover:bg-[#0B2023]/90'
            : 'bg-[#F7F4EE]/[0.04] border-[#B89352]/25 hover:border-[#D4B476] hover:bg-[#F7F4EE]/[0.09] hover:-translate-y-0.5 cursor-grab active:cursor-grabbing'
        } ${isDragging ? 'opacity-35 scale-95' : 'opacity-100'}`}
      >
        <div
          className={`relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full flex items-center justify-center transition-all duration-200 ${
            isAdded
              ? 'bg-[#102B2F] ring-2 ring-[#B89352]'
              : 'bg-[#F7F4EE] ring-2 ring-[#D4B476]/60 group-hover:scale-105 group-hover:rotate-3 shadow-[0_6px_18px_rgba(0,0,0,0.28)]'
          }`}
        >
          {isAdded ? (
            <div className="flex flex-col items-center justify-center text-[#D4B476]">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
          ) : (
            <div className="w-[86%] h-[86%] flex items-center justify-center p-1">
              <ToppingArt id={topping.id} />
            </div>
          )}
        </div>

        <span className="mt-2.5 text-[14px] font-semibold text-[#F7F4EE] leading-tight">
          {topping.name}
        </span>
        <span
          className={`mt-0.5 text-xs tabular-nums transition-colors ${
            isAdded ? 'text-[#D4B476] font-medium' : 'text-[#C8D5D6]'
          }`}
        >
          {isAdded ? 'Added · Click to remove' : `+ ${formatPrice(topping.price)}`}
        </span>
      </button>
    );
  };

  return (
    <section
      id="builder"
      className="relative bg-[#0B2023] emerald-wave-pattern text-[#F7F4EE] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-[#B89352]/45 to-transparent"
      />

      <div className="pointer-events-none hidden xl:block absolute top-36 right-8 opacity-70 animate-gentle-drift">
        <GildedFishOrnament className="w-24 h-14 -scale-x-100" />
      </div>
      <div className="pointer-events-none hidden xl:block absolute bottom-28 right-12 opacity-50 animate-gentle-drift-reverse">
        <GildedFishOrnament className="w-16 h-10 -scale-x-100 rotate-12" />
      </div>
      <div className="pointer-events-none hidden xl:block absolute top-44 left-8 opacity-65 animate-gentle-drift-reverse">
        <GildedFishOrnament className="w-24 h-14 -rotate-6" />
      </div>
      <div className="pointer-events-none hidden xl:block absolute bottom-24 left-10 opacity-45 animate-gentle-drift">
        <GildedFishOrnament className="w-16 h-10 rotate-6" />
      </div>

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-[13px] font-medium text-[#D4B476] tracking-[0.14em] uppercase mb-2">
            Interactive Chef Counter
          </p>
          <h2 className="font-display font-bold text-[clamp(2.6rem,5.2vw,4.25rem)] leading-[1.04] text-[#F7F4EE]">
            Make it yours
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C8D5D6]">
            Drag coastal toppings onto your saffron risotto bowl, or tap any ingredient to add it
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleChefPreset}
              disabled={isPlatingChefMix}
              className="inline-flex items-center gap-2 border border-[#B89352]/70 hover:bg-[#B89352]/15 text-[#F3E2BA] px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <Wand2 className="w-4 h-4 text-[#D4B476]" />
              <span>{isPlatingChefMix ? 'Plating chef selection...' : "Chef's Signature Mix"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsBowlSpinning((prev) => !prev)}
              aria-pressed={isBowlSpinning}
              className="inline-flex items-center gap-2 border border-[#F7F4EE]/20 hover:border-[#D4B476]/60 text-[#DCE5E6] px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {isBowlSpinning ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D4B476]" />
                  <span>Pause rotation</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D4B476]" />
                  <span>Spin dish</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Rail */}
          <div className="lg:col-span-3 order-2 lg:order-1 bg-[#102B2F]/90 border border-[#B89352]/40 p-3 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 h-full">
              {leftToppings.map(renderRailCard)}
            </div>
          </div>

          {/* Center Stage: Travertine Tray & Rotating Base Bowl */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center">
            <div
              ref={bowlRef}
              className={`relative w-full max-w-[490px] aspect-square bg-[#E8DFCE] border transition-all duration-200 p-6 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.45)] flex items-center justify-center ${
                isOverBowl
                  ? 'border-[#D4B476] ring-4 ring-[#D4B476]/55 scale-[1.02]'
                  : 'border-[#B89352]/55'
              }`}
              aria-label="Drop zone for saffron risotto bowl toppings"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#8A672B]/25"
              />

              {pointerDrag?.moved && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-5 border-2 border-dashed transition-colors z-30 flex items-end justify-center pb-4 ${
                    isOverBowl
                      ? 'border-[#8A672B] bg-[#B89352]/12'
                      : 'border-[#8A672B]/40'
                  }`}
                >
                  <span className="bg-[#0B2023] text-[#F7F4EE] px-3 py-1 text-xs font-medium">
                    Release to plate topping
                  </span>
                </div>
              )}

              {/* Subtle walnut & brass tasting chopsticks */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex absolute right-4 sm:right-6 inset-y-12 gap-2.5 z-10"
              >
                <div className="w-1.5 h-full rounded-full bg-gradient-to-b from-[#B89352] via-[#5A3F23] to-[#2B1D10] shadow-md -rotate-[1.5deg]" />
                <div className="w-1.5 h-full rounded-full bg-gradient-to-b from-[#B89352] via-[#5A3F23] to-[#2B1D10] shadow-md rotate-[1deg] translate-y-2" />
              </div>

              <div className="relative w-[84%] sm:w-[82%] aspect-square rounded-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full bg-[#0B2023]/30 blur-xl translate-y-4"
                />

                {rippleKey > 0 && (
                  <div
                    key={rippleKey}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#B89352] animate-rim-ripple z-30"
                  />
                )}

                <div
                  className={`relative w-full h-full rounded-full animate-dish-slow-orbit ${
                    !isBowlSpinning || Boolean(pointerDrag?.moved) ? 'paused-anim' : ''
                  }`}
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[#B89352]/55 shadow-[0_14px_32px_rgba(11,32,35,0.38)] bg-[#0B2023]">
                    <img
                      src={BUILDER_BASE.image}
                      alt={BUILDER_BASE.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${BUILDER_BASE.cropScale} select-none pointer-events-none`}
                    />
                  </div>

                  {selectedToppings.map((topping) => {
                    const isPulsing = justAddedId === topping.id;
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => onToggleTopping(topping.id)}
                        title={`${topping.name} — Click to remove`}
                        aria-label={`Remove ${topping.name}`}
                        style={
                          {
                            left: `${topping.x}%`,
                            top: `${topping.y}%`,
                            width: `${topping.widthPercent}%`,
                            zIndex: topping.zIndex,
                            '--topping-rot': `${topping.rotation}deg`,
                            '--topping-rot-start': `${topping.rotation - 20}deg`,
                            transform: `translate(-50%, -50%) rotate(${topping.rotation}deg)`,
                          } as React.CSSProperties
                        }
                        className={`absolute cursor-pointer transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B476] rounded-full ${
                          isPulsing ? 'animate-topping-land' : ''
                        }`}
                      >
                        <div className="drop-shadow-[0_10px_14px_rgba(11,32,35,0.52)]">
                          <ToppingArt id={topping.id} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedIds.length === 0 && !pointerDrag?.moved && (
                <div className="pointer-events-none absolute bottom-5 inset-x-0 text-center">
                  <span className="text-[12px] font-medium text-[#5A482B]">
                    Drop toppings here or try Chef&apos;s Signature Mix
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Rail */}
          <div className="lg:col-span-3 order-3 bg-[#102B2F]/90 border border-[#B89352]/40 p-3 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 h-full">
              {rightToppings.map(renderRailCard)}
            </div>
          </div>
        </div>

        {/* Docked Alabaster Summary & Action Bar */}
        <div className="mt-8 max-w-[780px] mx-auto bg-[#F7F4EE] text-[#132224] border border-[#B89352]/60 shadow-[0_18px_40px_rgba(0,0,0,0.3)] px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="text-xs font-medium text-[#4F6264]">{toppingLabel}</span>
            <span className="mt-0.5 text-2xl sm:text-[26px] font-bold text-[#0B2023] tabular-nums leading-tight">
              {formatPrice(totalPrice)}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-3 text-sm font-medium text-[#4F6264] hover:text-[#0B2023] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={onCommitCustomDish}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#8A672B] hover:bg-[#735521] active:scale-[0.98] text-[#F7F4EE] px-8 py-3.5 text-[15px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2023]"
            >
              <Sparkles className="w-4 h-4 text-[#F3E2BA]" />
              <span>Add to bag</span>
            </button>
          </div>
        </div>
      </div>

      {pointerDrag?.moved && draggingTopping && (
        <div
          aria-hidden="true"
          style={{
            left: `${pointerDrag.x}px`,
            top: `${pointerDrag.y}px`,
            transform: 'translate(-50%, -50%) scale(1.18) rotate(-8deg)',
          }}
          className="fixed z-50 pointer-events-none w-24 h-24 rounded-full bg-[#F7F4EE] ring-2 ring-[#D4B476] shadow-[0_18px_38px_rgba(0,0,0,0.45)] flex items-center justify-center p-2 transition-transform duration-75"
        >
          <ToppingArt id={draggingTopping.id} />
        </div>
      )}
    </section>
  );
}
