import { useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { NavigateFn } from '../types/navigation';
import {
  DrawRule,
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  STUDIO_EASE,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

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
    description:
      'Define the investible universe and use initial quantitative filters to identify companies worth researching.',
    chipClass: 'bg-[#EAF1FB] text-[#0A3A6B] dark:bg-[#122A45] dark:text-[#8CC4FF]',
    topBorderClass: 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]',
  },
  {
    step: '02',
    title: 'Quantitative Research',
    description:
      'Evaluate shortlisted companies using FORT indicators to measure their fundamentals, outlook, risk, and triggers.',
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
    cardSurfaceClass:
      'border-[#C5DAF0] bg-[#EAF1FB] dark:border-[#1E4A70] dark:bg-[#0A2238]',
    initialClass: 'text-[#1557A0] dark:text-[#8CC4FF]',
    headingTextClass: 'text-[#042F47] dark:text-white',
    subTextClass: 'text-[#253F56] dark:text-[#D3E4EF]',
    strongLabelClass: 'text-[#0A3A6B] dark:text-[#F5B800]',
    indexTextClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantBoxClass:
      'border-[#CBE0F4] bg-white/85 dark:border-[#1B4266] dark:bg-[#071A2C]/85',
    quantLabelClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantDotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
    qualBoxClass:
      'border-[#CBE0F4] bg-white/85 dark:border-[#1B4266] dark:bg-[#071A2C]/85',
    qualLabelClass: 'text-[#2B7A34] dark:text-[#7CD649]',
    qualDotClass: 'bg-[#B98A00] dark:bg-[#F5B800]',
    listTextClass: 'text-[#264056] dark:text-[#D1E3EB]',
    coreBoxClass:
      'border-[#E7D49A] bg-[#FFF6DC]/90 dark:border-[#F5B800]/30 dark:bg-[#241E0E]/85',
    coreLabelClass: 'text-[#9A7200] dark:text-[#F5B800]',
    coreTextClass: 'text-[#0D2236] dark:text-[#F4F9FA]',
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
      'border-[#ECC7C7] bg-[#FDF1F1] dark:border-[#562A36] dark:bg-[#231218]',
    initialClass: 'text-[#B43434] dark:text-[#FCA5A5]',
    headingTextClass: 'text-[#042F47] dark:text-white',
    subTextClass: 'text-[#4A2C30] dark:text-[#E8D2D6]',
    strongLabelClass: 'text-[#9E2B2B] dark:text-[#FCA5A5]',
    indexTextClass: 'text-[#B43434] dark:text-[#FCA5A5]',
    quantBoxClass:
      'border-[#EED2D2] bg-white/88 dark:border-[#4A2630] dark:bg-[#190D11]/85',
    quantLabelClass: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    quantDotClass: 'bg-[#B43434] dark:bg-[#FCA5A5]',
    qualBoxClass:
      'border-[#EED2D2] bg-white/88 dark:border-[#4A2630] dark:bg-[#190D11]/85',
    qualLabelClass: 'text-[#9E2B2B] dark:text-[#FCA5A5]',
    qualDotClass: 'bg-[#B98A00] dark:bg-[#F5B800]',
    listTextClass: 'text-[#3A2B30] dark:text-[#DFCFD3]',
    coreBoxClass:
      'border-[#E7BABA] bg-white/90 dark:border-[#6A3240] dark:bg-[#190D11]/85',
    coreLabelClass: 'text-[#9E2B2B] dark:text-[#FCA5A5]',
    coreTextClass: 'text-[#0D2236] dark:text-[#F4F9FA]',
    noteBoxClass: '',
    noteTextClass: '',
    quantitative: [
      'Beta and standard deviation',
      'Maximum drawdown and downside deviation',
      'P/E, P/B, and EV/EBITDA relative to history and peers',
      'PEG and valuation-implied growth',
    ],
    qualitative: [
      'Expectations already reflected in the price',
      'Valuation comfort relative to growth quality and durability',
      'Multiple-compression and downside risk',
      'Margin of safety',
    ],
    coreQuestion:
      'Is the current market price justified by the company’s growth prospects, and what downside risk could investors face if expectations are not met?',
  },
  {
    id: 'fort-investment-trigger',
    titlePrefix: 'Investment ',
    initial: 'T',
    titleSuffix: 'rigger',
    fullTitle: 'Investment Trigger',
    examines: 'What may change the investment case.',
    cardSurfaceClass:
      'border-[#C3DEC0] bg-[#EAF6E8] dark:border-[#1E533C] dark:bg-[#0B241C]',
    initialClass: 'text-[#2B7A34] dark:text-[#A9CF38]',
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
    coreBoxClass:
      'border-[#C8DFC6] bg-white/90 dark:border-[#7CD649]/30 dark:bg-[#081F17]/85',
    coreLabelClass: 'text-[#2B7A34] dark:text-[#A9CF38]',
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
  const [mobileFortIdx, setMobileFortIdx] = useState(0);
  const activeMobileFort = FORT_CATEGORIES[mobileFortIdx] ?? FORT_CATEGORIES[0];
  const nextMobileFortIdx = (mobileFortIdx + 1) % FORT_CATEGORIES.length;
  const nextMobileFort = FORT_CATEGORIES[nextMobileFortIdx];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-clip bg-transparent text-[#0D2236] dark:text-[#F4F9FA]">
      {/* ── SECTION 1: HOMEPAGE HERO ── */}
      <section className="relative border-b border-[#D8E5F0] bg-white py-12 sm:py-16 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-20 dark:border-[#143748] dark:bg-[#031018]">
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <HeroEntrance delay={0.04}>
            <div className="flex flex-wrap items-center justify-start gap-2 sm:justify-end sm:gap-4">
              <span className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-[#62748A] uppercase sm:text-[11px] dark:text-[#95B4C2]">
                SEBI Registered Research Analyst · BSE Enlisted
              </span>
            </div>
          </HeroEntrance>

          <div className="mt-5 sm:mt-8">
            <TextReveal immediate delay={0.1}>
              <h1 className="max-w-[18ch] font-heading text-[clamp(2rem,7.6vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                Research. Clarity.{' '}
                <span className="inline-block text-[#2B7A34] dark:text-[#F5B800]">
                  Conviction.
                </span>
              </h1>
            </TextReveal>
          </div>

          <DrawRule delay={0.22} className="mt-7 bg-[#D4E2EE] sm:mt-10 dark:bg-[#1D4B5E]" />

          <div className="mt-6 max-w-[46rem] space-y-5 sm:mt-9 sm:space-y-7">
            <HeroEntrance delay={0.26}>
              <div className="space-y-4">
                <p className="editorial-lead">
                  Markets move on numbers, narratives, and expectations. We look beyond the noise.
                </p>
                <p className="editorial-body">
                  At Arham Quant, quantitative precision meets fundamental research to uncover
                  opportunities, assess risks, and identify what the market may be overlooking.
                </p>
                <p className="editorial-body">
                  Our systematic, independent, evidence-led process turns complexity into
                  clarity—and clarity into conviction.
                </p>
              </div>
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
                Independent research. Evidence-led insights. Disciplined investment decisions.
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: ABOUT ARHAM QUANT & RESEARCH APPROACH ── */}
      <section
        id="how-we-research"
        className="border-b border-[#D5E3F1] bg-[#F2F6FA] py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-20 dark:border-[#143748] dark:bg-[#061A28]"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[50rem]">
            <ScrollReveal y={14}>
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800] dark:max-sm:bg-transparent">
                How We Research
              </span>
            </ScrollReveal>
            <TextReveal delay={0.08} className="mt-4">
              <h2 className="font-heading text-[clamp(1.65rem,5.4vw,3.1rem)] font-extrabold leading-[1.09] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                A structured approach to equity research.
              </h2>
            </TextReveal>
            <ScrollReveal delay={0.14} y={12}>
              <p className="editorial-lead mt-4">
                ARHAM QUANT brings together quantitative research and models with qualitative
                fundamental research to evaluate businesses, understand their prospects, and
                identify the factors that may influence an investment view.
              </p>
            </ScrollReveal>
          </div>

          <DrawRule delay={0.1} className="my-10 bg-[#CADCF0] sm:my-12 dark:bg-[#1A4354]" />

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <ScrollReveal y={14}>
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                  Our Approach
                </p>
                <h3 className="mt-3 font-heading text-[clamp(1.4rem,4.5vw,2.2rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  Screen with data. Validate with understanding.
                </h3>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.08} y={14}>
                <div className="rounded-2xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_14px_34px_-22px_rgba(10,58,107,0.14)] max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:p-0 max-sm:shadow-none sm:p-8 dark:border-[#1B495C] dark:bg-[#082132]/90 dark:max-sm:bg-transparent">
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

      {/* ── SECTION 3: RESEARCH PROCESS — FIVE HORIZONTAL CARDS ── */}
      <section
        id="research-journey"
        className="border-b border-[#D8E5F0] bg-white py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-20 dark:border-[#143748] dark:bg-[#04131E]"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[46rem]">
            <ScrollReveal y={14}>
              <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF] dark:max-sm:bg-transparent">
                Research Process
              </span>
            </ScrollReveal>
            <TextReveal delay={0.08} className="mt-4">
              <h2 className="font-heading text-[clamp(1.6rem,5.2vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                From Screening to Conviction.
              </h2>
            </TextReveal>
            <ScrollReveal delay={0.14} y={12}>
              <p className="editorial-lead mt-3">
                Five stages. One disciplined research process. FORT at every step.
              </p>
            </ScrollReveal>
          </div>

          {/* Mobile Clean Borderless Numbered List (< md) — Zero Stacked Card Boxes */}
          <ol
            className="mt-8 divide-y divide-[#E2ECF4] border-y border-[#E2ECF4] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]"
            aria-label="Research process stages"
          >
            {JOURNEY_STAGES.map((stage) => (
              <li key={stage.step} className="flex items-start gap-4 py-4">
                <span className="mt-0.5 w-6 shrink-0 font-mono text-xs font-bold text-[#9A7200] tabular-nums dark:text-[#F5B800]">
                  {stage.step}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                    {stage.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Desktop / Tablet Five Horizontal Cards (md+) */}
          <ul
            className="mt-8 hidden items-stretch gap-4 md:grid md:grid-cols-2 lg:grid-cols-5"
            aria-label="Research process stages"
          >
            {JOURNEY_STAGES.map((stage, idx) => (
              <ScrollReveal key={stage.step} delay={idx * 0.05} y={16} className="h-full">
                <li
                  className={`flex h-full flex-col justify-between rounded-2xl border border-[#D4E2EE] border-t-[3px] bg-white p-6 shadow-[0_12px_28px_-20px_rgba(10,58,107,0.14)] transition-transform duration-300 hover:-translate-y-1 dark:border-[#1A4356] dark:bg-[#071D2B] ${stage.topBorderClass}`}
                >
                  <div>
                    <h3 className="font-heading text-base font-extrabold leading-snug tracking-[-0.015em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 font-prose text-[13.5px] leading-relaxed text-[#355666] dark:text-[#B4CCD5]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ul>

          <ScrollReveal delay={0.14} y={12}>
            <div className="mt-6 rounded-2xl border border-[#E7D49A] bg-[#FFF6DC] px-6 py-4 max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:px-0 max-sm:py-1 dark:border-[#F5B800]/35 dark:bg-[#241E0E]/85 dark:max-sm:bg-transparent">
              <p className="font-heading text-sm font-bold tracking-[-0.01em] text-[#8E6900] sm:text-base dark:text-[#F5B800]">
                FORT is applied throughout the process—not added as a final scorecard.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 4: FORT — STICKY CARD STACK SCROLL ── */}
      <section
        id="fort-framework"
        className="border-b border-[#D8E5F0] bg-[#F4F8FB] py-14 sm:py-20 lg:py-24 dark:border-[#143748] dark:bg-[#031018]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 xl:gap-16">
            {/* LEFT ASIDE: Sticky Editorial Intro */}
            <div className="lg:sticky lg:top-[104px]">
              <ScrollReveal y={14}>
                <span className="inline-flex items-center rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649] dark:max-sm:bg-transparent">
                  FORT Framework
                </span>
              </ScrollReveal>

              <TextReveal delay={0.08} className="mt-4">
                <h2 className="font-heading text-[clamp(1.65rem,5.4vw,2.85rem)] font-extrabold leading-[1.09] tracking-[-0.03em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  A consistent framework for{' '}
                  <span className="text-[#2B7A34] dark:text-[#F5B800]">
                    asking the right questions.
                  </span>
                </h2>
              </TextReveal>

              <ScrollReveal delay={0.14} y={12}>
                <p className="editorial-lead mt-4 max-w-[44ch]">
                  FORT brings structure to our research by connecting financial evidence, business
                  context, market conditions, and emerging opportunities into a disciplined
                  investment view.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.18} y={10}>
                <p className="mt-6 border-t border-[#D4E2EE] pt-4 font-prose text-xs leading-relaxed text-[#557585] sm:text-[13px] dark:border-[#163B4D] dark:text-[#8EAAB7]">
                  Note: Indicators and questions may vary by sector, business model, and stage of
                  the cycle.
                </p>
              </ScrollReveal>
            </div>

            {/* MOBILE FOCUSED F / O / R / T SWITCHER (< lg) — One Calm Pillar at a Time */}
            <div className="lg:hidden">
              <div
                role="tablist"
                aria-label="FORT Framework pillars"
                className="grid grid-cols-[1.32fr_1fr_0.82fr_0.96fr] gap-1 rounded-2xl border border-[#D4E2EE] bg-white p-1 sm:grid-cols-4 sm:gap-1.5 sm:p-1.5 dark:border-[#1A4356] dark:bg-[#071D2B]"
              >
                {FORT_CATEGORIES.map((cat, idx) => {
                  const selected = idx === mobileFortIdx;
                  const shortLabel =
                    cat.initial === 'F'
                      ? 'Fundamental'
                      : cat.initial === 'O'
                        ? 'Outlook'
                        : cat.initial === 'R'
                          ? 'Risk'
                          : 'Trigger';
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMobileFortIdx(idx)}
                      className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-xl px-1.5 py-1.5 transition-colors ${
                        selected
                          ? 'bg-[#0A3A6B] text-white shadow-sm dark:bg-[#F5B800] dark:text-[#031018]'
                          : 'text-[#466275] hover:bg-[#F2F6FA] dark:text-[#9BB8C4] dark:hover:bg-[#0B2536]'
                      }`}
                    >
                      <span className="font-heading text-base font-black leading-none">
                        {cat.initial}
                      </span>
                      <span
                        className={`mt-1 whitespace-nowrap font-sans text-[9.5px] font-semibold leading-none tracking-[-0.02em] sm:text-[11px] ${
                          selected
                            ? 'text-white/90 dark:text-[#031018]/85'
                            : 'text-[#62748A] dark:text-[#8EAAB7]'
                        }`}
                      >
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.article
                  key={activeMobileFort.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: STUDIO_EASE }}
                  className={`mt-4 rounded-2xl border p-6 ${activeMobileFort.cardSurfaceClass}`}
                >
                  <h3
                    aria-label={activeMobileFort.fullTitle}
                    className={`font-heading text-xl font-extrabold leading-tight tracking-[-0.025em] ${activeMobileFort.headingTextClass}`}
                  >
                    {activeMobileFort.titlePrefix}
                    <span
                      className={`inline-block text-[1.24em] font-black leading-none tracking-[-0.02em] ${activeMobileFort.initialClass}`}
                    >
                      {activeMobileFort.initial}
                    </span>
                    {activeMobileFort.titleSuffix}
                  </h3>

                  <p className={`mt-2.5 font-sans text-sm leading-relaxed ${activeMobileFort.subTextClass}`}>
                    <strong className={`font-semibold ${activeMobileFort.strongLabelClass}`}>
                      What it examines:
                    </strong>{' '}
                    {activeMobileFort.examines}
                  </p>

                  <div className="mt-5 space-y-5">
                    <div className="border-t border-current/10 pt-4">
                      <p
                        className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${activeMobileFort.quantLabelClass}`}
                      >
                        Quantitative indicators may include
                      </p>
                      <ul
                        className={`mt-2.5 space-y-2 text-[13.5px] leading-relaxed ${activeMobileFort.listTextClass}`}
                      >
                        {activeMobileFort.quantitative.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${activeMobileFort.quantDotClass}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-current/10 pt-4">
                      <p
                        className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${activeMobileFort.qualLabelClass}`}
                      >
                        Qualitative assessment may include
                      </p>
                      <ul
                        className={`mt-2.5 space-y-2 text-[13.5px] leading-relaxed ${activeMobileFort.listTextClass}`}
                      >
                        {activeMobileFort.qualitative.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${activeMobileFort.qualDotClass}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {activeMobileFort.coreQuestion && (
                    <div className={`mt-5 rounded-xl border px-4 py-3.5 ${activeMobileFort.coreBoxClass}`}>
                      <p className={`font-sans text-[13.5px] leading-relaxed ${activeMobileFort.coreTextClass}`}>
                        <strong className={`font-semibold ${activeMobileFort.coreLabelClass}`}>
                          Core question:
                        </strong>{' '}
                        {activeMobileFort.coreQuestion}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-4">
                    <span className="font-mono text-[11px] font-semibold text-[#62748A] tabular-nums dark:text-[#8EAAB7]">
                      {mobileFortIdx + 1} / {FORT_CATEGORIES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileFortIdx(nextMobileFortIdx)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-sans text-xs font-bold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#F5B800]"
                    >
                      <span>Next: {nextMobileFort.fullTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* RIGHT STACK: Pure CSS Sticky Stacking Cards (Desktop lg+) */}
            <div className="hidden gap-7 pb-6 lg:grid">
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
                  className={`flex flex-col justify-between rounded-2xl border p-6 shadow-[0_-18px_40px_-28px_rgba(3,42,55,0.34)] transition-shadow duration-300 sm:p-7 lg:sticky lg:top-[calc(88px+var(--i)*16px)] lg:p-8 dark:shadow-[0_-18px_42px_-24px_rgba(0,0,0,0.85)] ${category.cardSurfaceClass}`}
                >
                  {/* Card Meta + Heading with Refined Uppercase F / O / R / T Initial */}
                  <div>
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

                    <p
                      className={`mt-2.5 font-sans text-[14.5px] leading-relaxed sm:text-[15px] ${category.subTextClass}`}
                    >
                      <strong className={`font-semibold ${category.strongLabelClass}`}>
                        What it examines:
                      </strong>{' '}
                      {category.examines}
                    </p>

                    {/* Quantitative & Qualitative Columns (Hairline-divided on <sm for calm reading; boxed on sm+) */}
                    <div className="mt-5 grid gap-5 sm:gap-4 md:grid-cols-2">
                      <div
                        className={`rounded-xl border p-4 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 sm:p-5 dark:max-sm:bg-transparent ${category.quantBoxClass}`}
                      >
                        <p
                          className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${category.quantLabelClass}`}
                        >
                          Quantitative indicators may include
                        </p>
                        <ul
                          className={`mt-2.5 space-y-2 text-[13px] leading-relaxed sm:mt-3 sm:text-[13.5px] ${category.listTextClass}`}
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

                      <div
                        className={`rounded-xl border p-4 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 sm:p-5 dark:max-sm:bg-transparent ${category.qualBoxClass}`}
                      >
                        <p
                          className={`font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase ${category.qualLabelClass}`}
                        >
                          Qualitative assessment may include
                        </p>
                        <ul
                          className={`mt-2.5 space-y-2 text-[13px] leading-relaxed sm:mt-3 sm:text-[13.5px] ${category.listTextClass}`}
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
                    <div className={`mt-5 rounded-xl border px-4 py-3.5 sm:mt-4 sm:px-5 ${category.coreBoxClass}`}>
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

      {/* ── SECTION 5: RESEARCH DISCIPLINE + CONSISTENCY & DISCIPLINE (Unified Full-Viewport Band) ── */}
      <section className="border-b border-[#D8E5F0] bg-white py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-16 dark:border-[#143748] dark:bg-[#051722]">
        <div className="mx-auto w-full max-w-[1360px] space-y-10 px-5 sm:px-8 lg:space-y-10 lg:px-12">
          <ScrollReveal y={16}>
            <div className="rounded-3xl bg-[#072C4C] p-6 text-white shadow-[0_24px_56px_-28px_rgba(4,47,71,0.45)] sm:p-10 lg:p-12">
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
                  <p className="font-prose text-[15px] leading-[1.82] text-[#D4E4EF]">
                    Quantitative analysis helps measure and screen. Qualitative research helps
                    interpret and validate. FORT connects both through a consistent set of
                    questions—supporting analyst judgement without replacing it or automatically
                    determining an investment decision.
                  </p>
                  <p className="rounded-xl border border-[#F5C533]/25 bg-white/[0.06] px-5 py-4 font-heading text-[15px] font-bold text-[#F5C533]">
                    Markets and narratives will change. The discipline behind our research should
                    not.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal y={14}>
              <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF] dark:max-sm:bg-transparent">
                Consistency &amp; Discipline
              </span>
            </ScrollReveal>

            {/* Mobile Clean Borderless Editorial Rows (< md) */}
            <div className="mt-4 divide-y divide-[#E2ECF4] border-y border-[#E2ECF4] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]">
              {CONSISTENCY_POINTS.map((point) => (
                <div key={point.title} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 w-6 shrink-0 font-mono text-xs font-bold text-[#9A7200] tabular-nums dark:text-[#F5B800]">
                    {point.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-extrabold tracking-[-0.02em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                      {point.title}
                    </h3>
                    <p className="editorial-note mt-1.5">{point.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Tinted Cards (md+) */}
            <div className="mt-5 hidden items-stretch gap-5 md:grid md:grid-cols-3">
              {CONSISTENCY_POINTS.map((point, idx) => (
                <ScrollReveal key={point.title} delay={idx * 0.06} y={14} className="h-full">
                  <SpotlightCard
                    className={`flex h-full flex-col rounded-2xl border p-6 shadow-[0_12px_30px_-20px_rgba(10,58,107,0.12)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-7 ${point.cardTint}`}
                  >
                    <h3 className="font-heading text-lg font-extrabold tracking-[-0.02em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                      {point.title}
                    </h3>
                    <p className="editorial-note mt-2.5">{point.body}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: SMOOTH NEXT-PAGE PORTAL (Home → Products & Matrix) ── */}
      <NextPageTransition
        key="home-to-products"
        nextSectionLabel="Up Next · Research Products"
        nextPageTitle="SANKALP, EDGE & SHIFT"
        nextPageSubtitle="Explore our three structured research products side by side, review client deliverables, and take the interactive Product Matcher Quiz."
        primaryCtaLabel="Explore Strategies"
        onNext={() => onNavigate('mandates', { mandatesTab: 'services' })}
        previewItems={[
          {
            title: 'SANKALP · Monthly Compounders',
            subtitle: 'One fundamentally researched stock each month for long-term wealth compounding.',
            dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
            onClick: () => onNavigate('mandates', { mandatesTab: 'services' }),
          },
          {
            title: 'EDGE · Fundamentum Growth',
            subtitle: 'Up to 15 stocks combining fundamental strength with price momentum.',
            dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
            onClick: () => onNavigate('mandates', { mandatesTab: 'services' }),
          },
          {
            title: 'SHIFT · Value & Contrarian',
            subtitle: 'Data-driven value and contrarian sector allocation through liquid ETFs.',
            dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
            onClick: () => onNavigate('mandates', { mandatesTab: 'services' }),
          },
          {
            title: 'Product Matcher Quiz',
            subtitle: 'Match your investing horizon, risk comfort, and capital cadence.',
            dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
            onClick: () => onNavigate('mandates', { mandatesTab: 'matcher' }),
          },
        ]}
      />
    </div>
  );
}
