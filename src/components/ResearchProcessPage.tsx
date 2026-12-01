import { ArrowRight } from 'lucide-react';
import {
  FORT_FRAMEWORK,
  PHILOSOPHY_PILLARS,
  RESEARCH_JOURNEY,
  ScreeningStageId,
} from '../data/researchData';
import { useTheme } from '../context/ThemeContext';
import { NavigateFn } from '../types/navigation';
import {
  DrawRule,
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';
import ResearchProcessShowcase from './ResearchProcessShowcase';

interface ResearchProcessPageProps {
  onStageChange?: (id: ScreeningStageId) => void;
  onNavigate: NavigateFn;
}

export default function ResearchProcessPage({
  onStageChange,
  onNavigate,
}: ResearchProcessPageProps) {
  const { isDark } = useTheme();

  return (
    <div className="min-h-[84vh] bg-transparent pb-20 text-[#052436] sm:pb-24 dark:text-[#F4F9FA]">
      {/* 1. Masthead & Research Philosophy Intro */}
      <section className="bg-arham-hero-glow border-b border-[#CBE0E8]/80 dark:border-[#143748]/80">
        <div className="mx-auto max-w-[1360px] px-4 pt-10 pb-10 sm:px-10 sm:pt-20 sm:pb-14">
          <HeroEntrance delay={0.04}>
            <p className="editorial-kicker">ARHAM QUANT · How We Research</p>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-3.5">
            <h1 className="font-heading text-[clamp(2rem,4.6vw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#052436] dark:text-[#F4F9FA]">
              Quantitative Screening. Analyst-Led Validation.
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.18}>
            <p className="editorial-lead mt-4 max-w-[46rem] sm:mt-5">
              Quantitative research screens the market and measures financial quality, valuation,
              and risk consistently across companies. Qualitative research investigates the
              underlying business, interprets context, and validates whether the numbers are
              durable. Together, both disciplines form every investment view we publish.
            </p>
          </HeroEntrance>
        </div>
      </section>

      {/* 2. Five-Stage Research Journey */}
      <section className="mx-auto max-w-[1360px] px-4 pt-12 sm:px-10 sm:pt-16">
        <ScrollReveal y={18}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2E7412] uppercase dark:text-[#63B631]">
                End-to-End Research Workflow
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                Five stages from market scan to ongoing review
              </h2>
            </div>
            <p className="max-w-md font-prose text-xs leading-relaxed text-[#557585] sm:text-[13px] dark:text-[#8EAAB7]">
              Every candidate follows the same documented sequence before entering coverage—and
              remains under active scrutiny after publication.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-6">
          <DrawRule className="bg-[#529E26]/65 dark:bg-[#63B631]/65" />
          <div className="arham-glass grid divide-y divide-[#CBE0E8] border-x border-b border-[#CBE0E8] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0 dark:divide-[#173D4F] dark:border-[#173D4F]">
            {RESEARCH_JOURNEY.map((stage, idx) => (
              <ScrollReveal key={stage.step} delay={idx * 0.05} y={18}>
                <SpotlightCard className="flex h-full flex-col justify-between p-5 transition-colors hover:bg-white/45 sm:p-6 dark:hover:bg-[#092434]/45">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#A87600] dark:text-[#F5B800]">
                      {stage.step}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                      {stage.title}
                    </h3>
                    <p className="editorial-note mt-2.5">{stage.summary}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The FORT Framework (Typographic Initials Only — Strictly Zero Icons) */}
      <section className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-10 sm:pt-20">
        <ScrollReveal y={20}>
          <div className="arham-glass border border-[#C6DCE5] p-6 sm:p-10 dark:border-[#1E4F63]">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#A87600] uppercase dark:text-[#F5B800]">
                  The FORT Framework
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#052436] sm:text-4xl dark:text-[#F4F9FA]">
                  Fundamentals. Outlook. Risk. Trend / Trigger.
                </h2>
                <p className="editorial-body mt-3.5 max-w-[60ch]">
                  FORT is our practical research checklist for evaluating equity opportunities
                  across four connected lenses. Each pillar pairs measurable quantitative indicators
                  with structured qualitative assessment.
                </p>
              </div>
              <div className="arham-glass-sub border-l-[3px] border-l-[#0A3A6B] p-4 sm:p-5 lg:col-span-5 dark:border-l-[#F5B800]">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                  How to Read FORT
                </p>
                <p className="mt-2 font-prose text-xs leading-[1.75] text-[#355666] sm:text-[13px] dark:text-[#C2D8E0]">
                  FORT is a research checklist—not a mechanical formula, shortcut, or replacement
                  for analyst judgement. It brings consistency to our process and helps reduce blind
                  spots, without eliminating market risk or assuring investment outcomes.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Four FORT Pillar Cards — Oversized Accent Typographic Initial + Regular Heading Word */}
        <div className="mt-6 space-y-5">
          {FORT_FRAMEWORK.map((pillar, idx) => {
            const accentColor = isDark ? pillar.accentDark : pillar.accentLight;
            return (
              <ScrollReveal key={pillar.letter} delay={idx * 0.06} y={20}>
                <article className="arham-glass border border-[#C6DCE5] dark:border-[#1B495C]">
                  {/* Top Bar Accent */}
                  <div className="h-[3px] w-full" style={{ backgroundColor: pillar.barColor }} />

                  <div className="grid lg:grid-cols-12">
                    {/* Left Identity & Core Question Column */}
                    <div className="arham-glass-sub flex flex-col justify-between border-b border-[#CBE0E8] p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-[#173D4F]">
                      <div>
                        <div className="flex items-baseline gap-3.5">
                          <span
                            aria-hidden="true"
                            style={{ color: accentColor }}
                            className="font-heading text-6xl font-extrabold leading-none tracking-[-0.04em] select-none sm:text-7xl"
                          >
                            {pillar.letter}
                          </span>
                          <div>
                            <h3 className="font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-2xl dark:text-[#F4F9FA]">
                              {pillar.name}
                            </h3>
                            <p className="mt-0.5 font-mono text-[10.5px] text-[#557585] dark:text-[#8EAAB7]">
                              FORT Pillar 0{idx + 1}
                            </p>
                          </div>
                        </div>

                        <p className="mt-5 font-heading text-sm font-bold leading-snug text-[#052436] sm:text-[15px] dark:text-white">
                          “{pillar.coreQuestion}”
                        </p>
                        <p className="editorial-note mt-2.5">{pillar.purpose}</p>
                      </div>

                      {pillar.scopeNote && (
                        <p className="mt-5 border-t border-[#D5E6ED] pt-3.5 font-prose text-[11.5px] leading-relaxed text-[#456676] dark:border-[#153A4C] dark:text-[#9BB8C4]">
                          <strong className="font-sans font-semibold text-[#052436] dark:text-white">
                            Scope boundary:
                          </strong>{' '}
                          {pillar.scopeNote}
                        </p>
                      )}
                    </div>

                    {/* Right Quantitative vs. Qualitative Breakdown */}
                    <div className="grid divide-y divide-[#DCEAF0] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-8 dark:divide-[#153A4C]">
                      <div className="p-6 sm:p-8">
                        <p
                          style={{ color: accentColor }}
                          className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                        >
                          Quantitative Indicators
                        </p>
                        <ul className="mt-4 space-y-2.5 font-prose text-[13.5px] leading-[1.7] text-[#2C4C5B] dark:text-[#C8DCE3]">
                          {pillar.quantIndicators.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                style={{ backgroundColor: pillar.barColor }}
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 sm:p-8">
                        <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#557585] uppercase dark:text-[#8EAAB7]">
                          Qualitative Assessment
                        </p>
                        <ul className="mt-4 space-y-2.5 font-prose text-[13.5px] leading-[1.7] text-[#2C4C5B] dark:text-[#C8DCE3]">
                          {pillar.qualAssessment.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A3A6B] dark:bg-[#F5B800]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 4. Why a Consistent Research Process Matters */}
      <section className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-10 sm:pt-20">
        <ScrollReveal y={18}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2E7412] uppercase dark:text-[#63B631]">
                Research Discipline
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                Why a consistent process matters
              </h2>
            </div>
            <p className="max-w-md font-prose text-xs leading-relaxed text-[#557585] sm:text-[13px] dark:text-[#8EAAB7]">
              Market narratives shift rapidly. Documented standards help keep stock evaluation
              grounded in verifiable business evidence and explicit risk limits.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-6">
          <DrawRule className="bg-[#CBE0E8] dark:bg-[#1A495A]" />
          <div className="arham-glass grid divide-y divide-[#CBE0E8] border-x border-b border-[#CBE0E8] md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-[#173D4F] dark:border-[#173D4F]">
            {PHILOSOPHY_PILLARS.map((item, idx) => (
              <ScrollReveal key={item.num} delay={idx * 0.06} y={18}>
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <span className="font-mono text-xs font-bold text-[#A87600] dark:text-[#F5B800]">
                    {item.num}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                    {item.title}
                  </h3>
                  <p className="editorial-note mt-2.5">{item.body}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pass-vs-Skip Screening Illustration */}
      <section className="relative bg-transparent pt-6">
        <ResearchProcessShowcase
          mode="full"
          onStageChange={onStageChange}
          onNavigate={onNavigate}
        />
      </section>

      {/* 5. Closing CTA Band */}
      <section className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-10 sm:pt-12">
        <ScrollReveal y={24}>
          <div className="arham-glass border border-[#C6DCE5] p-6 sm:p-11 dark:border-[#1E4F63]">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold text-[#A87600] dark:text-[#F5B800]">
                  ARHAM QUANT · Research. Clarity. Conviction.
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                  See how our research translates into strategies and reports.
                </h2>
                <p className="editorial-note mt-2.5 max-w-[58ch]">
                  Compare SANKALP, EDGE, and SHIFT side by side, explore our Sample Research Report,
                  or reach out directly to our research desk.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <NovaButton
                  label="Explore Strategies"
                  variant="gold"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                  className="w-full sm:w-auto"
                />
                <NovaButton
                  label="Make an Enquiry"
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('desk', { deskTab: 'enquire' })}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
