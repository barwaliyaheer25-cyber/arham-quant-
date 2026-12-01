import { AnimatePresence, motion } from 'motion/react';
import { Activity, ArrowRight, Award, FileSearch } from 'lucide-react';
import { AnalyticsTab, NavigateFn } from '../types/navigation';
import MonteCarloSimulator from './MonteCarloSimulator';
import { HeroEntrance, NovaButton, STUDIO_EASE, TextReveal } from './MotionPrimitives';
import SampleReportExplorer from './SampleReportExplorer';
import StockScorecard from './StockScorecard';

interface QuantTerminalPageProps {
  activeTab: AnalyticsTab;
  onChangeTab: (tab: AnalyticsTab) => void;
  onNavigate: NavigateFn;
}

export default function QuantTerminalPage({
  activeTab,
  onChangeTab,
  onNavigate,
}: QuantTerminalPageProps) {
  return (
    <div className="min-h-[84vh] bg-transparent pb-20 text-[#052436] sm:pb-24 dark:text-[#F4F9FA]">
      {/* Masthead */}
      <section className="bg-arham-hero-glow border-b border-[#CBE0E8]/80 dark:border-[#143748]/80">
        <div className="mx-auto max-w-[1360px] px-4 pt-10 pb-8 sm:px-10 sm:pt-20 sm:pb-10">
          <HeroEntrance delay={0.04}>
            <p className="editorial-kicker">ARHAM QUANT · Research Tools &amp; Reports</p>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-3.5">
            <h1 className="font-heading text-[clamp(2rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#052436] dark:text-[#F4F9FA]">
              Research Tools &amp; Sample Reports
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.18}>
            <p className="editorial-lead mt-4 max-w-[48rem] sm:mt-5">
              Evaluate NSE companies with our rules-based Stock Score, inspect a one-page Sample
              Research Report, or use the SANKALP Predictor to see how our monthly stock-SIP
              approach works and test potential return scenarios.
            </p>
          </HeroEntrance>

          {/* 3 Focused Research Tool Tabs */}
          <HeroEntrance delay={0.24} className="mt-7 sm:mt-8">
            <div
              className="no-scrollbar -mx-4 flex overflow-x-auto border-b border-[#CBE0E8] px-4 sm:mx-0 sm:inline-flex sm:flex-wrap sm:overflow-visible sm:px-0 dark:border-[#173E50]"
              role="tablist"
            >
              {(
                [
                  { id: 'scorecard', label: 'NSE Stock Score', icon: Award },
                  { id: 'report', label: 'Sample Research Report', icon: FileSearch },
                  { id: 'predictor', label: 'SANKALP Predictor', icon: Activity },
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
                    className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 px-3.5 py-3 text-xs font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-[13px] ${
                      active
                        ? 'text-[#052436] dark:text-white'
                        : 'text-[#557585] hover:text-[#052436] dark:text-[#8EAAB7] dark:hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        active
                          ? 'text-[#B57E00] dark:text-[#F5B800]'
                          : 'text-[#6A8C9B] dark:text-[#6A8C9B]'
                      }`}
                    />
                    <span>{t.label}</span>
                    {active && (
                      <motion.span
                        layoutId="analytics-tab-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute right-0 -bottom-px left-0 h-[2.5px] bg-[#D49800] dark:bg-[#F5B800]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-10 sm:pt-12">
        <AnimatePresence mode="wait">
          {/* TAB 1: NSE STOCK SCORE */}
          {activeTab === 'scorecard' && (
            <motion.div
              key="scorecard"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
            >
              <StockScorecard onNavigate={onNavigate} />
            </motion.div>
          )}

          {/* TAB 2: SAMPLE RESEARCH REPORT */}
          {activeTab === 'report' && (
            <motion.div
              key="report"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
            >
              <SampleReportExplorer onNavigate={onNavigate} />
            </motion.div>
          )}

          {/* TAB 3: SANKALP PREDICTOR */}
          {activeTab === 'predictor' && (
            <motion.div
              key="predictor"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
            >
              <MonteCarloSimulator />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Navigation Bridge */}
        <div className="arham-glass mt-8 flex flex-col items-start justify-between gap-6 border border-[#C6DCE5] p-6 sm:mt-10 sm:flex-row sm:items-center sm:p-9 dark:border-[#173E50]">
          <div>
            <p className="font-mono text-[11px] font-medium text-[#A87600] dark:text-[#F5B800]">
              Next Step
            </p>
            <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-2xl dark:text-[#F4F9FA]">
              Compare SANKALP, EDGE, and SHIFT side by side.
            </h3>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <NovaButton
              label="Explore Strategies"
              variant="gold"
              size="md"
              icon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
              className="w-full sm:w-auto"
            />
            <NovaButton
              label="How We Research"
              variant="outline"
              size="md"
              onClick={() => onNavigate('process')}
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
