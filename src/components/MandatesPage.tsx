import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Table2,
} from 'lucide-react';
import { COMPARISON_ROWS, DELIVERABLES, QUIZ_QUESTIONS, SERVICES } from '../data/researchData';
import { MandatesTab, NavigateFn } from '../types/navigation';
import {
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface MandatesPageProps {
  activeTab: MandatesTab;
  onChangeTab: (tab: MandatesTab) => void;
  onNavigate: NavigateFn;
}

export default function MandatesPage({
  activeTab,
  onChangeTab,
  onNavigate,
}: MandatesPageProps) {
  const [selectedProductId, setSelectedProductId] = useState<'sankalp' | 'edge' | 'shift'>(
    'sankalp',
  );
  const activeProduct = SERVICES.find((s) => s.id === selectedProductId) ?? SERVICES[0];

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const quizComplete = answeredCount === QUIZ_QUESTIONS.length;

  const matchedService = useMemo(() => {
    if (!quizComplete) return null;
    const tally = { shift: 0, edge: 0, sankalp: 0 };
    QUIZ_QUESTIONS.forEach((q) => {
      const optIdx = answers[q.id];
      const opt = q.options[optIdx];
      if (!opt) return;
      tally.shift += opt.weights.shift;
      tally.edge += opt.weights.edge;
      tally.sankalp += opt.weights.sankalp;
    });
    const bestId = (Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'sankalp') as
      | 'shift'
      | 'edge'
      | 'sankalp';
    return SERVICES.find((s) => s.id === bestId) ?? SERVICES[0];
  }, [answers, quizComplete]);

  return (
    <div className="min-h-[84vh] bg-transparent text-[#052436] dark:text-[#F4F9FA]">
      {/* Masthead */}
      <section className="bg-arham-hero-glow border-b border-[#CBE0E8]/80 dark:border-[#143748]/80">
        <div className="mx-auto max-w-[1360px] px-4 pt-10 pb-8 sm:px-10 sm:pt-18 sm:pb-10">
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
              disciplined monthly stock-SIP investing, focused growth identification, and
              data-driven sector ETF rotation. Compare each approach or use the Product Matcher
              Quiz to align with your horizon.
            </p>
          </HeroEntrance>

          {/* Rounded Segmented Pill Tabs */}
          <HeroEntrance delay={0.24} className="mt-7 sm:mt-8">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#CBE0E8] bg-white/75 p-1.5 backdrop-blur-sm dark:border-[#173D4F] dark:bg-[#051824]/75"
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
      <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-14 sm:px-10 sm:pt-12 sm:pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 sm:space-y-12"
            >
              {/* Three Distinct Separated Rounded Product Cards */}
              <div className="grid gap-6 lg:grid-cols-3">
                {SERVICES.map((svc, idx) => {
                  const accentTop =
                    svc.id === 'sankalp'
                      ? 'border-t-[#3E9B45] dark:border-t-[#7CD649]'
                      : svc.id === 'edge'
                        ? 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]'
                        : 'border-t-[#D39B12] dark:border-t-[#F5B800]';
                  return (
                  <ScrollReveal key={svc.id} delay={idx * 0.08} y={24}>
                    <SpotlightCard
                      className={`arham-glass flex h-full flex-col justify-between rounded-3xl border border-[#D4E2EE] border-t-4 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 dark:border-[#1B495C] ${accentTop}`}
                    >
                      <div>
                        <div className="flex items-center justify-end gap-2 border-b border-[#E2ECF4] pb-4 font-mono text-xs dark:border-[#153A4C]">
                          <span className="rounded-full bg-[#EAF1FB] px-3 py-0.5 text-[11px] font-semibold text-[#0A3A6B] dark:bg-[#0D2C3E] dark:text-[#8CC4FF]">
                            Risk: {svc.riskLevel}
                          </span>
                        </div>

                        <h2 className="mt-6 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-[#F4F9FA]">
                          {svc.name}
                        </h2>
                        <p className="mt-1.5 text-xs font-semibold text-[#2E7412] dark:text-[#63B631]">
                          {svc.shortSummary}
                        </p>
                        <p className="editorial-note mt-4">{svc.text}</p>

                        <div className="arham-glass-sub mt-5 rounded-2xl border border-[#CBE0E8]/80 px-4 py-3.5 dark:border-[#184154]/80">
                          <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                            Intended Role
                          </p>
                          <p className="mt-1 font-prose text-xs leading-relaxed text-[#355666] dark:text-[#C2D8E0]">
                            {svc.intendedRole}
                          </p>
                        </div>

                        <ul className="mt-6 space-y-2.5 border-t border-[#D5E6ED] pt-5 font-prose text-[13.5px] font-normal leading-[1.7] text-[#355666] dark:border-[#153A4C] dark:text-[#C2D8E0]">
                          {svc.features.map((pt) => (
                            <li key={pt} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 border-t border-[#D5E6ED] pt-5 dark:border-[#153A4C]">
                        <p className="text-[11px] leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                          <strong className="font-semibold text-[#052436] dark:text-[#E8F2F5]">
                            Approach:
                          </strong>{' '}
                          {svc.deployment} · {svc.horizon}
                        </p>
                        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#D5E6ED] pt-4 dark:border-[#153A4C]">
                          {svc.stats.map((st) => (
                            <div
                              key={st.v}
                              className="arham-glass-sub rounded-xl px-2 py-2.5 text-center"
                            >
                              <span className="block font-mono text-xs font-bold text-[#A87600] dark:text-[#F5B800]">
                                {st.k}
                              </span>
                              <span className="mt-0.5 block text-[10px] leading-tight text-[#557585] dark:text-[#8EAAB7]">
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

              {/* Interactive 4-Step Product Blueprint */}
              <ScrollReveal y={22}>
                <div className="arham-glass overflow-hidden rounded-3xl border border-[#C6DCE5]/85 p-6 sm:p-8 dark:border-[#1E4F63]/85">
                  <div className="flex flex-col gap-4 border-b border-[#CBE0E8] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-[#173E50]">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#A87600] uppercase dark:text-[#F5B800]">
                        Product Process · Four Structured Steps
                      </p>
                      <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-2xl dark:text-[#F4F9FA]">
                        How {activeProduct.name} Works
                      </h3>
                    </div>
                    <div className="inline-flex self-start rounded-full border border-[#C4DBE4] bg-white/75 p-1 sm:self-auto dark:border-[#1E4F63] dark:bg-[#04141F]/75">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedProductId(s.id)}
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

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {activeProduct.process.map((step) => (
                      <div
                        key={step.t}
                        className="arham-glass-sub rounded-2xl border border-[#DCEAF0]/80 p-5 sm:p-6 dark:border-[#153A4C]/80"
                      >
                        <h4 className="font-heading text-base font-bold text-[#052436] dark:text-[#F4F9FA]">
                          {step.t}
                        </h4>
                        <p className="editorial-note mt-2">{step.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Client Deliverables */}
              <ScrollReveal y={24}>
                <div className="space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                        Subscriber Research Delivery
                      </p>
                      <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                        What Every Research Product Includes
                      </h3>
                    </div>
                    <p className="max-w-md font-prose text-xs font-normal leading-relaxed text-[#557585] dark:text-[#8EAAB7]">
                      Published research, quarterly earnings reviews, and timely entry or exit
                      notices are delivered strictly through verified official channels.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {DELIVERABLES.map((item, idx) => (
                      <ScrollReveal key={item.number} delay={idx * 0.05} y={16}>
                        <SpotlightCard className="arham-glass flex h-full flex-col justify-between rounded-2xl border border-[#C6DCE5]/85 p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-[#173D4F]/85">
                          <div>
                            <h4 className="font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                              {item.title}
                            </h4>
                            <p className="editorial-note mt-2.5">{item.text}</p>
                          </div>
                        </SpotlightCard>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Side-by-Side Comparison Matrix */}
              <ScrollReveal y={26}>
                <div className="arham-glass overflow-hidden rounded-3xl border border-[#C6DCE5]/85 dark:border-[#173D4F]/85">
                  <div className="arham-glass-sub border-b border-[#CBE0E8] p-6 sm:p-8 dark:border-[#173D4F]">
                    <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                      Side-by-Side Overview
                    </p>
                    <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                      Product Comparison Matrix
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-arham-petrol border-b border-[#CBE0E8] font-mono text-[11px] text-[#355666] dark:border-[#1A495A] dark:text-[#C2D8E0]">
                          <th className="px-5 py-4 font-medium sm:px-6">Parameter</th>
                          <th className="px-5 py-4 font-semibold text-[#2B7A34] sm:px-6 dark:text-[#63B631]">
                            SANKALP (Stock-SIP)
                          </th>
                          <th className="px-5 py-4 font-semibold text-[#0A3A6B] sm:px-6 dark:text-[#5EEAD4]">
                            EDGE (Growth)
                          </th>
                          <th className="px-5 py-4 font-semibold text-[#B98A00] sm:px-6 dark:text-[#F5B800]">
                            SHIFT (ETF Rotation)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCEAF0] dark:divide-[#153A4C]">
                        {COMPARISON_ROWS.map((row) => (
                          <tr
                            key={row.metric}
                            className="hover:bg-white/50 dark:hover:bg-[#0B2A3C]/50"
                          >
                            <td className="px-5 py-4 font-semibold text-[#052436] sm:px-6 dark:text-[#F4F9FA]">
                              {row.metric}
                            </td>
                            <td className="px-5 py-4 font-prose text-xs font-normal text-[#355666] sm:px-6 sm:text-sm dark:text-[#B4CCD5]">
                              {row.sankalp}
                            </td>
                            <td className="px-5 py-4 font-prose text-xs font-normal text-[#355666] sm:px-6 sm:text-sm dark:text-[#B4CCD5]">
                              {row.edge}
                            </td>
                            <td className="px-5 py-4 font-prose text-xs font-normal text-[#355666] sm:px-6 sm:text-sm dark:text-[#B4CCD5]">
                              {row.shift}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </ScrollReveal>
            </motion.div>
          )}

          {activeTab === 'matcher' && (
            <motion.div
              key="matcher"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="arham-glass rounded-3xl border border-[#C6DCE5]/85 p-6 sm:p-10 dark:border-[#173D4F]/85"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5E6ED] pb-6 dark:border-[#173D4F]">
                <div>
                  <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                    3-Step Product Alignment
                  </p>
                  <h2 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                    Identify which research product aligns with your preferences.
                  </h2>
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

              <div className="mt-6">
                <div className="flex justify-between font-mono text-[11px] font-medium text-[#557585] dark:text-[#8EAAB7]">
                  <span>Completion Progress</span>
                  <span className="text-[#2E7412] tabular-nums dark:text-[#63B631]">
                    {answeredCount} / {QUIZ_QUESTIONS.length}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#D7E6EC] dark:bg-[#123344]">
                  <motion.div
                    className="h-full rounded-full bg-[#63B631]"
                    initial={false}
                    animate={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  />
                </div>
              </div>

              <div className="mt-7 grid gap-5 lg:grid-cols-3">
                {QUIZ_QUESTIONS.map((q) => (
                  <div
                    key={q.id}
                    className="arham-glass-sub rounded-2xl border border-[#CBE0E8]/80 p-5 sm:p-6 dark:border-[#173D4F]/80"
                  >
                    <h3 className="font-heading text-base font-bold leading-snug tracking-[-0.02em] text-[#052436] sm:text-lg dark:text-[#F4F9FA]">
                      {q.question}
                    </h3>
                    <div className="mt-5 space-y-2.5">
                      {q.options.map((opt, optIdx) => {
                        const selected = answers[q.id] === optIdx;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`w-full cursor-pointer rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                              selected
                                ? 'border-[#529E26] bg-[#EEF8EA]/90 text-[#052436] dark:border-[#63B631] dark:bg-[#0F3647]/85 dark:text-white'
                                : 'border-[#CBE0E8] bg-white/65 text-[#2A4B5C] hover:border-[#9CC0CE] dark:border-[#1A4355] dark:bg-[#082130]/65 dark:text-[#D8E7EC] dark:hover:border-[#2F6A80]'
                            }`}
                          >
                            <span className="block text-xs font-semibold text-[#052436] dark:text-white">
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
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {matchedService && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#0A3A6B]/20 bg-gradient-to-br from-[#0A3A6B] via-[#063154] to-[#042F47] p-6 text-white shadow-[0_22px_50px_-24px_rgba(4,47,71,0.48)] sm:flex-row sm:items-center sm:p-9 dark:border-[#1E4F66]"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#F5C533] uppercase">
                        Illustrative Product Fit
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                        {matchedService.name} — {matchedService.shortSummary}
                      </h3>
                      <p className="mt-2 max-w-2xl font-prose text-sm font-normal leading-relaxed text-[#D4E4EF]">
                        {matchedService.intendedRole} ({matchedService.horizon})
                      </p>
                    </div>
                    <NovaButton
                      label={`Enquire About ${matchedService.name}`}
                      variant="gold"
                      size="md"
                      icon={<ArrowRight className="h-3.5 w-3.5" />}
                      onClick={() =>
                        onNavigate('desk', {
                          deskTab: 'enquire',
                          preselectMandate: matchedService.name,
                        })
                      }
                      className="w-full sm:w-auto"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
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
          nextPageSubtitle="Answer three quick questions on portfolio role, volatility comfort, and capital deployment cadence to identify which research product fits your preferences."
          primaryCtaLabel="Open Product Matcher Quiz"
          onNext={() => {
            onChangeTab('matcher');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          previewItems={[
            {
              title: 'Portfolio Role Alignment',
              subtitle: 'Choose between monthly stock-SIP, focused growth, or ETF sector rotation.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => {
                onChangeTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
            },
            {
              title: 'Volatility & Drawdown Comfort',
              subtitle: 'Calibrate between diversified sector ETFs and concentrated equity conviction.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => {
                onChangeTab('matcher');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
            },
            {
              title: 'Capital Deployment Cadence',
              subtitle: 'Match fixed monthly accumulation, gradual tranches, or periodic rotation.',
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
