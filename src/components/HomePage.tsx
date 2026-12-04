import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { FIRM } from '../data/researchData';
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

interface JourneyStage {
  step: string;
  title: string;
  description: string;
  chipClass: string;
  topBorderClass: string;
}

interface FortCategory {
  id: string;
  titlePrefix: string;
  initial: 'F' | 'O' | 'R' | 'T';
  titleSuffix: string;
  fullTitle: string;
  examines: string;
  isDarkCard?: boolean;
  cardSurfaceClass: string;
  initialClass: string;
  headingTextClass: string;
  subTextClass: string;
  strongLabelClass: string;
  indexTextClass: string;
  quantBoxClass: string;
  quantLabelClass: string;
  quantDotClass: string;
  qualBoxClass: string;
  qualLabelClass: string;
  qualDotClass: string;
  listTextClass: string;
  coreBoxClass: string;
  coreLabelClass: string;
  coreTextClass: string;
  noteBoxClass: string;
  noteTextClass: string;
  quantitative: string[];
  qualitative: string[];
  coreQuestion?: string;
  additionalNote?: string;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    title: 'Define & Scan',
    description: 'Establish the investible universe and apply quantitative filters.',
    chipClass: 'bg-[#EAF1FB] text-[#0A3A6B] dark:bg-[#122A45] dark:text-[#8CC4FF]',
    topBorderClass: 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]',
  },
  {
    step: '02',
    title: 'Quantitative Research',
    description:
      'Measure relevant FORT indicators to compare companies, filter the universe, and shortlist opportunities.',
    chipClass: 'bg-[#EAF6E8] text-[#2B7A34] dark:bg-[#12301F] dark:text-[#7CD649]',
    topBorderClass: 'border-t-[#3E9B45] dark:border-t-[#7CD649]',
  },
  {
    step: '03',
    title: 'Qualitative Research',
    description: 'Investigate the business, test assumptions, and challenge the numbers.',
    chipClass: 'bg-[#FFF6DC] text-[#9A7200] dark:bg-[#2F2814] dark:text-[#F5B800]',
    topBorderClass: 'border-t-[#D39B12] dark:border-t-[#F5B800]',
  },
  {
    step: '04',
    title: 'Investment View',
    description: 'Bring evidence, valuation, risks, and conviction together.',
    chipClass: 'bg-[#E5F4F2] text-[#0F6E6A] dark:bg-[#0D2E32] dark:text-[#5EEAD4]',
    topBorderClass: 'border-t-[#0F766E] dark:border-t-[#5EEAD4]',
  },
  {
    step: '05',
    title: 'Review & Refresh',
    description: 'Track results, triggers, and changes to the investment thesis.',
    chipClass: 'bg-[#EEF3F9] text-[#042F47] dark:bg-[#13293D] dark:text-[#A9CF38]',
    topBorderClass: 'border-t-[#2B7A34] dark:border-t-[#A9CF38]',
  },
];

const FORT_CATEGORIES: FortCategory[] = [
  {
    id: 'fort-fundamental-soundness',
    titlePrefix: '',
    initial: 'F',
    titleSuffix: 'undamental Soundness',
    fullTitle: 'Fundamental Soundness',
    examines: 'The strength and quality of the business.',
    cardSurfaceClass:
      'border-[#D4E2EE] bg-white dark:border-[#1C4A5E] dark:bg-[#071D2B]',
    initialClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    headingTextClass: 'text-[#042F47] dark:text-white',
    subTextClass: 'text-[#2A3D4F] dark:text-[#D5E6EC]',
    strongLabelClass: 'text-[#0A3A6B] dark:text-[#F5B800]',
    indexTextClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    quantBoxClass:
      'border-[#D4E3F3] bg-[#F4F8FD] dark:border-[#173E56] dark:bg-[#0B2233]/90',
    quantLabelClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantDotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
    qualBoxClass:
      'border-[#DCEAD9] bg-[#F5FAF4] dark:border-[#19402B] dark:bg-[#0B231A]/90',
    qualLabelClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    qualDotClass: 'bg-[#B98A00] dark:bg-[#F5B800]',
    listTextClass: 'text-[#2A3D4F] dark:text-[#C7DCE5]',
    coreBoxClass:
      'border-[#E7D49A] bg-[#FFF6DC]/85 dark:border-[#F5B800]/30 dark:bg-[#241E0E]/85',
    coreLabelClass: 'text-[#9A7200] dark:text-[#F5B800]',
    coreTextClass: 'text-[#0D2236] dark:text-[#F4F9FA]',
    noteBoxClass: '',
    noteTextClass: '',
    quantitative: [
      'ROCE, ROE, and operating margins',
      'Revenue and PAT growth, and cash-flow conversion',
      'Debt/equity and interest coverage',
      'Promoter holding, pledge, and ownership changes',
    ],
    qualitative: [
      'Business model, competitive strength, and industry position',
      'Management credibility, governance, and capital allocation',
      'Sustainability of profitability and quality of ownership',
    ],
    coreQuestion:
      'Is the company financially sound, fundamentally strong, and supported by credible ownership?',
  },
  {
    id: 'fort-growth-outlook',
    titlePrefix: 'Growth ',
    initial: 'O',
    titleSuffix: 'utlook',
    fullTitle: 'Growth Outlook',
    examines: 'Growth visibility and durability.',
    isDarkCard: true,
    cardSurfaceClass:
      'border-[#0A3A6B] bg-[#042F47] text-white dark:border-[#245A82] dark:bg-[#0A2942]',
    initialClass: 'text-[#A9CF38]',
    headingTextClass: 'text-white',
    subTextClass: 'text-[#D3E4EF]',
    strongLabelClass: 'text-[#F5C533]',
    indexTextClass: 'text-[#A9CF38]',
    quantBoxClass: 'border-white/15 bg-white/[0.06]',
    quantLabelClass: 'text-[#8CC4FF]',
    quantDotClass: 'bg-[#A9CF38]',
    qualBoxClass: 'border-white/15 bg-white/[0.06]',
    qualLabelClass: 'text-[#A9CF38]',
    qualDotClass: 'bg-[#F5C533]',
    listTextClass: 'text-[#DCEBF4]',
    coreBoxClass: 'border-[#F2B705]/35 bg-[#F2B705]/12',
    coreLabelClass: 'text-[#F5C533]',
    coreTextClass: 'text-white',
    noteBoxClass: '',
    noteTextClass: '',
    quantitative: [
      '3–5 year revenue, EBITDA/operating margin, and PAT CAGR',
      'Latest quarterly and annual growth and margin trends',
      'Consistency and earnings volatility',
      'Forward P/E, PEG, and estimate revisions',
    ],
    qualitative: [
      'Drivers and sustainability of historical growth',
      'Growth runway and competitive durability',
      'Results against management commentary and expectations',
      'Market sentiment and credibility of future earnings expectations',
    ],
    coreQuestion:
      'Can the company sustain growth, and are expectations supported by performance?',
  },
  {
    id: 'fort-market-risk',
    titlePrefix: 'Market ',
    initial: 'R',
    titleSuffix: 'isk',
    fullTitle: 'Market Risk',
    examines: 'Price and valuation risk.',
    cardSurfaceClass:
      'border-[#C3DEC0] bg-[#EAF6E8] dark:border-[#1E533C] dark:bg-[#0B241C]',
    initialClass: 'text-[#A67800] dark:text-[#F5B800]',
    headingTextClass: 'text-[#042F47] dark:text-white',
    subTextClass: 'text-[#233F3A] dark:text-[#CDE3DC]',
    strongLabelClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    indexTextClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    quantBoxClass:
      'border-[#CBE3C8] bg-white/85 dark:border-[#1B4A38] dark:bg-[#071A14]/85',
    quantLabelClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantDotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
    qualBoxClass:
      'border-[#CBE3C8] bg-white/85 dark:border-[#1B4A38] dark:bg-[#071A14]/85',
    qualLabelClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    qualDotClass: 'bg-[#B98A00] dark:bg-[#F5B800]',
    listTextClass: 'text-[#253D47] dark:text-[#C7DCE5]',
    coreBoxClass: '',
    coreLabelClass: '',
    coreTextClass: '',
    noteBoxClass:
      'border-[#CBE3C8] bg-white/75 dark:border-[#1B4A38] dark:bg-[#071A14]/75',
    noteTextClass: 'text-[#35555B] dark:text-[#A9C9C0]',
    quantitative: [
      'Beta and standard deviation',
      'Maximum drawdown and downside deviation',
      'Sharpe and Sortino',
      'P/E, P/B, and EV/EBITDA relative to history and peers',
      'PEG and valuation-implied growth',
    ],
    qualitative: [
      'Expectations already reflected in the price',
      'Valuation comfort relative to growth quality and durability',
      'Multiple-compression and downside risk',
      'Margin of safety',
    ],
    additionalNote:
      'Business, financial, and governance risks are also considered under Fundamentals.',
  },
  {
    id: 'fort-investment-trigger',
    titlePrefix: 'Investment ',
    initial: 'T',
    titleSuffix: 'rigger',
    fullTitle: 'Investment Trigger',
    examines: 'What may change the investment case.',
    cardSurfaceClass:
      'border-[#E7D49A] bg-[#FFF6DC] dark:border-[#245A68] dark:bg-[#0A222D]',
    initialClass: 'text-[#0F6E6A] dark:text-[#A9CF38]',
    headingTextClass: 'text-[#042F47] dark:text-white',
    subTextClass: 'text-[#334452] dark:text-[#D1E3EB]',
    strongLabelClass: 'text-[#9A7200] dark:text-[#F5B800]',
    indexTextClass: 'text-[#9A7200] dark:text-[#F5B800]',
    quantBoxClass:
      'border-[#EAE0BF] bg-white/90 dark:border-[#1B4958] dark:bg-[#071922]/85',
    quantLabelClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantDotClass: 'bg-[#0F6E6A] dark:bg-[#A9CF38]',
    qualBoxClass:
      'border-[#EAE0BF] bg-white/90 dark:border-[#1B4958] dark:bg-[#071922]/85',
    qualLabelClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    qualDotClass: 'bg-[#B98A00] dark:bg-[#F5B800]',
    listTextClass: 'text-[#2A3D4F] dark:text-[#C7DCE5]',
    coreBoxClass:
      'border-[#D5C38A] bg-white/90 dark:border-[#F5B800]/30 dark:bg-[#1E1A0D]/80',
    coreLabelClass: 'text-[#9A7200] dark:text-[#F5B800]',
    coreTextClass: 'text-[#0D2236] dark:text-[#F4F9FA]',
    noteBoxClass: '',
    noteTextClass: '',
    quantitative: [
      'Price trend and relative strength',
      'Earnings revisions and estimate momentum',
      'Volume and delivery',
      'Institutional ownership changes',
      'Sector and industry performance',
    ],
    qualitative: [
      'Orders, contracts, and customer wins',
      'Capacity commissioning and ramp-up',
      'Product launches and strategic initiatives',
      'Regulatory or policy developments',
      'Industry events and potential inflection points',
    ],
    coreQuestion: 'Are momentum or catalysts supporting the opportunity?',
  },
];

const CONSISTENCY_POINTS = [
  {
    step: '01',
    title: 'Fewer blind spots',
    body: 'A shared checklist helps prevent important questions from being overlooked.',
    cardTint:
      'border-[#CBE3C8] bg-[#EAF6E8]/75 dark:border-[#1E4A32] dark:bg-[#0C2419]/80',
    numTint: 'bg-white/90 text-[#2B7A34] dark:bg-[#123322] dark:text-[#7CD649]',
  },
  {
    step: '02',
    title: 'Consistency across analysts',
    body: 'Common questions support a repeatable research process.',
    cardTint:
      'border-[#C8DCF2] bg-[#EAF1FB]/80 dark:border-[#1B3E60] dark:bg-[#0C2136]/80',
    numTint: 'bg-white/90 text-[#0A3A6B] dark:bg-[#122D48] dark:text-[#8CC4FF]',
  },
  {
    step: '03',
    title: 'Discipline over narratives',
    body: 'Research returns to fundamentals, evidence, valuation, and risk rather than relying on an appealing story.',
    cardTint:
      'border-[#ECD9A2] bg-[#FFF6DC]/80 dark:border-[#4A3B14] dark:bg-[#241E0E]/80',
    numTint: 'bg-white/90 text-[#9A7200] dark:bg-[#332A12] dark:text-[#F5B800]',
  },
] as const;

export default function HomePage({ onNavigate }: HomePageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-clip bg-transparent text-[#0D2236] dark:text-[#F4F9FA]">
      {/* ── SECTION 1: HOMEPAGE HERO (Original ARHAM QUANT Hero Glow, Typography & Proportions) ── */}
      <section className="bg-arham-hero-glow relative border-b border-[#DCE6F0]/80 pt-10 pb-16 sm:pt-20 sm:pb-22 dark:border-[#143748]/80">
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-10">
          <HeroEntrance delay={0.04}>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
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
                <span className="inline-block bg-gradient-to-r from-[#2B7A34] via-[#3E9B45] to-[#79B51F] bg-clip-text text-transparent dark:from-[#F5B800] dark:via-[#FACC15] dark:to-[#A9CF38]">
                  Into the business.
                </span>
              </h1>
            </TextReveal>
          </div>

          <DrawRule delay={0.22} className="mt-8 bg-[#D4E2EE] sm:mt-10 dark:bg-[#1D4B5E]" />

          <div className="mt-7 max-w-[46rem] space-y-6 sm:mt-9 sm:space-y-7">
            <HeroEntrance delay={0.26}>
              <p className="editorial-lead">
                ARHAM QUANT combines quantitative screening with analyst-led research to evaluate
                investment opportunities through business fundamentals, growth prospects, valuation,
                and market signals.
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.32}>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <NovaButton
                  label="Explore Strategies"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                  className="w-full sm:w-auto"
                />
                <NovaButton
                  label="How We Research"
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection('how-we-research')}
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
        </div>
      </section>

      {/* ── SECTION 2: ABOUT ARHAM QUANT & RESEARCH APPROACH (Soft Sky Contrast Band) ── */}
      <section
        id="how-we-research"
        className="border-b border-[#D5E3F1] bg-[#EAF1FB]/65 py-14 sm:py-20 dark:border-[#143748]/80 dark:bg-[#061A28]/80"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="max-w-[50rem]">
            <ScrollReveal y={14}>
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                About ARHAM QUANT · How We Research
              </span>
            </ScrollReveal>
            <TextReveal delay={0.08} className="mt-4">
              <h2 className="font-heading text-[clamp(1.85rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                A structured approach to equity research.
              </h2>
            </TextReveal>
            <ScrollReveal delay={0.14} y={12}>
              <p className="editorial-lead mt-4">
                ARHAM QUANT brings together quantitative screening and qualitative fundamental
                research to evaluate businesses, understand their prospects, and identify the
                factors that may influence an investment view.
              </p>
            </ScrollReveal>
          </div>

          <DrawRule delay={0.1} className="my-9 bg-[#CADCF0] sm:my-12 dark:bg-[#1A4354]" />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <ScrollReveal y={14}>
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                  Research Approach
                </p>
                <h3 className="mt-3 font-heading text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  Screen with data. Validate with understanding.
                </h3>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.08} y={14}>
                <div className="rounded-2xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_14px_34px_-22px_rgba(10,58,107,0.14)] sm:p-8 dark:border-[#1B495C] dark:bg-[#082132]/90">
                  <p className="editorial-body">
                    Our process begins with data—quantitative research helps us measure, scan the
                    investment universe, identify patterns, compare companies, and shortlist
                    opportunities. Qualitative research then investigates the business behind the
                    numbers—its competitive position, management, growth drivers, and risks—testing
                    assumptions and challenging what the data appears to show.
                  </p>
                  <p className="mt-5 border-t border-[#E2ECF4] pt-5 font-heading text-[15px] font-bold text-[#2B7A34] dark:border-[#173D4F] dark:text-[#F5B800]">
                    Together, these research lenses support a structured, evidence-led investment
                    view.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: RESEARCH JOURNEY — FIVE HORIZONTAL CARDS ── */}
      <section
        id="research-journey"
        className="border-b border-[#DCE6F0]/80 bg-white/90 py-14 sm:py-20 dark:border-[#143748]/80 dark:bg-[#04131E]"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[46rem]">
              <ScrollReveal y={14}>
                <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                  Research Journey
                </span>
              </ScrollReveal>
              <TextReveal delay={0.08} className="mt-4">
                <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  Five ordered stages from screening to ongoing review.
                </h2>
              </TextReveal>
            </div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#62748A] uppercase dark:text-[#8EAAB7]">
              Stages 01 — 05
            </p>
          </div>

          <ol
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            aria-label="Research journey stages"
          >
            {JOURNEY_STAGES.map((stage, idx) => (
              <ScrollReveal key={stage.step} delay={idx * 0.05} y={16}>
                <li
                  className={`flex h-full flex-col justify-between rounded-2xl border border-[#D4E2EE] border-t-[3px] bg-white p-5 shadow-[0_12px_28px_-20px_rgba(10,58,107,0.14)] transition-transform duration-300 hover:-translate-y-1 sm:p-6 dark:border-[#1A4356] dark:bg-[#071D2B] ${stage.topBorderClass}`}
                >
                  <div>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.08em] tabular-nums ${stage.chipClass}`}
                    >
                      {stage.step}
                    </span>
                    <h3 className="mt-3.5 font-heading text-base font-extrabold leading-snug tracking-[-0.015em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 font-prose text-[13.5px] leading-relaxed text-[#355666] dark:text-[#B4CCD5]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>

          <ScrollReveal delay={0.14} y={12}>
            <div className="mt-6 rounded-2xl border border-[#E7D49A] bg-[#FFF6DC] px-6 py-4 dark:border-[#F5B800]/35 dark:bg-[#241E0E]/85">
              <p className="font-heading text-sm font-bold tracking-[-0.01em] text-[#8E6900] sm:text-base dark:text-[#F5B800]">
                FORT is applied throughout the journey—not added as a final scorecard.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 4: FORT — ARHAM SECURE STYLE STICKY CARD STACK SCROLL ── */}
      <section
        id="fort-framework"
        className="border-b border-[#DCE6F0]/80 bg-[#F4F8FB] py-16 sm:py-24 dark:border-[#143748]/80 dark:bg-[#031018]"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 xl:gap-16">
            {/* LEFT ASIDE: Sticky Editorial Intro (mirrors arhamsecure.com .wi-aside) */}
            <div className="lg:sticky lg:top-[112px]">
              <ScrollReveal y={14}>
                <span className="inline-flex items-center rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649]">
                  FORT Framework
                </span>
              </ScrollReveal>

              <TextReveal delay={0.08} className="mt-4">
                <h2 className="font-heading text-[clamp(1.85rem,3.2vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  A consistent framework for{' '}
                  <span className="text-[#2B7A34] dark:text-[#F5B800]">
                    asking the right questions.
                  </span>
                </h2>
              </TextReveal>

              <ScrollReveal delay={0.14} y={12}>
                <p className="editorial-lead mt-4 max-w-[44ch]">
                  We use FORT—Fundamental Soundness, Growth Outlook, Market Risk, and Investment
                  Trigger—as a practical research framework. It helps organize the questions we ask
                  about a business, its growth prospects, valuation, risks, and potential
                  developments.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.18} y={10}>
                <p className="mt-6 border-t border-[#D4E2EE] pt-4 font-prose text-xs leading-relaxed text-[#557585] sm:text-[13px] dark:border-[#163B4D] dark:text-[#8EAAB7]">
                  Note: Indicators and questions may vary by sector, business model, and stage of
                  the cycle.
                </p>
              </ScrollReveal>
            </div>

            {/* RIGHT STACK: Pure CSS Sticky Stacking Cards (mirrors arhamsecure.com .wi-stack + .wi-card) */}
            <div className="grid gap-7 pb-6">
              {FORT_CATEGORIES.map((category, idx) => (
                <article
                  key={category.id}
                  id={category.id}
                  style={
                    {
                      '--i': idx,
                      zIndex: idx + 1,
                    } as CSSProperties
                  }
                  className={`sticky top-[calc(76px+var(--i)*10px)] flex flex-col justify-between rounded-2xl border p-6 shadow-[0_-18px_40px_-28px_rgba(3,42,55,0.34)] transition-shadow duration-300 sm:p-7 lg:top-[calc(94px+var(--i)*18px)] lg:p-8 dark:shadow-[0_-18px_42px_-24px_rgba(0,0,0,0.85)] ${category.cardSurfaceClass}`}
                >
                  {/* Card Meta + Heading with Refined Uppercase F / O / R / T Initial */}
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3
                        aria-label={category.fullTitle}
                        className={`font-heading text-[1.45rem] font-extrabold leading-tight tracking-[-0.025em] sm:text-[1.72rem] ${category.headingTextClass}`}
                      >
                        {category.titlePrefix}
                        <span
                          className={`inline-block text-[1.28em] font-black leading-none tracking-[-0.02em] ${category.initialClass}`}
                        >
                          {category.initial}
                        </span>
                        {category.titleSuffix}
                      </h3>
                      <span
                        className={`font-mono text-[11px] font-bold tracking-[0.14em] uppercase tabular-nums ${category.indexTextClass}`}
                      >
                        0{idx + 1} / 0{FORT_CATEGORIES.length}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 font-sans text-[14.5px] leading-relaxed sm:text-[15px] ${category.subTextClass}`}
                    >
                      <strong className={`font-semibold ${category.strongLabelClass}`}>
                        What it examines:
                      </strong>{' '}
                      {category.examines}
                    </p>

                    {/* Quantitative & Qualitative Columns */}
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className={`rounded-xl border p-4 sm:p-5 ${category.quantBoxClass}`}>
                        <p
                          className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${category.quantLabelClass}`}
                        >
                          Quantitative indicators may include
                        </p>
                        <ul
                          className={`mt-3 space-y-2 text-[13px] leading-relaxed sm:text-[13.5px] ${category.listTextClass}`}
                        >
                          {category.quantitative.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${category.quantDotClass}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={`rounded-xl border p-4 sm:p-5 ${category.qualBoxClass}`}>
                        <p
                          className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${category.qualLabelClass}`}
                        >
                          Qualitative assessment may include
                        </p>
                        <ul
                          className={`mt-3 space-y-2 text-[13px] leading-relaxed sm:text-[13.5px] ${category.listTextClass}`}
                        >
                          {category.qualitative.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${category.qualDotClass}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Core Question or Scope Note */}
                  {category.coreQuestion && (
                    <div className={`mt-4 rounded-xl border px-4 py-3.5 sm:px-5 ${category.coreBoxClass}`}>
                      <p className={`font-sans text-[13.5px] leading-relaxed sm:text-sm ${category.coreTextClass}`}>
                        <strong className={`font-semibold ${category.coreLabelClass}`}>
                          Core question:
                        </strong>{' '}
                        {category.coreQuestion}
                      </p>
                    </div>
                  )}

                  {category.additionalNote && (
                    <div className={`mt-4 rounded-xl border px-4 py-3.5 sm:px-5 ${category.noteBoxClass}`}>
                      <p className={`font-prose text-[13px] leading-relaxed sm:text-[13.5px] ${category.noteTextClass}`}>
                        {category.additionalNote}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: ROLE OF FORT (Original Deep Navy Gradient Contrast Band) ── */}
      <section className="bg-gradient-to-br from-[#0A3A6B] via-[#063154] to-[#042F47] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <ScrollReveal y={16}>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full border border-[#F2B705]/40 bg-[#F2B705]/15 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#F5C533] uppercase">
                  Research Discipline
                </span>
                <h2 className="mt-4 font-heading text-[clamp(1.6rem,2.9vw,2.45rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
                  FORT is our research discipline—not a shortcut to an investment decision.
                </h2>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <p className="font-prose text-[15.5px] leading-[1.82] text-[#D4E4EF]">
                  Quantitative analysis helps measure and screen. Qualitative research helps
                  interpret and validate. FORT connects both through a consistent set of
                  questions—supporting analyst judgement without replacing it or automatically
                  determining an investment decision.
                </p>
                <p className="rounded-xl border border-[#F5C533]/25 bg-white/[0.06] px-5 py-4 font-heading text-[15.5px] font-bold text-[#F5C533]">
                  Markets and narratives will change. The discipline behind our research should not.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 6: CONSISTENCY & DISCIPLINE (Original Mint · Sky · Cream Cards) ── */}
      <section className="border-b border-[#DCE6F0]/80 bg-[#F4F8F5] py-14 sm:py-20 dark:border-[#143748]/80 dark:bg-[#051722]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <ScrollReveal y={14}>
            <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
              Consistency &amp; Discipline
            </span>
          </ScrollReveal>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {CONSISTENCY_POINTS.map((point, idx) => (
              <ScrollReveal key={point.title} delay={idx * 0.06} y={14}>
                <SpotlightCard
                  className={`flex h-full flex-col rounded-2xl border p-6 shadow-[0_12px_30px_-20px_rgba(10,58,107,0.12)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-7 ${point.cardTint}`}
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold ${point.numTint}`}
                  >
                    {point.step}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-extrabold tracking-[-0.02em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                    {point.title}
                  </h3>
                  <p className="editorial-note mt-2.5">{point.body}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: CLOSING BAND (Original ARHAM Petrol Atmospheric Band) ── */}
      <section className="bg-arham-petrol text-[#0D2236] dark:text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-10 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
            <div className="max-w-[44rem]">
              <ScrollReveal y={14}>
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                  {FIRM.brand}
                </p>
              </ScrollReveal>
              <TextReveal delay={0.1} className="mt-3">
                <h2 className="font-heading text-[clamp(2rem,4.4vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-white">
                  Research. Clarity. Conviction.
                </h2>
              </TextReveal>
              <ScrollReveal delay={0.14} y={12}>
                <p className="editorial-note mt-4 max-w-[60ch]">
                  Our objective is to make research structured, consistent, and evidence-led. FORT
                  helps structure questions, challenge assumptions, and reduce avoidable research
                  errors. It does not eliminate risk or assure investment outcomes.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.16} y={14} className="w-full sm:w-auto">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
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
