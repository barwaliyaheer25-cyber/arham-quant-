import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

export interface NextPagePreviewItem {
  title: string;
  subtitle: string;
  dotClass: string;
  onClick?: () => void;
}

interface NextPageTransitionProps {
  sectionClassName?: string;
  currentEyebrow?: string;
  currentHeadline?: string;
  currentSummary?: string;
  secondaryCtaLabel?: string;
  onSecondary?: () => void;
  nextSectionLabel: string;
  nextPageTitle: string;
  nextPageSubtitle: string;
  previewItems: NextPagePreviewItem[];
  primaryCtaLabel: string;
  onNext: () => void;
}

const OVERSCROLL_THRESHOLD = 340;

export default function NextPageTransition({
  sectionClassName = 'bg-arham-petrol border-t border-[#DCE6F0]/80 dark:border-[#143748]/80',
  currentEyebrow,
  currentHeadline,
  currentSummary,
  secondaryCtaLabel,
  onSecondary,
  nextSectionLabel,
  nextPageTitle,
  nextPageSubtitle,
  previewItems,
  primaryCtaLabel,
  onNext,
}: NextPageTransitionProps) {
  const [overscrollProgress, setOverscrollProgress] = useState(0);
  const [atBottom, setAtBottom] = useState(false);
  const [entering, setEntering] = useState(false);

  const chargeRef = useRef(0);
  const triggeredRef = useRef(false);
  const decayTimerRef = useRef<number | null>(null);
  const decayRafRef = useRef<number | null>(null);
  const triggerTimerRef = useRef<number | null>(null);
  const touchLastYRef = useRef<number | null>(null);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  const stopDecay = useCallback(() => {
    if (decayTimerRef.current !== null) {
      window.clearTimeout(decayTimerRef.current);
      decayTimerRef.current = null;
    }
    if (decayRafRef.current !== null) {
      window.cancelAnimationFrame(decayRafRef.current);
      decayRafRef.current = null;
    }
  }, []);

  const startDecay = useCallback(() => {
    stopDecay();
    const step = () => {
      if (triggeredRef.current) return;
      chargeRef.current = Math.max(0, chargeRef.current * 0.84 - 4);
      const nextRatio = Math.min(1, chargeRef.current / OVERSCROLL_THRESHOLD);
      setOverscrollProgress(nextRatio);
      if (chargeRef.current > 0.5) {
        decayRafRef.current = window.requestAnimationFrame(step);
      } else {
        chargeRef.current = 0;
        setOverscrollProgress(0);
        decayRafRef.current = null;
      }
    };
    decayRafRef.current = window.requestAnimationFrame(step);
  }, [stopDecay]);

  const scheduleDecay = useCallback(() => {
    if (decayTimerRef.current !== null) {
      window.clearTimeout(decayTimerRef.current);
    }
    decayTimerRef.current = window.setTimeout(() => {
      startDecay();
    }, 440);
  }, [startDecay]);

  const triggerNext = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    stopDecay();
    setOverscrollProgress(1);
    setEntering(true);
    triggerTimerRef.current = window.setTimeout(() => {
      onNextRef.current();
    }, 180);
  }, [stopDecay]);

  useEffect(() => {
    triggeredRef.current = false;
    chargeRef.current = 0;
    setOverscrollProgress(0);
    setEntering(false);

    const isAtPageBottom = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight > window.innerHeight + 100;
      if (!scrollable) return false;
      return window.scrollY + window.innerHeight >= doc.scrollHeight - 24;
    };

    const isModalOpen = () => Boolean(document.querySelector('[role="dialog"]'));

    const onScroll = () => {
      const bottomNow = isAtPageBottom();
      setAtBottom(bottomNow);
      if (!bottomNow && chargeRef.current > 0 && !triggeredRef.current) {
        startDecay();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (triggeredRef.current || e.ctrlKey || isModalOpen()) return;
      const bottomNow = isAtPageBottom();
      setAtBottom(bottomNow);

      if (bottomNow && e.deltaY > 0) {
        stopDecay();
        const delta = Math.min(Math.max(e.deltaY, 18), 82);
        chargeRef.current = Math.min(OVERSCROLL_THRESHOLD, chargeRef.current + delta);
        const ratio = chargeRef.current / OVERSCROLL_THRESHOLD;
        setOverscrollProgress(ratio);

        if (ratio >= 1) {
          triggerNext();
        } else {
          scheduleDecay();
        }
      } else if (e.deltaY < 0 && chargeRef.current > 0) {
        chargeRef.current = Math.max(0, chargeRef.current + e.deltaY * 1.4);
        setOverscrollProgress(chargeRef.current / OVERSCROLL_THRESHOLD);
        if (chargeRef.current <= 0) {
          stopDecay();
        } else {
          scheduleDecay();
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (triggeredRef.current || isModalOpen()) return;
      touchLastYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (triggeredRef.current || isModalOpen() || touchLastYRef.current === null) return;
      const currentY = e.touches[0]?.clientY;
      if (currentY === undefined) return;
      const dy = touchLastYRef.current - currentY;
      touchLastYRef.current = currentY;

      const bottomNow = isAtPageBottom();
      setAtBottom(bottomNow);

      if (bottomNow && dy > 2) {
        stopDecay();
        const delta = Math.min(dy * 2.1, 64);
        chargeRef.current = Math.min(OVERSCROLL_THRESHOLD, chargeRef.current + delta);
        const ratio = chargeRef.current / OVERSCROLL_THRESHOLD;
        setOverscrollProgress(ratio);

        if (ratio >= 1) {
          triggerNext();
        }
      }
    };

    const onTouchEnd = () => {
      touchLastYRef.current = null;
      if (!triggeredRef.current && chargeRef.current > 0) {
        startDecay();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      stopDecay();
      if (triggerTimerRef.current !== null) {
        window.clearTimeout(triggerTimerRef.current);
      }
    };
  }, [nextPageTitle, scheduleDecay, startDecay, stopDecay, triggerNext]);

  const visualProgress = entering
    ? 1
    : overscrollProgress > 0
      ? 0.14 + overscrollProgress * 0.86
      : atBottom
        ? 0.14
        : 0;

  const pctDisplay = Math.round(overscrollProgress * 100);

  return (
    <>
      <section className={`relative text-[#0D2236] dark:text-white ${sectionClassName}`}>
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-10 sm:py-20">
          {/* Optional Editorial Closing Summary Row */}
          {(currentEyebrow || currentHeadline || currentSummary) && (
            <div className="flex flex-col items-start justify-between gap-6 border-b border-[#CADBEB]/85 pb-10 lg:flex-row lg:items-end lg:gap-10 dark:border-[#194356]/85">
              <div className="max-w-[46rem]">
                {currentEyebrow && (
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                    {currentEyebrow}
                  </p>
                )}
                {currentHeadline && (
                  <h2 className="mt-3 font-heading text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-white">
                    {currentHeadline}
                  </h2>
                )}
                {currentSummary && (
                  <p className="editorial-note mt-3.5 max-w-[64ch]">{currentSummary}</p>
                )}
              </div>

              {secondaryCtaLabel && onSecondary && (
                <div className="w-full sm:w-auto lg:shrink-0">
                  <NovaButton
                    label={secondaryCtaLabel}
                    variant="ghost-dark"
                    size="md"
                    onClick={onSecondary}
                    className="w-full sm:w-auto"
                  />
                </div>
              )}
            </div>
          )}

          {/* Interactive Next Page / Section Portal Card */}
          <div
            className={`${currentHeadline || currentSummary ? 'mt-8 sm:mt-10' : ''} group/portal relative overflow-hidden rounded-3xl border border-[#C6D9EA] bg-white/95 shadow-[0_24px_56px_-26px_rgba(10,58,107,0.18)] transition-colors duration-300 hover:border-[#2B7A34]/45 dark:border-[#1B4A5F] dark:bg-[#071D2B]/95 dark:shadow-[0_28px_64px_-28px_rgba(0,0,0,0.75)] dark:hover:border-[#F5B800]/45`}
          >
            {/* Top Metadata Strip (Clean Unboxed Typography, Zero Numbering) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0EBF4] px-6 py-4 sm:px-9 dark:border-[#153C4E]">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-semibold text-[#557585] dark:text-[#93B3C0]">
                <span className="text-[#2B7A34] dark:text-[#7CD649]">{nextSectionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {entering
                    ? `Opening ${nextPageTitle}…`
                    : overscrollProgress > 0
                      ? 'Keep scrolling to continue'
                      : atBottom
                        ? 'Keep scrolling down or click to continue'
                        : 'Scroll to the end of the page or click to continue'}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#0A3A6B] tabular-nums dark:text-[#F5B800]">
                {overscrollProgress > 0 ? (
                  <span>{pctDisplay}%</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#557585] dark:text-[#93B3C0]">
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Continue reading</span>
                  </span>
                )}
              </div>
            </div>

            {/* Main 2-Column Asymmetric Content Split */}
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Left: Primary Next-Section Invitation */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 lg:border-r lg:border-[#E0EBF4] dark:lg:border-[#153C4E]">
                <div>
                  <h3 className="font-heading text-[clamp(1.65rem,3vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-white">
                    {nextPageTitle}
                  </h3>
                  <p className="editorial-body mt-3.5 max-w-[52ch]">{nextPageSubtitle}</p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 pt-2">
                  <NovaButton
                    label={primaryCtaLabel}
                    variant="gold"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" />}
                    onClick={triggerNext}
                    className="w-full sm:w-auto"
                  />
                  <span className="font-prose text-xs text-[#5B7187] dark:text-[#8EAAB7]">
                    Scroll past the bottom to advance automatically.
                  </span>
                </div>
              </div>

              {/* Right: Clean Hairline-Divided Sub-Category Preview List (Zero Numbering) */}
              <div className="flex flex-col justify-center border-t border-[#E0EBF4] bg-[#F6FAFD]/75 px-6 py-4 sm:px-8 sm:py-5 lg:col-span-5 lg:border-t-0 dark:border-[#153C4E] dark:bg-[#051621]/75">
                <div className="divide-y divide-[#DFECF5] dark:divide-[#14394B]">
                  {previewItems.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={item.onClick ?? triggerNext}
                      className="group/row flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors first:pt-2 last:pb-2"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-2 w-2 shrink-0 rounded-full ${item.dotClass}`}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-heading text-[15px] font-bold tracking-[-0.015em] text-[#0A3A6B] transition-colors group-hover/row:text-[#2B7A34] dark:text-[#F4F9FA] dark:group-hover/row:text-[#F5B800]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 font-prose text-xs leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#7A96A8] transition-transform duration-200 group-hover/row:translate-x-1 group-hover/row:text-[#2B7A34] dark:text-[#6E92A4] dark:group-hover/row:text-[#F5B800]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom GPU-Composited Scroll Progress Bar */}
            <div className="h-1.5 w-full bg-[#E6EFF7] dark:bg-[#0D2B3D]" aria-hidden="true">
              <div
                style={{
                  transform: `scaleX(${visualProgress})`,
                  transformOrigin: 'left center',
                }}
                className="h-full w-full bg-gradient-to-r from-[#F5B800] via-[#3E9B45] to-[#0A3A6B] transition-transform duration-150 ease-out dark:from-[#F5B800] dark:via-[#7CD649] dark:to-[#5EEAD4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Viewport Transition Indicator (Visible ONLY While Overscrolling at Page Bottom) */}
      <AnimatePresence>
        {(overscrollProgress > 0.02 || entering) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: STUDIO_EASE }}
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
          >
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#C6D9EA] bg-white/95 px-5 py-3.5 shadow-[0_22px_50px_-14px_rgba(4,47,71,0.34)] backdrop-blur-xl dark:border-[#245A70] dark:bg-[#061C29]/95 dark:shadow-[0_24px_56px_-14px_rgba(0,0,0,0.88)]">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#2B7A34] uppercase dark:text-[#F5B800]">
                    {entering ? 'Opening' : nextSectionLabel}
                  </p>
                  <p className="truncate font-heading text-sm font-bold text-[#0A3A6B] dark:text-white">
                    {nextPageTitle}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-[#0A3A6B] tabular-nums dark:text-[#F5B800]">
                  {pctDisplay}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E3EDF5] dark:bg-[#103042]">
                <div
                  style={{
                    transform: `scaleX(${Math.max(0.04, overscrollProgress)})`,
                    transformOrigin: 'left center',
                  }}
                  className="h-full w-full bg-gradient-to-r from-[#F5B800] via-[#3E9B45] to-[#0A3A6B] transition-transform duration-100 ease-out dark:from-[#F5B800] dark:via-[#7CD649] dark:to-[#5EEAD4]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
