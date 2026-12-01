import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  buildStockFortProfile,
  DATA_AS_OF,
  FACTORS,
  POPULAR_SYMBOLS,
  scoreStock,
  searchStocks,
  STOCKS,
} from '../data/stockScoring';
import { NavigateFn } from '../types/navigation';
import FortPriceZoneChart from './FortPriceZoneChart';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

interface StockScorecardProps {
  onNavigate: NavigateFn;
  compact?: boolean;
}

function RiskSegments({ level }: { level: 'Low' | 'Moderate' | 'High' }) {
  const active = level === 'Low' ? 1 : level === 'Moderate' ? 2 : 3;
  return (
    <div className="mt-2.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
      <span
        className={`h-1.5 rounded-full ${
          active >= 1 ? 'bg-[#3E9B45] dark:bg-[#63B631]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
      <span
        className={`h-1.5 rounded-full ${
          active >= 2 ? 'bg-[#F2B705] dark:bg-[#F5B800]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
      <span
        className={`h-1.5 rounded-full ${
          active >= 3 ? 'bg-[#DF5E22] dark:bg-[#F97316]' : 'bg-[#D6E1EC] dark:bg-[#193B4D]'
        }`}
      />
    </div>
  );
}

export default function StockScorecard({ onNavigate, compact = false }: StockScorecardProps) {
  const [symbol, setSymbol] = useState<string>('HDFCBANK');
  const [query, setQuery] = useState<string>('');
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [missedQuery, setMissedQuery] = useState<string>('');
  const [showRawFactors, setShowRawFactors] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const stock = useMemo(
    () => STOCKS.find((s) => s.symbol === symbol) ?? STOCKS[0],
    [symbol],
  );

  const result = useMemo(() => scoreStock(stock), [stock]);
  const fort = useMemo(() => buildStockFortProfile(stock, result), [stock, result]);

  const fortRows = useMemo(
    () => [
      {
        letter: 'F',
        label: 'Fundamentals',
        score: fort.fortScores.fundamental,
        initialColor: 'text-[#0F766E] dark:text-[#2DD4BF]',
        barColor: '#0F8C9B',
        sub: result.factors.quality.metrics.map(([k, v]) => `${k} ${v}`).join(' · '),
      },
      {
        letter: 'O',
        label: 'Outlook',
        score: fort.fortScores.overview,
        initialColor: 'text-[#2B7A34] dark:text-[#7CD649]',
        barColor: '#168A4A',
        sub: result.factors.growth.metrics.map(([k, v]) => `${k} ${v}`).join(' · '),
      },
      {
        letter: 'R',
        label: 'Risk',
        score: fort.fortScores.risk,
        initialColor: 'text-[#B98A00] dark:text-[#F5B800]',
        barColor: '#F2B705',
        sub: result.factors.strength.metrics.map(([k, v]) => `${k} ${v}`).join(' · '),
      },
      {
        letter: 'T',
        label: 'Trend / Trigger',
        score: fort.fortScores.trigger,
        initialColor: 'text-[#C2410C] dark:text-[#FB923C]',
        barColor: '#DF5E22',
        sub: `${result.factors.valuation.metrics[0][0]} ${result.factors.valuation.metrics[0][1]} · ${result.factors.momentum.metrics[0][0]} ${result.factors.momentum.metrics[0][1]}`,
      },
    ],
    [fort, result],
  );

  const searchMatches = useMemo(() => {
    if (!query.trim()) return STOCKS.slice(0, 8);
    return searchStocks(query, 8);
  }, [query]);

  const pickSymbol = (sym: string) => {
    setSymbol(sym);
    setQuery('');
    setMissedQuery('');
    setDropdownOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const found = searchStocks(q, 1)[0];
    if (found) {
      pickSymbol(found.symbol);
    } else {
      setMissedQuery(q);
      setDropdownOpen(false);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Search & Quick-Pick Deck */}
      <div className="arham-glass rounded-2xl border border-[#D4E2EE] p-5 sm:p-7 dark:border-[#1E4F63]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#FFF6DC]/90 px-3 py-1 font-sans text-[11px] font-bold tracking-[0.08em] text-[#B98A00] uppercase dark:bg-[#F5B800]/15 dark:text-[#F5B800]">
              NSE Stock Score · FORT Research Format
            </span>
            <h2 className="mt-2.5 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
              Search an NSE stock. Review its quantitative score.
            </h2>
            <p className="editorial-note mt-1.5 max-w-[60ch]">
              An objective, rules-based 0–100 screen across five measurable financial and market
              factors, presented in our one-page FORT layout to help you inspect a business before
              deeper qualitative study.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative w-full lg:w-[420px]">
            <label htmlFor="nse-stock-score-search" className="sr-only">
              Search NSE stock by symbol, company name, or sector
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0A3A6B] dark:text-[#F5B800]" />
            <input
              ref={inputRef}
              id="nse-stock-score-search"
              type="text"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => window.setTimeout(() => setDropdownOpen(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setMissedQuery('');
                setDropdownOpen(true);
              }}
              placeholder="Search company or NSE symbol (e.g. TCS, HDFCBANK, BEL)..."
              className="w-full rounded-full border border-[#CBDCE9] bg-white/80 py-3 pr-10 pl-11 font-sans text-xs text-[#0D2236] placeholder-[#62748A] transition-colors focus:border-[#0A3A6B] focus:outline-none sm:text-[13px] dark:border-[#245A70] dark:bg-[#04131D]/75 dark:text-[#F4F9FA] dark:placeholder-[#6B8D9B] dark:focus:border-[#F5B800]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setMissedQuery('');
                }}
                aria-label="Clear stock search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#62748A] hover:text-[#0A3A6B] dark:text-[#8EAAB7] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: STUDIO_EASE }}
                  className="absolute top-full right-0 left-0 z-40 mt-2 max-h-[300px] overflow-y-auto rounded-2xl border border-[#CBDCE9] bg-white/95 shadow-[0_24px_60px_-16px_rgba(10,58,107,0.24)] backdrop-blur-md dark:border-[#245A70] dark:bg-[#051824]/96 dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.88)]"
                >
                  {searchMatches.length > 0 ? (
                    <div className="divide-y divide-[#E6ECF3] p-1.5 dark:divide-[#153A4C]">
                      {searchMatches.map((item) => {
                        const s = scoreStock(item);
                        return (
                          <button
                            key={item.symbol}
                            type="button"
                            onMouseDown={() => pickSymbol(item.symbol)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                              item.symbol === stock.symbol
                                ? 'bg-[#EAF1FB] dark:bg-[#0E3345]'
                                : 'hover:bg-[#F3F7FC] dark:hover:bg-[#0A293A]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate font-sans text-xs font-semibold text-[#0D2236] dark:text-white">
                                <span className="font-mono font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                                  {item.symbol}
                                </span>{' '}
                                · {item.name}
                              </p>
                              <p className="mt-0.5 truncate font-prose text-[11px] text-[#62748A] dark:text-[#8EAAB7]">
                                {item.sector}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-sm font-bold text-[#0A3A6B] tabular-nums dark:text-[#F5B800]">
                              {s.total}/100
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-4 text-xs text-[#2A3D4F] dark:text-[#A8C4CE]">
                      <p className="font-semibold text-[#0D2236] dark:text-white">
                        “{query}” isn’t in our scored universe yet.
                      </p>
                      <button
                        type="button"
                        onMouseDown={() =>
                          onNavigate('desk', {
                            deskTab: 'enquire',
                            prefillNotes: `Coverage request for stock: ${query}`,
                          })
                        }
                        className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#0A3A6B] hover:underline dark:text-[#F5B800]"
                      >
                        Request coverage
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* Popular Quick-Pick Strip */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto border-t border-[#E2ECF4] pt-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 dark:border-[#153A4C]">
          <span className="mr-1 shrink-0 font-sans text-xs font-medium text-[#62748A] dark:text-[#7E9FAD]">
            Popular:
          </span>
          {POPULAR_SYMBOLS.map((sym) => {
            const active = sym === stock.symbol;
            return (
              <button
                key={sym}
                type="button"
                onClick={() => pickSymbol(sym)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#0A3A6B] bg-[#0A3A6B] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                    : 'border-[#D4E2EE] bg-white/55 text-[#2A3D4F] hover:border-[#0A3A6B] hover:text-[#0A3A6B] dark:border-[#1B4659] dark:bg-[#04141F]/55 dark:text-[#B4CCD5] dark:hover:border-[#F5B800]/65 dark:hover:text-white'
                }`}
              >
                {sym}
              </button>
            );
          })}
          <span className="ml-auto hidden shrink-0 font-mono text-[11px] text-[#62748A] sm:inline dark:text-[#7E9FAD]">
            {STOCKS.length} NSE stocks scored
          </span>
        </div>

        {missedQuery && (
          <div
            role="status"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F0D999] bg-[#FFF6DC]/80 px-4 py-3 text-xs text-[#6B4A00] dark:border-[#F5B800]/35 dark:bg-[#F5B800]/[0.08] dark:text-[#FDE68A]"
          >
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#B98A00] dark:text-[#F5B800]" />
              <span>
                <strong className="text-[#0D2236] dark:text-white">“{missedQuery}”</strong> isn’t in
                our scored universe yet.
              </span>
            </span>
            <button
              type="button"
              onClick={() =>
                onNavigate('desk', {
                  deskTab: 'enquire',
                  prefillNotes: `Coverage request for: ${missedQuery}`,
                })
              }
              className="inline-flex items-center gap-1.5 font-semibold text-[#0A3A6B] hover:underline dark:text-[#F5B800]"
            >
              Request coverage <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* EXACT FORT ONE-PAGE STOCK REPORT CANVAS (TRANSLUCENT GLASS OVER RISING GRAPH) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stock.symbol}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: STUDIO_EASE }}
          className="arham-glass rounded-2xl border border-[#D4E2EE] p-5 sm:p-8 dark:border-[#1E4F63]"
        >
          {/* Top Dashed Amber Notice Bar (matches reference screenshot) */}
          <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-[#E5C158] bg-[#FFF8E1]/68 px-4 py-3 text-xs text-[#5E4706] backdrop-blur-[2px] dark:border-[#F5B800]/45 dark:bg-[#F5B800]/[0.08] dark:text-[#FDE68A]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B98A00] dark:text-[#F5B800]" />
            <p className="leading-relaxed">
              <strong className="font-bold text-[#3D2D00] dark:text-[#F5B800]">
                {DATA_AS_OF}.
              </strong>{' '}
              Scores and zones are generated by our rules-based model from reported financials and
              price data to explain our report format. Not a buy, sell, or hold recommendation.
            </p>
          </div>

          {/* Report Masthead */}
          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full border border-[#F0D999] bg-[#FFF6DC]/85 px-3 py-0.5 font-sans text-[10.5px] font-bold tracking-[0.06em] text-[#9A6E00] uppercase dark:border-[#F5B800]/35 dark:bg-[#F5B800]/15 dark:text-[#FACC15]">
                {stock.sector} · NSE: {stock.symbol}
              </span>
              <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0D2236] sm:text-[1.75rem] dark:text-white">
                {stock.name}
              </h3>
              <p className="mt-1 font-prose text-xs text-[#62748A] sm:text-[13px] dark:text-[#8EAAB7]">
                {stock.sector} · NSE / BSE · FORT Research Report ·{' '}
                <span className="font-semibold text-[#2B7A34] dark:text-[#7CD649]">
                  {result.band.label}
                </span>
              </p>
            </div>

            <div className="shrink-0 text-left sm:text-right">
              <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                FORT score
              </p>
              <p className="mt-0.5 font-heading text-4xl font-extrabold tracking-[-0.04em] text-[#0D2236] tabular-nums sm:text-[2.6rem] dark:text-white">
                {fort.fortComposite}
                <span className="text-lg font-semibold text-[#62748A] dark:text-[#7E9FAD]">
                  /100
                </span>
              </p>
            </div>
          </div>

          {/* 3-COLUMN BENTO GRID: FORT SCORES | EXACT PRICE ZONE CHART | 4 ACCENT KPI CARDS */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            {/* LEFT: FORT Scores Card */}
            <div className="arham-glass-sub flex flex-col justify-between rounded-xl border border-[#DCE6F0] p-4 sm:p-5 lg:col-span-4 dark:border-[#1B4558]">
              <div>
                <h4 className="font-heading text-[15px] font-bold text-[#0D2236] dark:text-[#F4F9FA]">
                  FORT scores
                </h4>

                <div className="mt-5 space-y-5">
                  {fortRows.map((row, idx) => (
                    <div key={row.letter}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="flex items-baseline gap-2.5 font-sans text-[13.5px] font-semibold text-[#2A3D4F] dark:text-[#E8F2F5]">
                          <span
                            className={`font-heading text-2xl font-extrabold leading-none tracking-[-0.03em] ${row.initialColor}`}
                          >
                            {row.letter}
                          </span>
                          <span>{row.label}</span>
                        </span>
                        <span className="font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums dark:text-white">
                          {row.score}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE6F0]/80 dark:bg-[#112F3F]">
                        <motion.div
                          key={`${stock.symbol}-${row.letter}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: row.score / 100 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.08,
                            ease: STUDIO_EASE,
                          }}
                          style={{
                            backgroundColor: row.barColor,
                            transformOrigin: 'left center',
                          }}
                          className="h-full w-full rounded-full"
                        />
                      </div>
                      <p className="mt-1.5 font-mono text-[10.5px] text-[#62748A] dark:text-[#8EAAB7]">
                        {row.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CENTER: Exact Price Chart with Entry & Target Zones */}
            <div className="lg:col-span-5">
              <FortPriceZoneChart
                title="Price chart with entry and target zones"
                badgeText="INDICATIVE MODEL"
                series={fort.priceSeries}
                entryZone={fort.entryZone}
                targetRange={fort.targetRange}
              />
            </div>

            {/* RIGHT: 4 Stacked Specification Cards with Crisp Left Navy/Gold Accent Stripe */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:grid-cols-1">
              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Risk rating
                </p>
                <p className="mt-1 font-heading text-base font-extrabold text-[#0D2236] sm:text-[17px] dark:text-white">
                  {fort.riskRating}
                </p>
                <RiskSegments level={fort.riskRating} />
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Investment horizon
                </p>
                <p className="mt-1 font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums sm:text-[16.5px] dark:text-white">
                  {fort.horizon}
                </p>
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#F5B800]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Suggested allocation
                </p>
                <p className="mt-1 font-heading text-sm font-extrabold text-[#0D2236] sm:text-[15.5px] dark:text-white">
                  {fort.allocation}
                </p>
              </div>

              <div className="arham-glass-sub rounded-xl border border-[#DCE6F0] border-l-[3.5px] border-l-[#042F47] p-4 dark:border-[#1B4558] dark:border-l-[#63B631]">
                <p className="font-sans text-xs font-medium text-[#62748A] dark:text-[#8EAAB7]">
                  Entry zone
                </p>
                <p className="mt-1 font-heading text-[15px] font-extrabold text-[#0D2236] tabular-nums sm:text-[17px] dark:text-[#F5B800]">
                  {fort.entryZone.label}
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
                {fort.reviewConditions.map((cond) => (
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
                {fort.exitConditions.map((cond) => (
                  <li key={cond} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF5E22] dark:bg-[#F97316]" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Expandable Underlying 5-Factor Quantitative Audit Strip (Investo_research raw model) */}
          <div className="mt-4 rounded-xl border border-[#DCE6F0] bg-white/30 px-4 py-3 backdrop-blur-[2px] dark:border-[#173E50] dark:bg-[#04141F]/35">
            <button
              type="button"
              onClick={() => setShowRawFactors((v) => !v)}
              className="flex w-full items-center justify-between gap-3 text-left"
              aria-expanded={showRawFactors}
            >
              <span className="font-sans text-xs font-semibold text-[#0A3A6B] dark:text-[#D8E7EC]">
                Underlying 5-Factor Quant Metrics · Promoter Holding:{' '}
                <strong className="font-mono">
                  {stock.promoter ? `${stock.promoter}%` : 'Professionally run'}
                </strong>{' '}
                · Pledge: <strong className="font-mono">{stock.pledge}%</strong>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#62748A] transition-transform duration-200 dark:text-[#8EAAB7] ${
                  showRawFactors ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {showRawFactors && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: STUDIO_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 grid gap-2.5 border-t border-[#DCE6F0] pt-3 sm:grid-cols-2 lg:grid-cols-5 dark:border-[#163B4D]">
                    {FACTORS.map((f) => {
                      const d = result.factors[f.key];
                      return (
                        <div
                          key={f.key}
                          className="rounded-lg border border-[#DCE6F0] bg-white/50 p-3 dark:border-[#173E50] dark:bg-[#061A26]/50"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-heading text-xs font-bold text-[#0D2236] dark:text-white">
                              {f.name}
                            </span>
                            <span className="font-mono text-sm font-bold text-[#0A3A6B] tabular-nums dark:text-[#F5B800]">
                              {d.score}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] text-[#62748A] dark:text-[#7E9FAD]">
                            {f.weight}% weight
                          </p>
                          <div className="mt-2 space-y-0.5 font-mono text-[11px] text-[#2A3D4F] dark:text-[#C2D8E0]">
                            {d.metrics.map(([k, v]) => (
                              <p key={k} className="flex justify-between gap-2">
                                <span className="text-[#62748A] dark:text-[#8EAAB7]">{k}</span>
                                <strong className="text-[#0D2236] dark:text-white">{v}</strong>
                              </p>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Footer */}
          <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#DCE6F0] pt-4 sm:flex-row sm:items-center dark:border-[#173E50]">
            <p className="max-w-[56ch] font-prose text-[11.5px] leading-relaxed text-[#62748A] dark:text-[#7E9FAD]">
              Scores are a rules-based research screen, not a recommendation to buy, sell, or hold
              any security.
            </p>

            <NovaButton
              label={compact ? 'Open Full Analytics Lab' : 'Inspect Sample Research Report'}
              variant="gold"
              size="sm"
              icon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => onNavigate('analytics', { analyticsTab: 'report' })}
              className="w-full shrink-0 sm:w-auto"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
