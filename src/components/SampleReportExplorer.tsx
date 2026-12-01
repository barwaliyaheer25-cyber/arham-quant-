import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, ArrowRight, RefreshCw, Search, X } from 'lucide-react';
import { HYPOTHETICAL_REPORTS, SampleReportProfile } from '../data/researchData';
import { NavigateFn } from '../types/navigation';
import FortPriceZoneChart, { PricePoint } from './FortPriceZoneChart';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

interface SampleReportExplorerProps {
  onNavigate: NavigateFn;
}

const FORT_PILLARS: {
  key: keyof SampleReportProfile['pillars'];
  letter: string;
  label: string;
  barColor: string;
  initialColor: string;
}[] = [
  {
    key: 'cashFlowQuality',
    letter: 'F',
    label: 'Fundamentals',
    barColor: '#0F8C9B',
    initialColor: 'text-[#0F766E] dark:text-[#2DD4BF]',
  },
  {
    key: 'businessMoat',
    letter: 'O',
    label: 'Outlook',
    barColor: '#168A4A',
    initialColor: 'text-[#2B7A34] dark:text-[#7CD649]',
  },
  {
    key: 'governanceSafety',
    letter: 'R',
    label: 'Risk',
    barColor: '#F2B705',
    initialColor: 'text-[#B98A00] dark:text-[#F5B800]',
  },
  {
    key: 'valuationMargin',
    letter: 'T',
    label: 'Trend / Trigger',
    barColor: '#DF5E22',
    initialColor: 'text-[#C2410C] dark:text-[#FB923C]',
  },
];

function RiskBars({ level }: { level: SampleReportProfile['riskRating'] }) {
  const activeCount = level === 'Low' ? 1 : level === 'Moderate' ? 2 : 3;
  return (
    <div className="mt-2.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
      <span
        className={`h-1.5 rounded-full ${
          activeCount >= 1 ? 'bg-[#3E9B45] dark:bg-[#63B631]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
      <span
        className={`h-1.5 rounded-full ${
          activeCount >= 2 ? 'bg-[#F2B705] dark:bg-[#F5B800]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
      <span
        className={`h-1.5 rounded-full ${
          activeCount >= 3 ? 'bg-[#DF5E22] dark:bg-[#F97316]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
    </div>
  );
}

/** Expand monthly report series into a crisp 45-point realistic weekly equity line matching the FORT screenshot */
function expandPriceSeries(report: SampleReportProfile): PricePoint[] {
  const src = report.priceSeries;
  if (src.length < 2) return src.map((p) => ({ label: p.month, price: p.price }));

  const out: PricePoint[] = [];
  const seed = report.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const subSteps = 4;

  for (let i = 0; i < src.length - 1; i++) {
    const a = src[i];
    const b = src[i + 1];
    const diff = b.price - a.price;
    const baseAmp = Math.max(4, Math.abs(b.price) * 0.013);
    for (let s = 0; s < subSteps; s++) {
      const f = s / subSteps;
      const jitter =
        s === 0
          ? 0
          : Math.sin((i * subSteps + s) * 1.9 + seed) * baseAmp * 0.72 +
            Math.cos((i * subSteps + s) * 3.1 + seed) * baseAmp * 0.45;
      out.push({
        label: `${a.month} W${s + 1}`,
        price: Math.round(a.price + diff * f + jitter),
      });
    }
  }
  const last = src[src.length - 1];
  out.push({ label: `${last.month} W4`, price: last.price });
  return out;
}

export default function SampleReportExplorer({ onNavigate }: SampleReportExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(HYPOTHETICAL_REPORTS[0].id);
  const [query, setQuery] = useState<string>('');
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  const selected = useMemo(
    () => HYPOTHETICAL_REPORTS.find((r) => r.id === selectedId) ?? HYPOTHETICAL_REPORTS[0],
    [selectedId],
  );

  const denseSeries = useMemo(() => expandPriceSeries(selected), [selected]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HYPOTHETICAL_REPORTS;
    return HYPOTHETICAL_REPORTS.filter(
      (r) =>
        r.company.toLowerCase().includes(q) ||
        r.ticker.toLowerCase().includes(q) ||
        r.sector.toLowerCase().includes(q) ||
        r.mandate.toLowerCase().includes(q),
    );
  }, [query]);

  const selectReport = (report: SampleReportProfile) => {
    setSelectedId(report.id);
    setQuery('');
    setDropdownOpen(false);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Intro & Live Search Control Deck */}
      <div className="arham-glass rounded-2xl border border-[#D4E2EE] p-5 sm:p-8 dark:border-[#1B495C]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B98A00] uppercase dark:text-[#F5B800]">
              Sample Research Report
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
              How an ARHAM QUANT research note is structured
            </h2>
            <p className="editorial-note mt-2 max-w-[58ch]">
              Inspect our one-page research layout—bringing together FORT scores, risk rating,
              investment horizon, allocation context, entry zones, and pre-defined review and exit
              conditions.
            </p>
          </div>

          {/* Live Search Bar */}
          <div ref={searchBoxRef} className="relative w-full lg:w-[420px]">
            <label htmlFor="sample-report-search" className="sr-only">
              Search hypothetical stock or sector
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0A3A6B] dark:text-[#F5B800]" />
            <input
              id="sample-report-search"
              type="text"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => window.setTimeout(() => setDropdownOpen(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search company, ticker, or strategy (e.g. Pharma, SHIFT, FMCG)..."
              className="w-full rounded-full border border-[#CBDCE9] bg-white/80 py-3 pr-10 pl-11 font-sans text-xs text-[#0D2236] placeholder-[#62748A] transition-colors focus:border-[#0A3A6B] focus:outline-none sm:text-[13px] dark:border-[#245A70] dark:bg-[#04131D]/75 dark:text-[#F4F9FA] dark:placeholder-[#6B8D9B] dark:focus:border-[#F5B800]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#62748A] hover:text-[#0A3A6B] dark:text-[#8EAAB7] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Instant Search Results Dropdown */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: STUDIO_EASE }}
                  className="absolute top-full right-0 left-0 z-40 mt-2 max-h-[320px] overflow-y-auto rounded-2xl border border-[#CBDCE9] bg-white/95 shadow-[0_24px_60px_-16px_rgba(10,58,107,0.24)] backdrop-blur-md dark:border-[#245A70] dark:bg-[#051824]/96 dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                >
                  {matches.length > 0 ? (
                    <div className="divide-y divide-[#E6ECF3] p-1.5 dark:divide-[#153A4C]">
                      {matches.map((item) => {
                        const isSelected = item.id === selected.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseDown={() => selectReport(item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                              isSelected
                                ? 'bg-[#EAF1FB] dark:bg-[#0E3345]'
                                : 'hover:bg-[#F3F7FC] dark:hover:bg-[#0A293A]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate font-sans text-xs font-semibold text-[#0D2236] dark:text-white">
                                {item.company}{' '}
                                <span className="font-mono text-[10.5px] font-normal text-[#62748A] dark:text-[#8EAAB7]">
                                  · {item.ticker}
                                </span>
                              </p>
                              <p className="mt-0.5 truncate font-prose text-[11px] text-[#62748A] dark:text-[#8EAAB7]">
                                {item.sector} · {item.mandate}
                              </p>
                            </div>
                            <div className="shrink-0 text-right font-mono tabular-nums">
                              <span className="block text-sm font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                                {item.compositeScore}/100
                              </span>
                              <span className="text-[10px] text-[#62748A] dark:text-[#8EAAB7]">
                                {item.riskRating}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-5 text-left">
                      <p className="font-sans text-xs font-semibold text-[#0D2236] dark:text-white">
                        No hypothetical sample matches &ldquo;{query}&rdquo;
                      </p>
                      <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#62748A] dark:text-[#95B4C0]">
                        Under SEBI Research Analyst regulations, live stock recommendations are
                        available only to onboarded subscribers. Pick any hypothetical report below
                        or enquire with our desk.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onMouseDown={() => selectReport(HYPOTHETICAL_REPORTS[0])}
                          className="rounded-full border border-[#CBDCE9] bg-white px-3.5 py-1.5 font-sans text-[11px] font-semibold text-[#0A3A6B] hover:border-[#0A3A6B] dark:border-[#245A70] dark:bg-[#082130] dark:text-[#F5B800] dark:hover:border-[#F5B800]"
                        >
                          View Hypothetical Industries
                        </button>
                        <button
                          type="button"
                          onMouseDown={() => onNavigate('desk', { deskTab: 'enquire' })}
                          className="rounded-full border border-[#3E9B45]/60 bg-[#EAF6E8] px-3.5 py-1.5 font-sans text-[11px] font-semibold text-[#2B7A34] hover:bg-[#3E9B45] hover:text-white dark:border-[#63B631]/60 dark:bg-[#63B631]/15 dark:text-[#7CD649] dark:hover:bg-[#63B631] dark:hover:text-[#031018]"
                        >
                          Contact Research Desk
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Quick Lookup Strip */}
        <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto border-t border-[#E2ECF4] pt-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 dark:border-[#153A4C]">
          <span className="mr-1 shrink-0 font-sans text-xs font-medium text-[#62748A] dark:text-[#7E9FAD]">
            Quick lookup:
          </span>
          {HYPOTHETICAL_REPORTS.map((r) => {
            const active = r.id === selected.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => selectReport(r)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#0A3A6B] bg-[#0A3A6B] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                    : 'border-[#D4E2EE] bg-white/55 text-[#2A3D4F] hover:border-[#0A3A6B] hover:text-[#0A3A6B] dark:border-[#1B4659] dark:bg-[#04141F]/55 dark:text-[#B4CCD5] dark:hover:border-[#F5B800]/65 dark:hover:text-white'
                }`}
              >
                {r.ticker}
              </button>
            );
          })}
        </div>
      </div>

      {/* ONE-PAGE SAMPLE RESEARCH REPORT CANVAS — EXACT FORT FORMAT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: STUDIO_EASE }}
          className="arham-glass rounded-2xl border border-[#D4E2EE] p-5 sm:p-9 dark:border-[#1E4F63]"
        >
          {/* Explicit Sample-Only Dashed Amber Banner */}
          <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-[#E5C158] bg-[#FFF8E1]/68 px-4 py-3 text-xs text-[#5E4706] backdrop-blur-[2px] dark:border-[#F5B800]/45 dark:bg-[#F5B800]/[0.08] dark:text-[#FDE68A]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B98A00] dark:text-[#F5B800]" />
            <p className="leading-relaxed">
              <strong className="font-bold text-[#3D2D00] dark:text-[#F5B800]">
                Sample only.
              </strong>{' '}
              All figures are hypothetical, shown only to explain our report format. Not a
              recommendation.
            </p>
          </div>

          {/* Report Masthead */}
          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full border border-[#F0D999] bg-[#FFF6DC]/85 px-3 py-0.5 font-sans text-[10.5px] font-bold tracking-[0.06em] text-[#9A6E00] uppercase dark:border-[#F5B800]/35 dark:bg-[#F5B800]/15 dark:text-[#FACC15]">
                HYPOTHETICAL COMPANY
              </span>
              <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0D2236] sm:text-3xl dark:text-white">
                {selected.company}
              </h3>
              <p className="mt-1 font-prose text-xs text-[#62748A] sm:text-[13px] dark:text-[#8EAAB7]">
                {selected.sector} · {selected.exchange} · FORT Research Report
              </p>
            </div>

            <div className="shrink-0 text-left sm:text-right">
              <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                FORT score
              </p>
              <p className="mt-0.5 font-heading text-4xl font-extrabold tracking-[-0.04em] text-[#0D2236] tabular-nums sm:text-[2.75rem] dark:text-white">
                {selected.compositeScore}
                <span className="text-lg font-semibold text-[#62748A] dark:text-[#7E9FAD]">
                  /100
                </span>
              </p>
            </div>
          </div>

          {/* 3-COLUMN CORE REPORT CANVAS */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            {/* LEFT: FORT Scores */}
            <div className="arham-glass-sub flex flex-col justify-between rounded-xl border border-[#DCE6F0] p-5 lg:col-span-4 dark:border-[#1B4558]">
              <div>
                <h4 className="font-heading text-[15px] font-bold text-[#0D2236] dark:text-[#F4F9FA]">
                  FORT scores
                </h4>

                <div className="mt-5 space-y-5">
                  {FORT_PILLARS.map((p, idx) => {
                    const score = selected.pillars[p.key];
                    return (
                      <div key={p.key}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="flex items-baseline gap-2.5 font-sans text-[13.5px] font-semibold text-[#2A3D4F] dark:text-[#E8F2F5]">
                            <span
                              className={`font-heading text-2xl font-extrabold leading-none tracking-[-0.03em] ${p.initialColor}`}
                            >
                              {p.letter}
                            </span>
                            <span>{p.label}</span>
                          </span>
                          <span className="font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums dark:text-white">
                            {score}
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE6F0]/80 dark:bg-[#112F3F]">
                          <motion.div
                            key={`${selected.id}-${p.key}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: score / 100 }}
                            transition={{
                              duration: 0.65,
                              delay: idx * 0.08,
                              ease: STUDIO_EASE,
                            }}
                            style={{
                              backgroundColor: p.barColor,
                              transformOrigin: 'left center',
                            }}
                            className="h-full w-full rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CENTER: Exact Price Chart with Entry & Target Zones */}
            <div className="lg:col-span-5">
              <FortPriceZoneChart
                title="Price chart with entry and target zones"
                badgeText="HYPOTHETICAL DATA"
                series={denseSeries}
                entryZone={selected.entryZone}
                targetRange={selected.targetRange}
              />
            </div>

            {/* RIGHT: 4 Stacked Specification Cards with Dark Navy Left Accent */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:grid-cols-1">
              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Risk rating
                </p>
                <p className="mt-1 font-heading text-base font-extrabold text-[#0D2236] sm:text-[17px] dark:text-white">
                  {selected.riskRating}
                </p>
                <RiskBars level={selected.riskRating} />
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Investment horizon
                </p>
                <p className="mt-1 font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums sm:text-[16.5px] dark:text-white">
                  {selected.horizon}
                </p>
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Suggested allocation
                </p>
                <p className="mt-1 font-heading text-sm font-extrabold text-[#0D2236] sm:text-[15.5px] dark:text-white">
                  {selected.allocation}
                </p>
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#63B631]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Entry zone
                </p>
                <p className="mt-1 font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums sm:text-[17px] dark:text-[#F5B800]">
                  {selected.entryZone.label}
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM TWO-COLUMN SPLIT: REVIEW CONDITIONS & EXIT CONDITIONS */}
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] p-5 dark:border-[#1B4558]">
              <div className="flex items-center gap-2 text-[#0F8C9B] dark:text-[#2DD4BF]">
                <RefreshCw className="h-4 w-4 shrink-0" />
                <h4 className="font-heading text-[14.5px] font-bold text-[#0D2236] dark:text-[#F4F9FA]">
                  Review conditions
                </h4>
              </div>
              <ul className="mt-3.5 divide-y divide-dashed divide-[#DCE6F0] font-prose text-[12.5px] leading-relaxed text-[#2A3D4F] dark:divide-[#163A4C] dark:text-[#C2D8E0]">
                {selected.reviewConditions.map((cond) => (
                  <li key={cond} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F8C9B] dark:bg-[#2DD4BF]" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] p-5 dark:border-[#1B4558]">
              <div className="flex items-center gap-2 text-[#DF5E22] dark:text-[#F97316]">
                <X className="h-4 w-4 shrink-0" />
                <h4 className="font-heading text-[14.5px] font-bold text-[#0D2236] dark:text-[#F4F9FA]">
                  Exit conditions
                </h4>
              </div>
              <ul className="mt-3.5 divide-y divide-dashed divide-[#DCE6F0] font-prose text-[12.5px] leading-relaxed text-[#2A3D4F] dark:divide-[#163A4C] dark:text-[#C2D8E0]">
                {selected.exitConditions.map((cond) => (
                  <li key={cond} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF5E22] dark:bg-[#F97316]" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contextual Action Footer */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#DCE6F0] pt-5 sm:flex-row sm:items-center dark:border-[#173E50]">
            <p className="font-prose text-xs text-[#62748A] dark:text-[#95B4C0]">
              Want to receive live one-page FORT reports like this under our{' '}
              <strong className="font-semibold text-[#0D2236] dark:text-white">
                {selected.mandate}
              </strong>{' '}
              strategy?
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <NovaButton
                label={`Enquire About ${selected.mandate}`}
                variant="gold"
                size="sm"
                icon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={() =>
                  onNavigate('desk', {
                    deskTab: 'enquire',
                    preselectMandate: selected.mandate,
                    prefillNotes: `Interested in ${selected.mandate} research reports (reviewed ${selected.company} sample format).`,
                  })
                }
                className="w-full sm:w-auto"
              />
              <NovaButton
                label="Compare All Strategies"
                variant="outline"
                size="sm"
                onClick={() => onNavigate('mandates', { mandatesTab: 'services' })}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
