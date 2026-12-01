import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { RESEARCH_STEPS, ResearchStep, ScreeningStageId } from '../data/researchData';
import { NavigateFn } from '../types/navigation';
import { NovaButton, ScrollReveal, STUDIO_EASE } from './MotionPrimitives';

interface ResearchProcessShowcaseProps {
  mode: 'compact' | 'full';
  onStageChange?: (id: ScreeningStageId) => void;
  onNavigate?: NavigateFn;
}

function PassRejectCards({ step }: { step: ResearchStep }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Qualifying Business Example */}
      <div className="border border-[#529E26]/35 bg-[#EEF8EA]/68 p-4 backdrop-blur-[4px] sm:p-5 dark:border-[#63B631]/40 dark:bg-[#07232E]/55">
        <div className="flex items-center justify-between gap-2 border-b border-[#CBE3C2] pb-3 dark:border-[#16424F]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2E7412] uppercase dark:text-[#7CD649]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Passes · {step.passCase.label}
          </span>
        </div>
        <dl className="mt-3.5 divide-y divide-[#D5E7CE] dark:divide-[#133A47]">
          {step.passCase.metrics.map((m) => (
            <div key={m.label} className="flex items-baseline justify-between gap-3 py-2 text-xs">
              <dt className="text-[#3C5B6A] dark:text-[#9EBAC6]">{m.label}</dt>
              <dd className="shrink-0 font-mono font-semibold text-[#2E7412] tabular-nums dark:text-[#7CD649]">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3.5 border-t border-[#CBE3C2] pt-3 font-prose text-xs leading-relaxed text-[#2C4C5B] dark:border-[#16424F] dark:text-[#CDE2E8]">
          {step.passCase.verdict}
        </p>
      </div>

      {/* Rejected Business Example */}
      <div className="border border-rose-500/30 bg-rose-50/70 p-4 backdrop-blur-[4px] sm:p-5 dark:border-rose-400/30 dark:bg-[#17111A]/58">
        <div className="flex items-center justify-between gap-2 border-b border-rose-200 pb-3 dark:border-rose-400/20">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-rose-700 uppercase dark:text-rose-300">
            <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
            Skipped · {step.rejectCase.label}
          </span>
        </div>
        <dl className="mt-3.5 divide-y divide-rose-200/80 dark:divide-rose-400/15">
          {step.rejectCase.metrics.map((m) => (
            <div key={m.label} className="flex items-baseline justify-between gap-3 py-2 text-xs">
              <dt className="text-[#694853] dark:text-[#C8B2BC]">{m.label}</dt>
              <dd className="shrink-0 font-mono font-semibold text-rose-700 tabular-nums dark:text-rose-300">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3.5 border-t border-rose-200 pt-3 font-prose text-xs leading-relaxed text-[#5D3D48] dark:border-rose-400/20 dark:text-[#DFC8D1]">
          {step.rejectCase.verdict}
        </p>
      </div>
    </div>
  );
}

export default function ResearchProcessShowcase({
  mode,
  onStageChange,
  onNavigate,
}: ResearchProcessShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const currentStep = RESEARCH_STEPS[activeIdx] ?? RESEARCH_STEPS[0];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    const chosen = RESEARCH_STEPS[idx];
    if (chosen) onStageChange?.(chosen.id);
  };

  if (mode === 'full') {
    return (
      <div className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-10 sm:pt-10">
        {/* Quick Step Anchor Bar */}
        <div className="arham-glass mb-8 grid grid-cols-2 divide-y divide-[#CBE0E8] border border-[#C6DCE5] sm:mb-10 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-[#173E50] dark:border-[#1E4F63]">
          {RESEARCH_STEPS.map((step, idx) => (
            <a
              key={step.id}
              href={`#research-step-${step.stepNumber}`}
              onClick={(e) => {
                e.preventDefault();
                handleSelect(idx);
                document
                  .getElementById(`research-step-${step.stepNumber}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="group flex flex-col justify-between p-4 text-left transition-colors hover:bg-white/60 sm:p-5 dark:hover:bg-[#0A2C3E]/55"
            >
              <span className="font-mono text-[11px] font-semibold text-[#A87600] dark:text-[#F5B800]">
                Step {step.stepNumber}
              </span>
              <span className="mt-1.5 font-heading text-xs font-bold text-[#052436] sm:text-sm dark:text-[#F4F9FA] dark:group-hover:text-white">
                {step.shortTitle}
              </span>
              <span className="mt-1 font-prose text-[11px] text-[#557585] sm:text-xs dark:text-[#8EAAB7]">
                {step.tagline}
              </span>
            </a>
          ))}
        </div>

        {/* All 4 Plain-English Research Chapters */}
        <div className="space-y-6 sm:space-y-8">
          {RESEARCH_STEPS.map((step, idx) => (
            <ScrollReveal key={step.id} delay={idx * 0.05} y={24}>
              <article
                id={`research-step-${step.stepNumber}`}
                className="arham-glass scroll-mt-24 border border-[#C6DCE5] p-5 sm:p-10 dark:border-[#1E4F63]"
              >
                <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Plain-English Explanation & 4 Core Checks */}
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5E6ED] pb-4 dark:border-[#173E50]">
                      <span className="font-mono text-xs font-semibold text-[#A87600] uppercase dark:text-[#F5B800]">
                        Step {step.stepNumber} of 04 · {step.tagline}
                      </span>
                      <span className="font-mono text-[11px] text-[#3F8A1E] dark:text-[#7CD649]">
                        Mandatory Check
                      </span>
                    </div>

                    <h2 className="mt-5 font-heading text-xl font-extrabold leading-tight tracking-[-0.03em] text-[#052436] sm:text-[1.95rem] dark:text-white">
                      {step.shortTitle}
                    </h2>
                    <p className="mt-2 font-sans text-sm font-semibold text-[#A87600] dark:text-[#F5B800]">
                      {step.question}
                    </p>
                    <p className="editorial-body mt-3.5">{step.summary}</p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {step.checks.map((c) => (
                        <div
                          key={c.title}
                          className="arham-glass-sub border border-[#CBE0E8] p-4 dark:border-[#184154]"
                        >
                          <h3 className="font-heading text-xs font-bold text-[#052436] dark:text-[#F4F9FA]">
                            {c.title}
                          </h3>
                          <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#466778] dark:text-[#9BB8C4]">
                            {c.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Concrete Illustrative Pass vs. Skip Example */}
                  <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                    <div>
                      <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#507080] uppercase dark:text-[#9BB8C4]">
                        Real-World Illustrative Example · Why One Passes &amp; One Is Skipped
                      </p>
                      <PassRejectCards step={step} />
                    </div>

                    <div className="arham-glass-sub flex items-start gap-2.5 border border-[#CBE0E8] px-4 py-3.5 dark:border-[#173E50]">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                      <p className="font-prose text-xs leading-relaxed text-[#2C4C5B] dark:text-[#C2D8E0]">
                        <strong className="font-sans font-semibold text-[#052436] dark:text-white">
                          Bottom line:
                        </strong>{' '}
                        {step.takeaway}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    );
  }

  // COMPACT INTERACTIVE MODE (HOME PAGE)
  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
      <div className="arham-glass border border-[#C6DCE5] dark:border-[#1E4F63]">
        <div className="grid divide-y divide-[#CBE0E8] lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-[#173E50]">
          {/* Left 4-Step Plain-English Selector Rail */}
          <div className="arham-glass-sub p-4 sm:p-7 lg:col-span-4">
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#A87600] uppercase dark:text-[#F5B800]">
              4 Everyday Checks Before We Recommend
            </p>
            <div
              className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
              role="tablist"
              aria-label="Research Process Steps"
            >
              {RESEARCH_STEPS.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelect(idx)}
                    className={`group flex w-full items-start gap-3 border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                      active
                        ? 'border-[#D49800] bg-white/85 text-[#052436] shadow-[0_6px_24px_-12px_rgba(212,152,0,0.45)] dark:border-[#F5B800] dark:bg-[#0B2D3F]/75 dark:text-white dark:shadow-[0_0_24px_-12px_rgba(245,184,0,0.55)]'
                        : 'border-[#CBE0E8] bg-white/45 text-[#456676] hover:border-[#9CC0CE] hover:text-[#052436] dark:border-[#163B4D] dark:bg-[#061A26]/40 dark:text-[#9BB8C4] dark:hover:border-[#2C6178] dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-xs font-bold ${
                        active
                          ? 'text-[#B57E00] dark:text-[#F5B800]'
                          : 'text-[#6D8C9B] group-hover:text-[#052436] dark:text-[#5A7D8C] dark:group-hover:text-[#9BB8C4]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-heading text-sm font-bold leading-snug text-[#052436] dark:text-white">
                        {step.shortTitle}
                      </span>
                      <span className="mt-1 block font-prose text-xs leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                        {step.tagline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Decision & Pass-vs-Skip Comparison Panel */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="flex h-full flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#A87600] dark:text-[#F5B800]">
                      Step {currentStep.stepNumber} of 04 · {currentStep.tagline}
                    </span>
                    <span className="font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                      Illustrative Pass vs. Skip Test
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-heading text-[clamp(1.35rem,2.4vw,2.1rem)] font-extrabold leading-tight tracking-[-0.03em] text-[#052436] dark:text-white">
                    {currentStep.question}
                  </h3>
                  <p className="editorial-note mt-2.5 max-w-[64ch]">{currentStep.summary}</p>

                  {/* Concrete Pass vs. Skip Comparison */}
                  <div className="mt-6">
                    <PassRejectCards step={currentStep} />
                  </div>
                </div>

                {/* Bottom Takeaway + Actions */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#D5E6ED] pt-5 sm:flex-row sm:items-center dark:border-[#173E50]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                    <p className="font-prose text-xs leading-relaxed text-[#2C4C5B] dark:text-[#C2D8E0]">
                      <strong className="font-sans font-semibold text-[#052436] dark:text-white">
                        Takeaway:
                      </strong>{' '}
                      {currentStep.takeaway}
                    </p>
                  </div>

                  {onNavigate && (
                    <div className="flex shrink-0 flex-wrap gap-2.5">
                      <NovaButton
                        label="See All 4 Steps"
                        variant="gold"
                        size="sm"
                        icon={<ArrowRight className="h-3.5 w-3.5" />}
                        onClick={() => onNavigate('process')}
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
