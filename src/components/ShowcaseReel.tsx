import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, RotateCcw } from 'lucide-react';

interface ShowcaseReelProps {
  onOpenFullSite: () => void;
}

const VIRTUAL_W = 1280;
const VIRTUAL_H = 760;

const CHAPTERS = [
  'Opening Splash',
  'Signature Dishes',
  'Ingredient Bubbles',
  'Build a Bowl',
  'Order Ticket',
  'House Menu',
  'Visit & Footer',
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function ShowcaseReel({ onOpenFullSite }: ShowcaseReelProps) {
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const runIdRef = useRef(0);
  const pausedRef = useRef(false);

  const [scale, setScale] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [iframeKey, setIframeKey] = useState(0);
  const [cursor, setCursor] = useState({ x: 640, y: 400, visible: false, clicking: false });
  const [clickRipple, setClickRipple] = useState<{ id: number; x: number; y: number } | null>(null);

  // Sync ref with state
  useEffect(() => {
    pausedRef.current = !isPlaying;
  }, [isPlaying]);

  // Dynamically scale the 1280x760 desktop iframe cleanly inside the centered showcase box
  useEffect(() => {
    const el = frameBoxRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setScale(rect.width / VIRTUAL_W);
      }
    };

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    updateScale();
    return () => observer.disconnect();
  }, []);

  const sleepRespectingPause = useCallback(async (ms: number, runId: number) => {
    const step = 120;
    let elapsed = 0;
    while (elapsed < ms) {
      if (runIdRef.current !== runId) return false;
      if (!pausedRef.current) {
        elapsed += step;
      }
      await wait(step);
    }
    return runIdRef.current === runId;
  }, []);

  const getIframeDoc = () => {
    try {
      return iframeRef.current?.contentDocument ?? null;
    } catch {
      return null;
    }
  };

  const getIframeWin = () => {
    try {
      return iframeRef.current?.contentWindow ?? null;
    } catch {
      return null;
    }
  };

  const moveCursorTo = useCallback(
    async (x: number, y: number, runId: number, duration = 680) => {
      if (runIdRef.current !== runId) return false;
      setCursor((prev) => ({ ...prev, x, y, visible: true }));
      return sleepRespectingPause(duration, runId);
    },
    [sleepRespectingPause]
  );

  const moveAndClickElement = useCallback(
    async (el: HTMLElement | null | undefined, runId: number) => {
      if (!el || runIdRef.current !== runId) return false;
      const rect = el.getBoundingClientRect();
      const tx = Math.max(24, Math.min(VIRTUAL_W - 24, rect.left + rect.width / 2));
      const ty = Math.max(24, Math.min(VIRTUAL_H - 24, rect.top + rect.height / 2));

      const moved = await moveCursorTo(tx, ty, runId, 720);
      if (!moved) return false;

      setCursor((prev) => ({ ...prev, clicking: true }));
      setClickRipple({ id: Date.now(), x: tx, y: ty });
      await wait(140);
      if (runIdRef.current !== runId) return false;

      el.click();
      await wait(160);
      setCursor((prev) => ({ ...prev, clicking: false }));
      return runIdRef.current === runId;
    },
    [moveCursorTo]
  );

  const smoothScrollIframeTo = useCallback(
    async (targetTop: number, runId: number, waitMs = 1100) => {
      const win = getIframeWin();
      if (!win || runIdRef.current !== runId) return false;
      win.scrollTo({ top: targetTop, behavior: 'smooth' });
      return sleepRespectingPause(waitMs, runId);
    },
    [sleepRespectingPause]
  );

  const startTour = useCallback(async () => {
    const runId = ++runIdRef.current;
    setChapterIndex(0);
    setCursor({ x: 640, y: 420, visible: false, clicking: false });

    // 1. Let the olive-green AL MURJAN splash screen play in full inside the frame
    if (!(await sleepRespectingPause(6500, runId))) return;

    const doc = getIframeDoc();
    const win = getIframeWin();
    if (!doc || !win) return;

    // 2. Hero signature dish switching
    setChapterIndex(1);
    await moveCursorTo(940, 390, runId, 680);
    if (!(await sleepRespectingPause(700, runId))) return;

    const tabs = Array.from(doc.querySelectorAll('#home [role="tab"]')) as HTMLElement[];
    if (tabs[1]) {
      await moveAndClickElement(tabs[1], runId);
      if (!(await sleepRespectingPause(1300, runId))) return;
    }
    if (tabs[2]) {
      await moveAndClickElement(tabs[2], runId);
      if (!(await sleepRespectingPause(1300, runId))) return;
    }

    // Gentle hover tilt across the hero plate
    await moveCursorTo(910, 340, runId, 650);
    await moveCursorTo(1000, 410, runId, 650);
    if (!(await sleepRespectingPause(600, runId))) return;

    // 3. Scroll down to Ingredient Explosion & watch the plate drop into bubbles
    setChapterIndex(2);
    const anatomy = doc.getElementById('anatomy');
    if (anatomy) {
      await smoothScrollIframeTo(anatomy.offsetTop - 40, runId, 1150);
      if (!(await sleepRespectingPause(1900, runId))) return;

      // Gently glide across two ingredient bubbles to illuminate them
      await moveCursorTo(270, 340, runId, 760);
      if (!(await sleepRespectingPause(750, runId))) return;
      await moveCursorTo(1010, 520, runId, 760);
      if (!(await sleepRespectingPause(850, runId))) return;
    }

    // 4. Scroll to Interactive Dish Builder & click Chef's Signature Mix
    setChapterIndex(3);
    const builder = doc.getElementById('builder');
    if (builder) {
      await smoothScrollIframeTo(builder.offsetTop - 20, runId, 1100);
      const buttons = Array.from(builder.querySelectorAll('button')) as HTMLElement[];
      const chefBtn = buttons.find((b) =>
        b.textContent?.toLowerCase().includes('chef')
      );
      if (chefBtn) {
        await moveAndClickElement(chefBtn, runId);
        // Wait for staggered 4-topping plating animation + golden ripples
        if (!(await sleepRespectingPause(2100, runId))) return;
      }

      // 5. Click "Add to bag" to reveal the perforated Order Ticket
      const addBagBtn = buttons.find((b) =>
        b.textContent?.toLowerCase().includes('add to bag')
      );
      if (addBagBtn) {
        setChapterIndex(4);
        await moveAndClickElement(addBagBtn, runId);
        if (!(await sleepRespectingPause(2400, runId))) return;
      }
    }

    // Close ticket via "View house menu" button inside modal
    const modalButtons = Array.from(doc.querySelectorAll('[role="dialog"] button')) as HTMLElement[];
    const viewMenuBtn = modalButtons.find((b) =>
      b.textContent?.toLowerCase().includes('view house menu')
    );
    if (viewMenuBtn) {
      setChapterIndex(5);
      await moveAndClickElement(viewMenuBtn, runId);
      if (!(await sleepRespectingPause(1300, runId))) return;
    }

    // Slowly scroll through House favourites to show scroll-linked dish rotation
    const menu = doc.getElementById('menu');
    if (menu) {
      await smoothScrollIframeTo(menu.offsetTop + 420, runId, 1500);
      await smoothScrollIframeTo(menu.offsetTop + 980, runId, 1500);
    }

    // 7. Scroll to Visit Murjan & coastal moon Footer
    setChapterIndex(6);
    const visit = doc.getElementById('visit');
    if (visit) {
      await smoothScrollIframeTo(visit.offsetTop, runId, 1700);
    }
    const maxScroll = Math.max(0, doc.documentElement.scrollHeight - VIRTUAL_H);
    await smoothScrollIframeTo(maxScroll, runId, 2400);

    // Pause briefly on the glowing boat & moon footer, then restart loop seamlessly
    if (!(await sleepRespectingPause(1800, runId))) return;
    setIframeKey((k) => k + 1);
  }, [moveAndClickElement, moveCursorTo, sleepRespectingPause, smoothScrollIframeTo]);

  const handleRestart = () => {
    setIsPlaying(true);
    setIframeKey((k) => k + 1);
  };

  useEffect(() => {
    return () => {
      runIdRef.current++;
    };
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-10 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, #F4F1EA 0%, #E5E1D5 58%, #CFCAC0 100%)',
      }}
    >
      {/* Top Editorial Poster Header matching the screenshot's vertical showcase layout */}
      <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
        <p className="inline-block bg-[#FAF8F3]/95 border border-[#CFC8B9] px-4 py-1.5 text-xs sm:text-[13px] font-medium text-[#2A3533] shadow-[0_6px_18px_rgba(11,32,35,0.06)] mb-4">
          Live interactive walkthrough · Obhur Waterfront
        </p>

        <h1 className="font-display font-bold text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-[#141D1B]">
          Seafood House
        </h1>

        <div className="mt-3.5 flex items-center justify-center gap-3 text-xs font-medium text-[#4F6264]">
          <span>UI Design</span>
          <span aria-hidden="true" className="text-[#8A672B]">·</span>
          <span>Landing Page</span>
          <span aria-hidden="true" className="text-[#8A672B]">·</span>
          <span>Motion</span>
        </div>
      </div>

      {/* Centered Floating Desktop Preview Card */}
      <div className="w-full max-w-[920px] mx-auto">
        <div
          ref={frameBoxRef}
          className="relative w-full overflow-hidden rounded-2xl border border-[#1E2B2A]/20 bg-[#222B1A] shadow-[0_34px_85px_-16px_rgba(11,32,35,0.38)]"
          style={{ aspectRatio: `${VIRTUAL_W} / ${VIRTUAL_H}` }}
        >
          {/* Scaled live desktop website iframe */}
          <iframe
            key={iframeKey}
            ref={iframeRef}
            src="/?embed=1"
            title="Murjan Seafood House Live Walkthrough"
            onLoad={() => {
              startTour();
            }}
            style={{
              width: `${VIRTUAL_W}px`,
              height: `${VIRTUAL_H}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="border-0 block bg-[#F7F4EE]"
          />

          {/* Scaled virtual cursor overlay gliding over the real live site */}
          <div
            aria-hidden="true"
            style={{
              width: `${VIRTUAL_W}px`,
              height: `${VIRTUAL_H}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="pointer-events-none absolute inset-0 z-20"
          >
            {clickRipple && (
              <span
                key={clickRipple.id}
                style={{
                  left: `${clickRipple.x}px`,
                  top: `${clickRipple.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute w-14 h-14 rounded-full border-2 border-[#D4B476] bg-[#D4B476]/25 animate-rim-ripple"
              />
            )}

            {cursor.visible && (
              <div
                style={{
                  left: `${cursor.x}px`,
                  top: `${cursor.y}px`,
                  transform: `translate(-4px, -3px) scale(${cursor.clicking ? 0.84 : 1})`,
                  transition:
                    'left 0.68s cubic-bezier(0.22, 1, 0.36, 1), top 0.68s cubic-bezier(0.22, 1, 0.36, 1), transform 0.14s ease-out',
                }}
                className="absolute drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
              >
                <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
                  <path
                    d="M5.5 3.5L22.5 13.8L14.4 15.6L11.2 23.5L5.5 3.5Z"
                    fill="#FFFFFF"
                    stroke="#0B2023"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Quiet chapter progress & real playback controls */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#344442]">
            <span className="tabular-nums font-bold text-[#8A672B]">
              0{chapterIndex + 1} / 0{CHAPTERS.length}
            </span>
            <span aria-hidden="true" className="text-[#8A672B]">—</span>
            <span>{CHAPTERS[chapterIndex]}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D4B476]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D4B476]" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 border border-[#0B2023]/25 hover:border-[#8A672B] bg-[#FAF8F3]/80 text-[#0B2023] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={onOpenFullSite}
              className="inline-flex items-center gap-1.5 bg-[#8A672B] hover:bg-[#735521] text-[#F7F4EE] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full Website</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom clean footer label matching screenshot composition */}
      <p className="mt-7 text-[11px] font-medium text-[#52605E]">
        © {new Date().getFullYear()} Murjan Seafood House · Record your screen for a ready-to-share reel
      </p>
    </div>
  );
}
