import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, Table2 } from 'lucide-react';
import {
  QUIZ_DISCLAIMER,
  QUIZ_MATCH_PROFILES,
  QUIZ_QUESTIONS,
  QuizChoiceKey,
  QuizMatchId,
} from '../data/researchData';
import { NavigateFn, ProductPageId } from '../types/navigation';
import { HeroEntrance, NovaButton, STUDIO_EASE, TextReveal } from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface ProductMatcherPageProps {
  onNavigate: NavigateFn;
}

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

  if (counts.combo === 0 && singleTypesPresent.length === 1) {
    return singleTypesPresent[0];
  }

  if (counts.combo === 0 && singleTypesPresent.length === 2) {
    const hasSankalp = counts.sankalp > 0;
    const hasEdge = counts.edge > 0;
    const hasShift = counts.shift > 0;
    if (hasSankalp && hasEdge) return 'sankalp+edge';
    if (hasEdge && hasShift) return 'edge+shift';
    return 'sankalp+shift';
  }

  if (counts.combo === 1 && singleTypesPresent.length === 1) {
    if (singleTypesPresent[0] === 'sankalp') return 'sankalp+edge';
    if (singleTypesPresent[0] === 'edge') return 'edge+shift';
    return 'sankalp+shift';
  }

  return 'sankalp+edge+shift';
}

export default function ProductMatcherPage({ onNavigate }: ProductMatcherPageProps) {
  const [mobileQuizStep, setMobileQuizStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === QUIZ_QUESTIONS.length;
  const activeMobileQuizQ = QUIZ_QUESTIONS[mobileQuizStep] ?? QUIZ_QUESTIONS[0];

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

  const resultRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (matchedProfile && typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 140);
    }
  }, [matchedProfile]);

  const isSingleProductMatch = (id: QuizMatchId): id is ProductPageId =>
    id === 'sankalp' || id === 'edge' || id === 'shift';

  return (
    <div className="min-h-[84vh] bg-transparent text-[#052436] dark:text-[#F4F9FA]">
      {/* Masthead */}
      <section className="border-b border-[#D8E5F0] bg-white dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12">
          <HeroEntrance delay={0.04}>
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:text-[#F5B800]">
              ARHAM QUANT · 3-Step Product Alignment
            </p>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-3">
            <h1 className="font-heading text-[clamp(1.85rem,6vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
              Product Matcher Quiz
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.16}>
            <p className="editorial-lead mt-4 max-w-[46rem] sm:mt-5">
              Answer three questions to discover which Arham Quant research product—or combination of
              products—may align with your preferred investment style and portfolio objectives.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.22} className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('matrix')}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 font-sans text-xs font-semibold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#8CC4FF] dark:hover:text-[#F5B800]"
            >
              <Table2 className="h-3.5 w-3.5 shrink-0" />
              View Product Comparison Matrix
            </button>
          </HeroEntrance>
        </div>
      </section>

      {/* Main 3-Step Product Alignment Card */}
      <div className="mx-auto max-w-[1360px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12">
        <div className="arham-glass rounded-3xl border border-[#C6DCE5] p-6 max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:p-0 max-sm:shadow-none sm:p-10 dark:border-[#173D4F]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D5E6ED] pb-6 dark:border-[#173D4F]">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                Interactive Alignment
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                Find the research approach that aligns with your investment preferences.
              </h2>
            </div>
            {answeredCount > 0 && (
              <NovaButton
                label="Reset Quiz"
                variant="outline"
                size="sm"
                icon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => {
                  setAnswers({});
                  setMobileQuizStep(0);
                }}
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

          {/* Mobile Focused 1-Question-at-a-Time Stepper (< lg) */}
          <div className="mt-6 lg:hidden">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const active = idx === mobileQuizStep;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setMobileQuizStep(idx)}
                      className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-full px-3.5 font-mono text-[11px] font-bold transition-colors ${
                        active
                          ? 'bg-[#0A3A6B] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                          : answered
                            ? 'bg-[#EAF6E8] text-[#2B7A34] dark:bg-[#102B1D] dark:text-[#7CD649]'
                            : 'bg-[#EEF4FA] text-[#557585] dark:bg-[#0B2536] dark:text-[#8EAAB7]'
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
              {mobileQuizStep > 0 && (
                <button
                  type="button"
                  onClick={() => setMobileQuizStep((s) => Math.max(0, s - 1))}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-sans text-xs font-semibold text-[#557585] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileQuizQ.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: STUDIO_EASE }}
                className="rounded-2xl border border-[#CBE0E8] bg-white p-5 dark:border-[#173D4F] dark:bg-[#071D2B]"
              >
                <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                  {activeMobileQuizQ.stepLabel}
                </p>
                <h3 className="mt-1.5 font-heading text-base font-bold leading-snug tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                  {activeMobileQuizQ.question}
                </h3>
                <div className="mt-4 flex flex-col gap-2.5">
                  {activeMobileQuizQ.options.map((opt, optIdx) => {
                    const selected = answers[activeMobileQuizQ.id] === optIdx;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [activeMobileQuizQ.id]: optIdx }));
                          if (mobileQuizStep < QUIZ_QUESTIONS.length - 1) {
                            window.setTimeout(() => {
                              setMobileQuizStep((s) =>
                                Math.min(QUIZ_QUESTIONS.length - 1, s + 1),
                              );
                            }, 140);
                          }
                        }}
                        className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#3E9B45] bg-[#EAF6E8] text-[#052436] dark:border-[#7CD649] dark:bg-[#0F3647] dark:text-white'
                            : 'border-[#CBE0E8] bg-[#F8FBFE] text-[#2A4B5C] hover:border-[#9CC0CE] dark:border-[#1A4355] dark:bg-[#051824] dark:text-[#D8E7EC]'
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
                          <span className="block text-[13px] font-semibold leading-snug text-[#052436] dark:text-white">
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
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop 3 Question Columns with A / B / C / D Options (lg+) */}
          <div className="mt-7 hidden items-stretch gap-5 lg:grid lg:grid-cols-3">
            {QUIZ_QUESTIONS.map((q) => (
              <div
                key={q.id}
                className="arham-glass-sub flex h-full flex-col rounded-2xl border border-[#CBE0E8] p-5 sm:p-6 dark:border-[#173D4F]"
              >
                <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                  {q.stepLabel}
                </p>
                <h3 className="mt-1.5 font-heading text-[15.5px] font-bold leading-snug tracking-[-0.02em] text-[#052436] sm:mt-2 sm:text-[17px] dark:text-[#F4F9FA]">
                  {q.question}
                </h3>
                <div className="mt-4 flex flex-1 flex-col gap-2 sm:mt-5 sm:gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`flex w-full flex-1 cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-colors sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3.5 ${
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
          <div ref={resultRef}>
            <AnimatePresence>
              {matchedProfile && (
                <motion.div
                  key={matchedProfile.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3, ease: STUDIO_EASE }}
                  className="mt-6 rounded-2xl border border-[#0A3A6B]/20 bg-[#072C4C] p-5 text-white shadow-[0_22px_50px_-24px_rgba(4,47,71,0.48)] sm:mt-8 sm:rounded-3xl sm:p-9 dark:border-[#1E4F66]"
                >
                  <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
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
                    <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap lg:shrink-0">
                      {isSingleProductMatch(matchedProfile.id) ? (
                        <NovaButton
                          label={`Explore ${matchedProfile.title}`}
                          variant="ghost-dark"
                          size="md"
                          icon={<ArrowRight className="h-3.5 w-3.5" />}
                          onClick={() => onNavigate(matchedProfile.id as ProductPageId)}
                          className="w-full sm:w-auto"
                        />
                      ) : (
                        <NovaButton
                          label="Compare in Matrix"
                          variant="ghost-dark"
                          size="md"
                          icon={<Table2 className="h-3.5 w-3.5" />}
                          onClick={() => onNavigate('matrix')}
                          className="w-full sm:w-auto"
                        />
                      )}
                      <NovaButton
                        label={
                          matchedProfile.id === 'sankalp+edge+shift'
                            ? 'Enquire About Combined Products'
                            : `Enquire About ${matchedProfile.title}`
                        }
                        variant="gold"
                        size="md"
                        icon={<ArrowRight className="h-3.5 w-3.5" />}
                        onClick={() =>
                          onNavigate('desk', {
                            deskTab: 'enquire',
                            preselectMandate: matchedProfile.enquiryMandate,
                          })
                        }
                        className="w-full sm:w-auto"
                      />
                    </div>
                  </div>
                  <p className="mt-6 border-t border-white/15 pt-4 font-prose text-xs italic leading-relaxed text-[#B6CFE0]">
                    {QUIZ_DISCLAIMER}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Next-Page Continuation Portal */}
      <NextPageTransition
        key="matcher-to-desk"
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
    </div>
  );
}
