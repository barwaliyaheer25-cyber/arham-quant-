import { Activity, ArrowRight, Award, FileSearch, ShieldCheck } from 'lucide-react';
import { FIRM, FORT_FRAMEWORK, SERVICES } from '../data/researchData';
import { NavigateFn } from '../types/navigation';
import {
  DrawRule,
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';

interface HomePageProps {
  onNavigate: NavigateFn;
}

const DESK_LEDGER = [
  { label: 'SEBI Registration', value: FIRM.sebiReg },
  { label: 'BSE Enlistment', value: FIRM.bseEnlistment },
  { label: 'Research Framework', value: 'FORT Checklist' },
  { label: 'Strategies', value: 'SANKALP · EDGE · SHIFT' },
  { label: 'Client Fund Custody', value: 'None (Research Only)' },
];

const HOME_TOOLS = [
  {
    id: 'scorecard' as const,
    icon: Award,
    kicker: 'Quantitative Screen',
    title: 'NSE Stock Score',
    description:
      'Review a 0–100 rules-based score across 42 NSE companies mapped to the FORT format with indicative price zones and review conditions.',
    cta: 'Open NSE Stock Score',
  },
  {
    id: 'report' as const,
    icon: FileSearch,
    kicker: 'Report Structure',
    title: 'Sample Research Report',
    description:
      'Inspect a one-page hypothetical research report showing how entry corridors, risk ratings, horizon, and exit rules are presented.',
    cta: 'View Sample Report',
  },
  {
    id: 'predictor' as const,
    icon: Activity,
    kicker: 'Strategy Simulator',
    title: 'SANKALP Predictor',
    description:
      'See how SANKALP’s monthly stock-SIP approach works across cycles and simulate thousands of potential portfolio values and XIRR outcomes.',
    cta: 'Open SANKALP Predictor',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="overflow-x-clip bg-transparent text-[#0D2236] dark:text-[#F4F9FA]">
      {/* ── SECTION 1: HERO ── */}
      <section className="bg-arham-hero-glow relative overflow-hidden border-b border-[#DCE6F0]/80 pt-10 pb-14 sm:pt-24 sm:pb-24 dark:border-[#143748]/80">
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-10">
          <HeroEntrance delay={0.04}>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#B98A00] uppercase dark:text-[#F5B800]">
                {FIRM.brand} · {FIRM.tagline}
              </span>
              <span className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#62748A] uppercase sm:text-[11px] dark:text-[#95B4C2]">
                SEBI Registered Research Analyst · BSE Enlisted
              </span>
            </div>
          </HeroEntrance>

          <div className="mt-6 sm:mt-8">
            <TextReveal immediate delay={0.1}>
              <h1 className="max-w-[16ch] font-heading text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                Beyond the numbers.{' '}
                <span className="arham-hl inline-block text-[#2B7A34] dark:text-[#F5B800]">
                  Into the business.
                </span>
              </h1>
            </TextReveal>
          </div>

          <DrawRule delay={0.22} className="mt-8 bg-[#D4E2EE] sm:mt-11 dark:bg-[#1D4B5E]" />

          <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-between gap-7 sm:gap-8 lg:col-span-7">
              <HeroEntrance delay={0.26}>
                <p className="editorial-lead max-w-[40rem]">
                  ARHAM QUANT combines quantitative screening with analyst-led research to evaluate
                  investment opportunities through business fundamentals, growth prospects,
                  valuation, and market signals.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.32}>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <NovaButton
                    label="Explore Strategies"
                    variant="gold"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" />}
                    onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                    className="w-full sm:w-auto"
                  />
                  <NovaButton
                    label="How We Research"
                    variant="outline"
                    size="lg"
                    onClick={() => onNavigate('process')}
                    className="w-full sm:w-auto"
                  />
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.38}>
                <p className="font-mono text-[11px] leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                  Independent research only. No fund custody, no trade execution, and no assured
                  returns.
                </p>
              </HeroEntrance>
            </div>

            {/* Institutional Desk Ledger */}
            <HeroEntrance delay={0.32} y={18} className="lg:col-span-5">
              <SpotlightCard className="arham-glass rounded-2xl border border-[#D4E2EE] px-5 py-5 sm:px-7 sm:py-6 dark:border-[#1E4F63]">
                <div className="flex items-center justify-between border-b border-[#DCE6F0] pb-3.5 dark:border-[#163B4C]">
                  <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                    Desk Overview
                  </span>
                  <span className="font-mono text-[11px] text-[#62748A] dark:text-[#7E9FAD]">
                    {FIRM.tagline}
                  </span>
                </div>
                <dl className="divide-y divide-[#E2ECF4] dark:divide-[#133545]">
                  {DESK_LEDGER.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-xs sm:py-3 sm:text-[13px]"
                    >
                      <dt className="font-sans font-normal text-[#62748A] dark:text-[#8EAAB7]">
                        {item.label}
                      </dt>
                      <dd className="text-right font-mono font-semibold text-[#0D2236] dark:text-[#F4F9FA]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: RESEARCH INTRODUCTION & BRIEF FORT PREVIEW (NO ICONS) ── */}
      <section className="border-b border-[#DCE6F0]/75 bg-transparent py-16 sm:py-24 dark:border-[#143748]/75">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[44rem]">
              <ScrollReveal y={16}>
                <p className="editorial-kicker">Research Methodology</p>
              </ScrollReveal>
              <TextReveal delay={0.08} className="mt-3">
                <h2 className="font-heading text-[clamp(1.85rem,3.4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  A structured approach to equity research.
                </h2>
              </TextReveal>
              <ScrollReveal delay={0.14} y={14}>
                <p className="editorial-body mt-4">
                  Our research brings together quantitative analysis and qualitative assessment to
                  evaluate businesses, understand their prospects, and identify the factors that may
                  influence an investment view.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.18} y={16}>
              <NovaButton
                label="Explore How We Research"
                variant="outline"
                size="md"
                icon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onNavigate('process')}
                className="w-full sm:w-auto"
              />
            </ScrollReveal>
          </div>

          {/* Brief FORT Checklist Preview — Oversized Typographic Accent Initials, Zero Icons */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FORT_FRAMEWORK.map((pillar, idx) => (
              <ScrollReveal key={pillar.letter} delay={idx * 0.07} y={20}>
                <SpotlightCard className="arham-glass flex h-full flex-col justify-between rounded-2xl border border-[#D4E2EE] p-6 transition-transform duration-300 hover:-translate-y-0.5 dark:border-[#1B495C]">
                  <div>
                    <div className="flex items-baseline gap-3 border-b border-[#E2ECF4] pb-4 dark:border-[#163B4D]">
                      <span
                        className="font-heading text-5xl font-extrabold leading-none tracking-[-0.05em] select-none"
                        style={{ color: pillar.barColor }}
                        aria-hidden="true"
                      >
                        {pillar.letter}
                      </span>
                      <h3 className="font-heading text-base font-bold tracking-[-0.015em] text-[#0D2236] dark:text-[#F4F9FA]">
                        {pillar.name}
                      </h3>
                    </div>
                    <p className="mt-4 font-prose text-xs leading-relaxed text-[#355666] sm:text-[13.5px] dark:text-[#B4CCD5]">
                      {pillar.shortDesc}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-5 font-prose text-xs text-[#557585] dark:text-[#8EAAB7]">
            FORT acts as our internal research checklist—supporting consistent evaluation across
            companies without replacing analyst judgement.{' '}
            <button
              type="button"
              onClick={() => onNavigate('process')}
              className="font-semibold text-[#0A3A6B] underline decoration-[#D49800]/70 underline-offset-4 hover:text-[#2B7A34] dark:text-[#F5B800] dark:hover:text-white"
            >
              Read the complete FORT framework
            </button>
          </p>
        </div>
      </section>

      {/* ── SECTION 3: STRATEGIES (SANKALP · EDGE · SHIFT) ── */}
      <section className="border-b border-[#DCE6F0]/75 bg-transparent py-16 sm:py-24 dark:border-[#143748]/75">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <ScrollReveal y={16}>
                <p className="editorial-kicker">Research Strategies</p>
              </ScrollReveal>
              <TextReveal delay={0.08} className="mt-3">
                <h2 className="font-heading text-[clamp(1.85rem,3.3vw,2.95rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  Three distinct approaches to market participation.
                </h2>
              </TextReveal>
            </div>
            <ScrollReveal delay={0.14} y={16}>
              <NovaButton
                label="View All Strategies"
                variant="gold"
                size="md"
                icon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                className="w-full sm:w-auto"
              />
            </ScrollReveal>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <ScrollReveal key={svc.id} delay={idx * 0.08} y={24}>
                <SpotlightCard className="arham-glass group flex h-full flex-col justify-between rounded-2xl border border-[#D4E2EE] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-8 dark:border-[#1B495C]">
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#E2ECF4] pb-3.5 font-mono text-[11px] dark:border-[#163B4D]">
                      <span className="font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                        {svc.number}
                      </span>
                      <span className="text-[#557585] dark:text-[#8EAAB7]">
                        {svc.riskLevel} Risk · {svc.horizon}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0D2236] dark:text-white">
                      {svc.name}
                    </h3>
                    <p className="mt-2 font-sans text-sm font-semibold text-[#2B7A34] dark:text-[#7CD649]">
                      {svc.shortSummary}
                    </p>
                    <p className="editorial-note mt-3">{svc.intendedRole}</p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E2ECF4] pt-4 text-xs dark:border-[#173D4F]">
                    <button
                      type="button"
                      onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#F4F9FA] dark:hover:text-[#F5B800]"
                    >
                      Review {svc.name}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('desk', { deskTab: 'enquire', preselectMandate: svc.name })
                      }
                      className="min-h-[36px] font-semibold text-[#2B7A34] hover:underline dark:text-[#F5B800]"
                    >
                      Enquire
                    </button>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: RESEARCH TOOLS ── */}
      <section className="border-b border-[#DCE6F0]/75 bg-transparent py-16 sm:py-24 dark:border-[#143748]/75">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <ScrollReveal y={16}>
                <p className="editorial-kicker">Interactive Research Tools</p>
              </ScrollReveal>
              <TextReveal delay={0.08} className="mt-3">
                <h2 className="font-heading text-[clamp(1.85rem,3.3vw,2.95rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  Examine the research format before subscribing.
                </h2>
              </TextReveal>
            </div>
            <ScrollReveal delay={0.14} y={16}>
              <NovaButton
                label="Explore All Tools"
                variant="outline"
                size="md"
                icon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onNavigate('analytics', { analyticsTab: 'scorecard' })}
                className="w-full sm:w-auto"
              />
            </ScrollReveal>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {HOME_TOOLS.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <ScrollReveal key={tool.id} delay={idx * 0.08} y={22}>
                  <SpotlightCard className="arham-glass group flex h-full flex-col justify-between rounded-2xl border border-[#D4E2EE] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-8 dark:border-[#1B495C]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#B98A00] uppercase dark:text-[#F5B800]">
                          {tool.kicker}
                        </span>
                        <Icon className="h-4 w-4 text-[#0A3A6B] dark:text-[#5EEAD4]" />
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0D2236] dark:text-white">
                        {tool.title}
                      </h3>
                      <p className="editorial-note mt-3">{tool.description}</p>
                    </div>

                    <div className="mt-6 border-t border-[#E2ECF4] pt-4 dark:border-[#173D4F]">
                      <button
                        type="button"
                        onClick={() => onNavigate('analytics', { analyticsTab: tool.id })}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#F4F9FA] dark:hover:text-[#F5B800]"
                      >
                        {tool.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CLOSING BAND ── */}
      <section className="bg-arham-petrol text-[#0D2236] dark:text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-10 sm:py-24">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
            <div>
              <ScrollReveal y={16}>
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0A3A6B] dark:text-[#F5B800]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#3E9B45] dark:text-[#F5B800]" />
                  {FIRM.brand} · {FIRM.tagline}
                </p>
              </ScrollReveal>
              <TextReveal delay={0.1} className="mt-4">
                <h2 className="font-heading text-[clamp(2rem,4.6vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0A3A6B] dark:text-white">
                  Start with the research.
                </h2>
              </TextReveal>
            </div>

            <ScrollReveal delay={0.16} y={18} className="w-full sm:w-auto">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
                <NovaButton
                  label="How We Research"
                  variant="gold"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => onNavigate('process')}
                  className="w-full sm:w-auto"
                />
                <NovaButton
                  label="Make an Enquiry"
                  variant="ghost-dark"
                  size="lg"
                  onClick={() => onNavigate('desk', { deskTab: 'enquire' })}
                  className="w-full sm:w-auto"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
