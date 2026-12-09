import { ArrowRight } from 'lucide-react';
import { NovaButton } from './MotionPrimitives';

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
  return (
    <section className={`relative text-[#0D2236] dark:text-white ${sectionClassName}`}>
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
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

        {/* Click-Only Next Page / Section Card */}
        <div
          className={`${currentHeadline || currentSummary ? 'mt-8 sm:mt-10' : ''} group/portal relative overflow-hidden rounded-3xl border border-[#C6D9EA] bg-white/95 shadow-[0_24px_56px_-26px_rgba(10,58,107,0.18)] transition-colors duration-300 hover:border-[#2B7A34]/45 dark:border-[#1B4A5F] dark:bg-[#071D2B]/95 dark:shadow-[0_28px_64px_-28px_rgba(0,0,0,0.75)] dark:hover:border-[#F5B800]/45`}
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left: Primary Next-Section Invitation */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 lg:border-r lg:border-[#E0EBF4] dark:lg:border-[#153C4E]">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                  {nextSectionLabel}
                </p>
                <h3 className="mt-3 font-heading text-[clamp(1.65rem,3vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-white">
                  {nextPageTitle}
                </h3>
                <p className="editorial-body mt-3.5 max-w-[52ch]">{nextPageSubtitle}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 pt-2 sm:mt-7">
                <NovaButton
                  label={primaryCtaLabel}
                  variant="gold"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  onClick={onNext}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            {/* Right: Clean Hairline-Divided Sub-Category Preview List (Desktop lg+ only) */}
            <div className="hidden flex-col justify-center border-t border-[#E0EBF4] bg-[#F6FAFD]/75 px-6 py-5 sm:px-8 sm:py-5 lg:col-span-5 lg:flex lg:border-t-0 dark:border-[#153C4E] dark:bg-[#051621]/75">
              <div className="divide-y divide-[#DFECF5] dark:divide-[#14394B]">
                {previewItems.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={item.onClick ?? onNext}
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
        </div>
      </div>
    </section>
  );
}
