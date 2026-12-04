import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Table2,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  DELIVERABLES,
  QUIZ_DISCLAIMER,
  QUIZ_MATCH_PROFILES,
  QUIZ_QUESTIONS,
  QuizChoiceKey,
  QuizMatchId,
  SERVICES,
} from '../data/researchData';
import { MandatesTab, NavigateFn } from '../types/navigation';
import {
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  STUDIO_EASE,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface MandatesPageProps {
  activeTab: MandatesTab;
  onChangeTab: (tab: MandatesTab) => void;
  onNavigate: NavigateFn;
}

const PRODUCT_ORDER: ('sankalp' | 'edge' | 'shift')[] = ['sankalp', 'edge', 'shift'];

const SINGLE_MATCH_IDS: QuizMatchId[] = ['sankalp', 'edge', 'shift'];
const COMBO_MATCH_IDS: QuizMatchId[] = [
  'sankalp+edge',
  'edge+shift',
  'sankalp+shift',
  'sankalp+edge+shift',
];

function resolveQuizMatch(choices: QuizChoiceKey[]): QuizMatchId {
  const counts: Record<QuizChoiceKey, number> = {
    sankalp: 0,
    edge: 0,
    shift: 0,
    combo: 0,
  };
  choices.forEach((c) => {
    counts[c] += 1;
  });

  const singleTypesPresent = (['sankalp', 'edge', 'shift'] as const).filter((k) => counts[k] > 0);

  // All 3 answers point to one single product
  if (counts.combo === 0 && singleTypesPresent.length === 1) {
    return singleTypesPresent[0];
  }

  // Two specific single products selected across the 3 answers
  if (counts.combo === 0 && singleTypesPresent.length === 2) {
    const hasSankalp = counts.sankalp > 0;
    const hasEdge = counts.edge > 0;
    const hasShift = counts.shift > 0;
    if (hasSankalp && hasEdge) return 'sankalp+edge';
    if (hasEdge && hasShift) return 'edge+shift';
    return 'sankalp+shift';
  }

  // User picked "combination" once alongside one specific product twice
  if (counts.combo === 1 && singleTypesPresent.length === 1) {
    if (singleTypesPresent[0] === 'sankalp') return 'sankalp+edge';
    if (singleTypesPresent[0] === 'edge') return 'edge+shift';
    return 'sankalp+shift';
  }

  // All three distinct styles or multiple combination selections
  return 'sankalp+edge+shift';
}

export default function MandatesPage({
  activeTab,
  onChangeTab,
  onNavigate,
}: MandatesPageProps) {
  const [selectedProductId, setSelectedProductId] = useState<'sankalp' | 'edge' | 'shift'>(
    'sankalp',
  );
  const [scrollTrackProgress, setScrollTrackProgress] = useState(0);
  const processTrackRef = useRef<HTMLDivElement | null>(null);
  const activeProduct = SERVICES.find((s) => s.id === selectedProductId) ?? SERVICES[0];

  const { scrollYProgress } = useScroll({
    target: processTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollTrackProgress(latest);
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (latest < 0.34) {
      setSelectedProductId((prev) => (prev === 'sankalp' ? prev : 'sankalp'));
    } else if (latest < 0.68) {
      setSelectedProductId((prev) => (prev === 'edge' ? prev : 'edge'));
    } else {
      setSelectedProductId((prev) => (prev === 'shift' ? prev : 'shift'));
    }
  });

  const handleSelectProduct = useCallback((id: 'sankalp' | 'edge' | 'shift') => {
    setSelectedProductId(id);
    if (typeof window === 'undefined' || window.innerWidth < 1024 || !processTrackRef.current) {
      return;
    }
    const trackEl = processTrackRef.current;
    const trackTop = trackEl.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(0, trackEl.offsetHeight - window.innerHeight);
    if (scrollableDistance <= 0) return;

    const targetRatio = id === 'sankalp' ? 0.08 : id === 'edge' ? 0.5 : 0.92;
    window.scrollTo({
      top: trackTop + scrollableDistance * targetRatio,
      behavior: 'smooth',
    });
  }, []);

  const activeAccentBar =
    selectedProductId === 'sankalp'
      ? 'border-t-[#3E9B45] dark:border-t-[#7CD649]'
      : selectedProductId === 'edge'
        ? 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]'
        : 'border-t-[#D39B12] dark:border-t-[#F5B800]';

  const activeBadgeTone =
    selectedProductId === 'sankalp'
      ? 'bg-[#EAF6E8] text-[#2B7A34] dark:bg-[#12301F] dark:text-[#7CD649]'
      : selectedProductId === 'edge'
        ? 'bg-[#EAF1FB] text-[#0A3A6B] dark:bg-[#122A45] dark:text-[#8CC4FF]'
        : 'bg-[#FFF6DC] text-[#9A7200] dark:bg-[#2F2814] dark:text-[#F5B800]';

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === QUIZ_QUESTIONS.length;

  const matchedProfile = useMemo(() => {
    if (!quizComplete) return null;
    const keys: QuizChoiceKey[] = [];
    QUIZ_QUESTIONS.forEach((q) => {
      const optIdx = answers[q.id];
      const opt = q.options[optIdx];
      if (opt) keys.push(opt.key);
    });
    if (keys.length !== QUIZ_QUESTIONS.length) return null;
    const matchId = resolveQuizMatch(keys);
    return QUIZ_MATCH_PROFILES[matchId];
  }, [answers, quizComplete]);

  return (
    <div className="min-h-[84vh] bg-transparent text-[#052436] dark:text-[#F4F9FA]">
      {/* Masthead */}
      <section className="border-b border-[#D8E5F0] bg-white dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12">
          <HeroEntrance delay={0.04}>
            <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
              ARHAM QUANT · Research Products
            </span>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-4">
            <h1 className="font-heading text-[clamp(2rem,4.4vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
              SANKALP, EDGE &amp; SHIFT
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.18}>
            <p className="editorial-lead mt-4 max-w-[46rem] sm:mt-5">
              Three distinct research products built for different portfolio roles—covering
              disciplined monthly stock recommendations for long-term compounding, focused
              fundamental-plus-momentum investing, and data-driven value &amp; contrarian sector
              ETF allocation. Compare each approach or use the Product Matcher Quiz to align with
              your preferences.
            </p>
          </HeroEntrance>

          {/* Rounded Segmented Pill Tabs */}
          <HeroEntrance delay={0.24} className="mt-7 sm:mt-8">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#CBE0E8] bg-[#F4F8FC] p-1.5 dark:border-[#173D4F] dark:bg-[#071D2B]"
              role="tablist"
            >
              {(
                [
                  { id: 'services', label: 'Products & Matrix', icon: Table2 },
                  { id: 'matcher', label: 'Product Matcher Quiz', icon: Compass },
                ] as const
              ).map((t) => {
                const active = activeTab === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeTab(t.id)}
                    className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:px-5 sm:text-[13px] ${
                      active
                        ? 'bg-[#0A3A6B] text-white shadow-sm dark:bg-[#F5B800] dark:text-[#031018]'
                        : 'text-[#557585] hover:text-[#052436] dark:text-[#8EAAB7] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Active Sub-View */}
      <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
        <AnimatePresence mode="wait">
          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              className="space-y-12 lg:space-y-14"
            >
              {/* Three Distinct Separated Rounded Product Cards — Band-for-Band Subgrid Alignment on Desktop */}
              <div className="grid gap-6 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-0">
                {SERVICES.map((svc, idx) => {
                  const accentTop =
                    svc.id === 'sankalp'
                      ? 'border-t-[#3E9B45] dark:border-t-[#7CD649]'
                      : svc.id === 'edge'
                        ? 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]'
                        : 'border-t-[#D39B12] dark:border-t-[#F5B800]';
                  const paragraphs = svc.paragraphs ?? [svc.text];

                  return (
                    <ScrollReveal
                      key={svc.id}
                      delay={idx * 0.07}
                      y={20}
                      className="lg:row-span-5 lg:grid lg:grid-rows-subgrid"
                    >
                      <SpotlightCard
                        className={`arham-glass flex h-full flex-col rounded-3xl border border-[#D4E2EE] border-t-4 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 lg:row-span-5 lg:grid lg:grid-rows-subgrid dark:border-[#1B495C] ${accentTop}`}
                      >
                        {/* Row 1: Risk Pill + Title + Italic Tagline */}
                        <div>
                          <div className="flex items-center justify-end gap-2 border-b border-[#E2ECF4] pb-4 font-mono text-xs dark:border-[#153A4C]">
                            <span className="rounded-full bg-[#EAF1FB] px-3 py-0.5 text-[11px] font-semibold text-[#0A3A6B] dark:bg-[#0D2C3E] dark:text-[#8CC4FF]">
                              Risk: {svc.riskLevel}
                            </span>
                          </div>

                          <div className="mt-6 flex flex-wrap items-baseline gap-2.5">
                            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-[#F4F9FA]">
                              {svc.name}
                            </h2>
                            {svc.subHeading && (
                              <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                                {svc.subHeading}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs font-semibold italic text-[#2E7412] dark:text-[#63B631]">
                            {svc.shortSummary}
                          </p>
                        </div>

                        {/* Row 2: Description Paragraphs */}
                        <div className="space-y-3 pt-4">
                          {paragraphs.map((para) => (
                            <p key={para} className="editorial-note">
                              {para}
                            </p>
                          ))}
                        </div>

                        {/* Row 3: Role Callout Box (Aligned top & bottom across all 3 cards) */}
                        <div className="flex pt-5">
                          <div className="arham-glass-sub flex w-full flex-col justify-center rounded-2xl border border-[#CBE0E8]/80 px-4 py-3.5 dark:border-[#184154]/80">
                            <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                              {svc.intendedRoleLabel ?? 'Intended Role'}
                            </p>
                            <p className="mt-1 font-prose text-xs leading-relaxed text-[#355666] dark:text-[#C2D8E0]">
                              {svc.intendedRole}
                            </p>
                          </div>
                        </div>

                        {/* Row 4: Highlights / Approach Bullets (Aligned divider & eyebrow across all 3 cards) */}
                        <div className="mt-6 border-t border-[#D5E6ED] pt-5 dark:border-[#153A4C]">
                          <p className="mb-3 font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                            {svc.featuresLabel ?? 'Key Highlights'}
                          </p>
                          <ul className="space-y-2.5 font-prose text-[13.5px] font-normal leading-[1.7] text-[#355666] dark:text-[#C2D8E0]">
                            {svc.features.map((pt) => {
                              const dashIdx = pt.indexOf(' — ');
                              const hasLead = dashIdx > -1;
                              const lead = hasLead ? pt.slice(0, dashIdx) : '';
                              const rest = hasLead ? pt.slice(dashIdx + 3) : pt;

                              return (
                                <li key={pt} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                                  <span>
                                    {hasLead ? (
                                      <>
                                        <strong className="font-semibold text-[#052436] dark:text-white">
                                          {lead}
                                        </strong>{' '}
                                        — {rest}
                                      </>
                                    ) : (
                                      pt
                                    )}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Row 5: Footer (Approach + Key-Value Rows + CTA Button aligned flush across all 3 cards) */}
                        <div className="mt-8 flex flex-col justify-end border-t border-[#D5E6ED] pt-5 dark:border-[#153A4C]">
                          <p className="text-[11.5px] leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                            <strong className="font-semibold text-[#052436] dark:text-[#E8F2F5]">
                              Approach:
                            </strong>{' '}
                            {svc.deployment} · {svc.horizon}
                          </p>

                          <div className="mt-4 divide-y divide-[#DCE7F0] overflow-hidden rounded-2xl border border-[#DCE7F0] bg-[#F6FAFD] dark:divide-[#153A4C] dark:border-[#163D50] dark:bg-[#051824]">
                            {svc.stats.map((st) => (
                              <div
                                key={`${svc.id}-${st.k}`}
                                className="flex items-baseline justify-between gap-3 px-4 py-2.5"
                              >
                                <span className="shrink-0 font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                                  {st.k}
                                </span>
                                <span className="text-right font-sans text-xs font-medium leading-snug text-[#253C4D] dark:text-[#D1E3EC]">
                                  {st.v}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5">
                            <NovaButton
                              label={`Enquire About ${svc.name}`}
                              variant="primary"
                              size="md"
                              className="w-full"
                              icon={<ArrowRight className="h-3.5 w-3.5" />}
                              onClick={() =>
                                onNavigate('desk', {
                                  deskTab: 'enquire',
                                  preselectMandate: svc.name,
                                })
                              }
                            />
                          </div>
                        </div>
                      </SpotlightCard>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Sticky-Scroll 4-Step Product Blueprint (Vertically Centered in Viewport: SANKALP → EDGE → SHIFT) */}
              <div ref={processTrackRef} className="relative lg:h-[225vh]">
                <div className="lg:sticky lg:top-[72px] lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-6">
                  <div
                    className={`arham-glass w-full rounded-3xl border border-[#C6DCE5] border-t-4 p-6 transition-colors duration-300 sm:p-8 lg:p-10 dark:border-[#1E4F63] ${activeAccentBar}`}
                  >
                    <div className="flex flex-col gap-5 border-b border-[#CBE0E8] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-[#173E50]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#A87600] uppercase dark:text-[#F5B800]">
                            Product Process · Four Structured Steps
                          </p>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.08em] uppercase ${activeBadgeTone}`}
                          >
                            {activeProduct.name}
                          </span>
                        </div>
                        <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                          How {activeProduct.name} Works
                        </h3>
                        <p className="mt-1.5 max-w-2xl font-prose text-xs leading-relaxed text-[#4C6878] sm:text-sm dark:text-[#A4C1CE]">
                          {activeProduct.shortSummary}
                        </p>
                      </div>

                      <div className="inline-flex self-start rounded-full border border-[#C4DBE4] bg-[#F4F8FC] p-1 sm:self-auto dark:border-[#1E4F63] dark:bg-[#04141F]">
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => handleSelectProduct(s.id)}
                            className={`min-h-[36px] cursor-pointer rounded-full px-4 py-1.5 font-sans text-xs font-semibold transition-colors ${
                              selectedProductId === s.id
                                ? 'bg-[#F5B800] text-[#031018]'
                                : 'text-[#456676] hover:text-[#052436] dark:text-[#9BB8C4] dark:hover:text-white'
                            }`}
                          >
                            {s.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Solid 3-Segment Labeled Progress Indicator */}
                    <div
                      className="mt-5 grid grid-cols-3 gap-3"
                      aria-label="Product blueprint scroll progress"
                    >
                      {PRODUCT_ORDER.map((pid, idx) => {
                        const segStart = idx / 3;
                        const segEnd = (idx + 1) / 3;
                        const isActiveSeg = selectedProductId === pid;
                        const segFill = isActiveSeg
                          ? Math.max(
                              0.22,
                              Math.min(1, (scrollTrackProgress - segStart) / (segEnd - segStart)),
                            )
                          : PRODUCT_ORDER.indexOf(selectedProductId) > idx
                            ? 1
                            : 0;
                        const fillColor =
                          pid === 'sankalp'
                            ? 'bg-[#3E9B45] dark:bg-[#7CD649]'
                            : pid === 'edge'
                              ? 'bg-[#0A3A6B] dark:bg-[#8CC4FF]'
                              : 'bg-[#D39B12] dark:bg-[#F5B800]';
                        const labelText = pid.toUpperCase();

                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => handleSelectProduct(pid)}
                            className="group cursor-pointer text-left"
                          >
                            <span
                              className={`mb-1.5 block font-mono text-[10px] font-bold tracking-[0.1em] uppercase transition-colors ${
                                isActiveSeg
                                  ? 'text-[#0A3A6B] dark:text-white'
                                  : 'text-[#7892A3] group-hover:text-[#355666] dark:text-[#6D8E9E] dark:group-hover:text-[#B4CCD5]'
                              }`}
                            >
                              {labelText}
                            </span>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E1ECF4] dark:bg-[#103042]">
                              <div
                                style={{
                                  transform: `scaleX(${segFill})`,
                                  transformOrigin: 'left center',
                                }}
                                className={`h-full w-full transition-transform duration-200 ease-out ${fillColor}`}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProduct.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: STUDIO_EASE }}
                        className="mt-6"
                      >
                        <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          {activeProduct.process.map((step) => (
                            <SpotlightCard
                              key={step.t}
                              className="arham-glass-sub flex h-full flex-col rounded-2xl border border-[#DCEAF0] p-5 sm:p-6 dark:border-[#153A4C]"
                            >
                              <h4 className="font-heading text-base font-bold text-[#052436] dark:text-[#F4F9FA]">
                                {step.t}
                              </h4>
                              <p className="editorial-note mt-2.5 flex-1">{step.d}</p>
                            </SpotlightCard>
                          ))}
                        </div>

                        {/* Balanced Product Context Footer Strip */}
                        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#DCE6F0] pt-5 sm:flex-row sm:items-center dark:border-[#153A4C]">
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#4C6878] dark:text-[#A4C1CE]">
                            <span>
                              <strong className="font-semibold text-[#052436] dark:text-white">
                                Approach:
                              </strong>{' '}
                              {activeProduct.deployment} · {activeProduct.horizon}
                            </span>
                            <span>
                              <strong className="font-semibold text-[#052436] dark:text-white">
                                Risk Profile:
                              </strong>{' '}
                              {activeProduct.riskLevel}
                            </span>
                          </div>
                          <NovaButton
                            label={`Enquire About ${activeProduct.name}`}
                            variant="primary"
                            size="sm"
                            icon={<ArrowRight className="h-3.5 w-3.5" />}
                            onClick={() =>
                              onNavigate('desk', {
                                deskTab: 'enquire',
                                preselectMandate: activeProduct.name,
                              })
                            }
                            className="w-full sm:w-auto"
                          />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Client Deliverables — Dedicated Full-Viewport Chapter */}
              <div className="border-t border-[#DCE6F0] py-14 lg:flex lg:min-h-[calc(100vh-72px)] lg:flex-col lg:justify-center lg:py-16 dark:border-[#143748]">
                <ScrollReveal y={20}>
                  <div className="space-y-8">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                          Subscriber Research Delivery
                        </p>
                        <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                          What Every Research Product Includes
                        </h3>
                      </div>
                      <p className="max-w-md font-prose text-xs font-normal leading-relaxed text-[#557585] sm:text-sm dark:text-[#8EAAB7]">
                        Published research, periodic updates, and view notices are delivered
                        strictly through verified official channels.
                      </p>
                    </div>

                    <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-5">
                      {DELIVERABLES.map((item, idx) => (
                        <ScrollReveal key={item.number} delay={idx * 0.05} y={16} className="h-full">
                          <SpotlightCard className="arham-glass flex h-full flex-col justify-between rounded-2xl border border-[#C6DCE5] p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-[#173D4F]">
                            <div>
                              <h4 className="font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                                {item.title}
                              </h4>
                              <p className="editorial-note mt-3">{item.text}</p>
                            </div>
                          </SpotlightCard>
                        </ScrollReveal>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Side-by-Side Comparison Matrix — Dedicated Full-Viewport Chapter */}
              <div className="border-t border-[#DCE6F0] py-14 lg:flex lg:min-h-[calc(100vh-72px)] lg:flex-col lg:justify-center lg:py-12 dark:border-[#143748]">
                <ScrollReveal y={22}>
                  <div className="arham-glass overflow-hidden rounded-3xl border border-[#C6DCE5] dark:border-[#173D4F]">
                    <div className="arham-glass-sub border-b border-[#CBE0E8] px-6 py-5 sm:px-8 sm:py-6 dark:border-[#173D4F]">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                        Side-by-Side Overview
                      </p>
                      <h3 className="mt-1.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-[#F4F9FA]">
                        Product Comparison Matrix
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[680px] text-left text-xs sm:text-[13px]">
                        <thead>
                          <tr className="bg-arham-petrol border-b border-[#CBE0E8] font-mono text-[11px] text-[#355666] uppercase dark:border-[#1A495A] dark:text-[#C2D8E0]">
                            <th className="w-[18%] px-5 py-3.5 font-semibold sm:px-6">
                              Parameter
                            </th>
                            <th className="w-[27%] px-5 py-3.5 font-bold text-[#2B7A34] sm:px-6 dark:text-[#63B631]">
                              SANKALP
                            </th>
                            <th className="w-[27%] px-5 py-3.5 font-bold text-[#0A3A6B] sm:px-6 dark:text-[#8CC4FF]">
                              EDGE
                            </th>
                            <th className="w-[28%] px-5 py-3.5 font-bold text-[#B98A00] sm:px-6 dark:text-[#F5B800]">
                              SHIFT
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#DCEAF0] dark:divide-[#153A4C]">
                          {COMPARISON_ROWS.map((row) => (
                            <tr
                              key={row.metric}
                              className="hover:bg-[#F5F9FD] dark:hover:bg-[#0B2A3C]/50"
                            >
                              <td className="px-5 py-3 align-top font-semibold text-[#052436] sm:px-6 dark:text-[#F4F9FA]">
                                {row.metric}
                              </td>
                              <td className="px-5 py-3 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                                {row.sankalp}
                              </td>
                              <td className="px-5 py-3 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                                {row.edge}
                              </td>
                              <td className="px-5 py-3 align-top font-prose text-xs font-normal leading-relaxed text-[#355666] sm:px-6 sm:text-[13px] dark:text-[#B4CCD5]">
                                {row.shift}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </motion.div>
          )}

          {activeTab === 'matcher' && (
            <motion.div
              key="matcher"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="space-y-10"
            >
              {/* Main 3-Step Product Alignment Card */}
              <div className="arham-glass rounded-3xl border border-[#C6DCE5] p-6 sm:p-10 dark:border-[#173D4F]">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D5E6ED] pb-6 dark:border-[#173D4F]">
                  <div className="max-w-3xl">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                      3-Step Product Alignment
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                      Find the research approach that aligns with your investment preferences.
                    </h2>
                    <p className="editorial-note mt-2.5">
                      Answer three questions to discover which Arham Quant research product—or
                      combination of products—may align with your preferred investment style and
                      portfolio objectives.
                    </p>
                  </div>
                  {answeredCount > 0 && (
                    <NovaButton
                      label="Reset Quiz"
                      variant="outline"
                      size="sm"
                      icon={<RotateCcw className="h-3.5 w-3.5" />}
                      onClick={() => setAnswers({})}
                    />
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between font-mono text-[11px] font-medium text-[#557585] dark:text-[#8EAAB7]">
                    <span>Completion Progress</span>
                    <span className="text-[#2E7412] tabular-nums dark:text-[#63B631]">
                      {answeredCount} / {QUIZ_QUESTIONS.length}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#D7E6EC] dark:bg-[#123344]">
                    <motion.div
                      className="h-full rounded-full bg-[#3E9B45] dark:bg-[#63B631]"
                      initial={false}
                      animate={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    />
                  </div>
                </div>

                {/* 3 Question Columns with A / B / C / D Options */}
                <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-3">
                  {QUIZ_QUESTIONS.map((q) => (
                    <div
                      key={q.id}
                      className="arham-glass-sub flex h-full flex-col rounded-2xl border border-[#CBE0E8] p-5 sm:p-6 dark:border-[#173D4F]"
                    >
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                        {q.stepLabel}
                      </p>
                      <h3 className="mt-2 font-heading text-base font-bold leading-snug tracking-[-0.02em] text-[#052436] sm:text-[17px] dark:text-[#F4F9FA]">
                        {q.question}
                      </h3>
                      <div className="mt-5 flex flex-1 flex-col gap-2.5">
                        {q.options.map((opt, optIdx) => {
                          const selected = answers[q.id] === optIdx;
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className={`flex w-full flex-1 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                                selected
                                  ? 'border-[#3E9B45] bg-[#EAF6E8] text-[#052436] dark:border-[#7CD649] dark:bg-[#0F3647] dark:text-white'
                                  : 'border-[#CBE0E8] bg-white text-[#2A4B5C] hover:border-[#9CC0CE] dark:border-[#1A4355] dark:bg-[#082130] dark:text-[#D8E7EC] dark:hover:border-[#2F6A80]'
                              }`}
                            >
                              <span
                                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                                  selected
                                    ? 'bg-[#2B7A34] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                                    : 'bg-[#EEF4FA] text-[#0A3A6B] dark:bg-[#0D2B3D] dark:text-[#8CC4FF]'
                                }`}
                              >
                                {opt.code}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-xs font-semibold leading-snug text-[#052436] dark:text-white">
                                  {opt.label}
                                </span>
                                <span
                                  className={`mt-1 block font-prose text-xs font-normal leading-relaxed ${
                                    selected
                                      ? 'text-[#2C4C5B] dark:text-[#C6DCE3]'
                                      : 'text-[#557585] dark:text-[#8EAAB7]'
                                  }`}
                                >
                                  {opt.detail}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Product Match Result Banner */}
                <AnimatePresence>
                  {matchedProfile && (
                    <motion.div
                      key={matchedProfile.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3, ease: STUDIO_EASE }}
                      className="mt-8 rounded-3xl border border-[#0A3A6B]/20 bg-[#072C4C] p-6 text-white shadow-[0_22px_50px_-24px_rgba(4,47,71,0.48)] sm:p-9 dark:border-[#1E4F66]"
                    >
                      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                          <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#F5C533] uppercase">
                            Your Product Match ·{' '}
                            {matchedProfile.kind === 'combination'
                              ? 'Product Combination'
                              : matchedProfile.subtitle}
                          </p>
                          <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                            {matchedProfile.title}
                          </h3>
                          <p className="mt-2 max-w-2xl font-prose text-sm font-normal leading-relaxed text-[#D4E4EF]">
                            {matchedProfile.description}
                          </p>
                        </div>
                        <NovaButton
                          label={`Enquire About ${matchedProfile.title}`}
                          variant="gold"
                          size="md"
                          icon={<ArrowRight className="h-3.5 w-3.5" />}
                          onClick={() =>
                            onNavigate('desk', {
                              deskTab: 'enquire',
                              preselectMandate: matchedProfile.enquiryMandate,
                            })
                          }
                          className="w-full shrink-0 sm:w-auto"
                        />
                      </div>
                      <p className="mt-6 border-t border-white/15 pt-4 font-prose text-xs italic leading-relaxed text-[#B6CFE0]">
                        {QUIZ_DISCLAIMER}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Complete Product Matches & Product Combinations Reference */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="arham-glass rounded-3xl border border-[#C6DCE5] p-6 sm:p-8 lg:col-span-5 dark:border-[#173D4F]">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                    Individual Research Products
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Your Product Match
                  </h3>
                  <div className="mt-5 space-y-3.5">
                    {SINGLE_MATCH_IDS.map((id) => {
                      const profile = QUIZ_MATCH_PROFILES[id];
                      const isMatch = matchedProfile?.id === id;
                      return (
                        <div
                          key={id}
                          className={`rounded-2xl border p-4 transition-colors ${
                            isMatch
                              ? 'border-[#3E9B45] bg-[#EAF6E8] dark:border-[#7CD649] dark:bg-[#0E2E24]'
                              : 'border-[#DCE7F0] bg-[#F6FAFD] dark:border-[#153A4C] dark:bg-[#051824]'
                          }`}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-heading text-base font-extrabold text-[#0A3A6B] dark:text-white">
                              {profile.title}
                            </h4>
                            <span className="font-mono text-[10.5px] font-semibold text-[#9A7200] uppercase dark:text-[#F5B800]">
                              {profile.subtitle}
                            </span>
                          </div>
                          <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                            {profile.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="arham-glass flex flex-col justify-between rounded-3xl border border-[#C6DCE5] p-6 sm:p-8 lg:col-span-7 dark:border-[#173D4F]">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                      Multi-Style Alignment
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                      Product Combinations
                    </h3>
                    <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      {COMBO_MATCH_IDS.map((id) => {
                        const profile = QUIZ_MATCH_PROFILES[id];
                        const isMatch = matchedProfile?.id === id;
                        return (
                          <div
                            key={id}
                            className={`rounded-2xl border p-4 transition-colors ${
                              isMatch
                                ? 'border-[#3E9B45] bg-[#EAF6E8] dark:border-[#7CD649] dark:bg-[#0E2E24]'
                                : 'border-[#DCE7F0] bg-[#F6FAFD] dark:border-[#153A4C] dark:bg-[#051824]'
                            }`}
                          >
                            <h4 className="font-heading text-sm font-extrabold text-[#0A3A6B] dark:text-white">
                              {profile.title}
                            </h4>
                            <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                              {profile.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-5 border-t border-[#DCE7F0] pt-4 font-prose text-xs italic leading-relaxed text-[#557585] dark:border-[#153A4C] dark:text-[#8EAAB7]">
                    {QUIZ_DISCLAIMER}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sub-Category & Next-Page Continuation Portal */}
      {activeTab === 'services' ? (
        <NextPageTransition
          key="mandates-services-to-matcher"
          nextSectionLabel="Up Next · Research Products"
          nextPageTitle="Product Matcher Quiz"
          nextPageSubtitle="Answer three quick questions to discover which Arham Quant research product—or combination of products—aligns with your preferred investment style."
          primaryCtaLabel="Open Product Matcher Quiz"
          onNext={() => {
            onChangeTab('matcher');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          previewItems={[
            {
              title: 'Portfolio Objectives',
              subtitle:
                'Choose between long-term compounding, growth momentum, contrarian themes, or a blended approach.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => {
                onChangeTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
            },
            {
              title: 'Preferred Investment Style',
              subtitle:
                'Match fundamental investing, fundamental + momentum, or thematic & contrarian allocation.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => {
                onChangeTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
            },
            {
              title: 'Single Products & Combinations',
              subtitle:
                'Explore SANKALP, EDGE, SHIFT, or structured multi-product combinations tailored to your answers.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => {
                onChangeTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
            },
          ]}
        />
      ) : (
        <NextPageTransition
          key="mandates-matcher-to-desk"
          nextSectionLabel="Up Next · Governance & Desk"
          nextPageTitle="Onboarding & Enquiry"
          nextPageSubtitle="Review our SEBI client onboarding process, transparent research boundaries, and submit a private research enquiry directly to our desk."
          primaryCtaLabel="Continue to Onboarding & Enquiry"
          onNext={() => onNavigate('desk', { deskTab: 'enquire' })}
          previewItems={[
            {
              title: 'Onboarding & Enquiry',
              subtitle: 'SEBI client onboarding steps and private research enquiry desk.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => onNavigate('desk', { deskTab: 'enquire' }),
            },
            {
              title: 'SEBI Charter & MITC',
              subtitle: 'Investor charter, regulatory ledger, and Most Important Terms & Conditions.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => onNavigate('desk', { deskTab: 'charter' }),
            },
            {
              title: 'Disclosures & Grievances',
              subtitle: 'AI & conflict disclosures, complaint tables, SCORES 2.0, and SmartODR.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => onNavigate('desk', { deskTab: 'disclosures' }),
            },
            {
              title: 'Research FAQs',
              subtitle: 'Searchable answers on SEBI compliance, products, and FORT methodology.',
              dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
              onClick: () => onNavigate('desk', { deskTab: 'faqs' }),
            },
          ]}
        />
      )}
    </div>
  );
}
