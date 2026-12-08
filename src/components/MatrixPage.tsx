import { ArrowRight, Compass } from 'lucide-react';
import { COMPARISON_ROWS, SERVICES } from '../data/researchData';
import { NavigateFn } from '../types/navigation';
import {
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface MatrixPageProps {
  onNavigate: NavigateFn;
}

export default function MatrixPage({ onNavigate }: MatrixPageProps) {
  return (
    <div className="min-h-[84vh] bg-transparent text-[#052436] dark:text-[#F4F9FA]">
      {/* ── SECTION 1: MATRIX MASTHEAD ── */}
      <section className="border-b border-[#D8E5F0] bg-white dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12">
          <HeroEntrance delay={0.04}>
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:text-[#F5B800]">
              ARHAM QUANT · Side-by-Side Overview
            </p>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-3">
            <h1 className="font-heading text-[clamp(1.85rem,6vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
              Product Comparison Matrix
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.16}>
            <p className="editorial-lead mt-4 max-w-[46rem] sm:mt-5">
              Compare SANKALP, EDGE, and SHIFT side by side across product type, investment
              approach, risk considerations, portfolio structure, and ongoing review cadence. Select
              any product to explore its full dedicated page.
            </p>
          </HeroEntrance>

          {/* Direct Links to Individual Product Pages + Matcher */}
          <HeroEntrance delay={0.22} className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => onNavigate(svc.id)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBE0E8] bg-[#F4F8FC] px-4 py-2 font-heading text-xs font-extrabold tracking-[0.02em] whitespace-nowrap text-[#0A3A6B] transition-colors hover:border-[#0A3A6B] hover:bg-[#EAF1FB] dark:border-[#173D4F] dark:bg-[#071D2B] dark:text-[#F4F9FA] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]"
              >
                {svc.name}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('matcher')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#D49800]/45 bg-[#FFF6DC] px-4 py-2 font-sans text-xs font-semibold whitespace-nowrap text-[#9A7200] transition-colors hover:border-[#B98A00] dark:border-[#F5B800]/35 dark:bg-[#2B2410] dark:text-[#F5B800]"
            >
              <Compass className="h-3.5 w-3.5 shrink-0" />
              Product Matcher Quiz
            </button>
          </HeroEntrance>
        </div>
      </section>

      {/* ── SECTION 2: FULL COMPARISON MATRIX TABLE ── */}
      <section className="mx-auto max-w-[1360px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:px-12">
        <ScrollReveal y={18}>
          <div className="arham-glass overflow-hidden rounded-3xl border border-[#C6DCE5] dark:border-[#173D4F]">
            <div className="arham-glass-sub flex flex-wrap items-end justify-between gap-3 border-b border-[#CBE0E8] px-6 py-5 sm:px-8 sm:py-6 dark:border-[#173D4F]">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                  8 Core Parameters
                </p>
                <h2 className="mt-1 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-[#F4F9FA]">
                  SANKALP vs. EDGE vs. SHIFT
                </h2>
              </div>
              <p className="font-mono text-[10.5px] text-[#62748A] md:hidden dark:text-[#8EAAB7]">
                Swipe horizontally to compare all columns →
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-[13px]">
                <thead>
                  <tr className="bg-arham-petrol border-b border-[#CBE0E8] font-mono text-[11px] text-[#355666] uppercase dark:border-[#1A495A] dark:text-[#C2D8E0]">
                    <th className="w-[18%] px-5 py-3.5 font-semibold sm:px-6">Parameter</th>
                    <th className="w-[27%] px-5 py-3.5 sm:px-6">
                      <button
                        type="button"
                        onClick={() => onNavigate('sankalp')}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#2B7A34] underline-offset-4 hover:underline dark:text-[#63B631]"
                      >
                        SANKALP
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="w-[27%] px-5 py-3.5 sm:px-6">
                      <button
                        type="button"
                        onClick={() => onNavigate('edge')}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#0A3A6B] underline-offset-4 hover:underline dark:text-[#8CC4FF]"
                      >
                        EDGE
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="w-[28%] px-5 py-3.5 sm:px-6">
                      <button
                        type="button"
                        onClick={() => onNavigate('shift')}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#B98A00] underline-offset-4 hover:underline dark:text-[#F5B800]"
                      >
                        SHIFT
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCEAF0] dark:divide-[#153A4C]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.metric}
                      className="hover:bg-[#F5F9FD] dark:hover:bg-[#0B2A3C]/50"
                    >
                      <td className="px-5 py-3.5 align-top font-semibold text-[#052436] sm:px-6 dark:text-[#F4F9FA]">
                        {row.metric}
                      </td>
                      <td className="px-5 py-3.5 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                        {row.sankalp}
                      </td>
                      <td className="px-5 py-3.5 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                        {row.edge}
                      </td>
                      <td className="px-5 py-3.5 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                        {row.shift}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* ── SECTION 3: EXPLORE INDIVIDUAL PRODUCT PAGES ── */}
        <div className="mt-14 border-t border-[#DCE6F0] pt-12 sm:mt-16 sm:pt-14 dark:border-[#143748]">
          <ScrollReveal y={16}>
            <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
              Dedicated Product Pages
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
              Dive Deeper Into Each Research Product
            </h2>
          </ScrollReveal>

          {/* Mobile Borderless Product Directory (< md) */}
          <div className="mt-6 divide-y divide-[#DCE6F0] border-y border-[#DCE6F0] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]">
            {SERVICES.map((svc) => (
              <div key={svc.id} className="py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-heading text-lg font-extrabold text-[#0A3A6B] dark:text-[#F4F9FA]">
                      {svc.name}
                    </h3>
                    {svc.subHeading && (
                      <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                        {svc.subHeading}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                    Risk: {svc.riskLevel}
                  </span>
                </div>
                <p className="editorial-note mt-1.5">{svc.shortSummary}</p>
                <div className="mt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.id)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 font-sans text-xs font-bold text-[#0A3A6B] dark:text-[#F5B800]"
                  >
                    Open {svc.name} Page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 3-Column Product Directory (md+) */}
          <div className="mt-8 hidden items-stretch gap-6 md:grid md:grid-cols-3">
            {SERVICES.map((svc, idx) => {
              const accentTop =
                svc.id === 'sankalp'
                  ? 'border-t-[#3E9B45] dark:border-t-[#7CD649]'
                  : svc.id === 'edge'
                    ? 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]'
                    : 'border-t-[#D39B12] dark:border-t-[#F5B800]';

              return (
                <ScrollReveal key={svc.id} delay={idx * 0.06} y={16} className="h-full">
                  <SpotlightCard
                    className={`arham-glass flex h-full flex-col justify-between rounded-3xl border border-[#D4E2EE] border-t-4 p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-[#1B495C] ${accentTop}`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <h3 className="font-heading text-xl font-extrabold text-[#0A3A6B] dark:text-[#F4F9FA]">
                            {svc.name}
                          </h3>
                          {svc.subHeading && (
                            <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                              {svc.subHeading}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                          {svc.riskLevel}
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-semibold italic leading-relaxed text-[#2E7412] dark:text-[#63B631]">
                        {svc.shortSummary}
                      </p>
                      <p className="editorial-note mt-2.5">{svc.subtitle}</p>
                    </div>

                    <div className="mt-6 flex items-center gap-2.5 border-t border-[#E2ECF4] pt-4 dark:border-[#153A4C]">
                      <NovaButton
                        label={`View ${svc.name}`}
                        variant="primary"
                        size="sm"
                        icon={<ArrowRight className="h-3.5 w-3.5" />}
                        onClick={() => onNavigate(svc.id)}
                        className="flex-1"
                      />
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: NEXT-PAGE TRANSITION ── */}
      <NextPageTransition
        key="matrix-to-matcher"
        nextSectionLabel="Up Next · Research Products"
        nextPageTitle="Product Matcher Quiz"
        nextPageSubtitle="Answer three quick questions to discover which Arham Quant research product—or combination of products—aligns with your preferred investment style."
        primaryCtaLabel="Open Product Matcher Quiz"
        onNext={() => onNavigate('matcher')}
        previewItems={[
          {
            title: 'Portfolio Objectives',
            subtitle:
              'Choose between long-term compounding, growth momentum, contrarian themes, or a blended approach.',
            dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
            onClick: () => onNavigate('matcher'),
          },
          {
            title: 'Preferred Investment Style',
            subtitle:
              'Match fundamental investing, fundamental + momentum, or thematic & contrarian allocation.',
            dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
            onClick: () => onNavigate('matcher'),
          },
          {
            title: 'Single Products & Combinations',
            subtitle:
              'Explore SANKALP, EDGE, SHIFT, or structured multi-product combinations tailored to your answers.',
            dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
            onClick: () => onNavigate('matcher'),
          },
        ]}
      />
    </div>
  );
}
