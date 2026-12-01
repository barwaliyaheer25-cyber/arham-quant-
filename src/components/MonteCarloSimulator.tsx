import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Download,
  Info,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { STUDIO_EASE } from './MotionPrimitives';

interface ReturnBracket {
  label: string;
  low: number;
  high: number;
  defaultCount: number;
  tone: 'positive' | 'neutral' | 'negative';
}

const BRACKETS: ReturnBracket[] = [
  { label: '+100% to +300%', low: 1.0, high: 3.0, defaultCount: 5, tone: 'positive' },
  { label: '−50% to +100%', low: -0.5, high: 1.0, defaultCount: 26, tone: 'neutral' },
  { label: 'Below −50%', low: -0.9, high: -0.5, defaultCount: 5, tone: 'negative' },
];

const SIM_OPTIONS = [1000, 2500, 5000, 10000, 25000, 50000];
const MONO_FONT = '"IBM Plex Mono", ui-monospace, monospace';

interface HistogramBin {
  center: number;
  rangeLabel: string;
  count: number;
}

interface ScenarioRow {
  name: string;
  value: number;
  returnPct: number;
  xirrPct: number;
}

interface SimulationResult {
  totalInvested: number;
  numPurchases: number;
  holdingMonths: number;
  numSims: number;
  probProfit: number;
  mean: number;
  median: number;
  meanXirr: number;
  medianXirr: number;
  p5: number;
  p95: number;
  portfolioBins: HistogramBin[];
  xirrBins: HistogramBin[];
  sharedMaxY: number;
  investedBinCenter: number;
  medianValBinCenter: number;
  breakEvenBinCenter: number;
  medianXirrBinCenter: number;
  scenarios: ScenarioRow[];
  csvUrl: string;
}

function fmtInr(n: number): string {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function fmtCompactInr(n: number): string {
  if (Math.abs(n) >= 1e7) return `₹${(n / 1e7).toFixed(2)}Cr`;
  if (Math.abs(n) >= 1e5) return `₹${(n / 1e5).toFixed(1)}L`;
  if (Math.abs(n) >= 1e3) return `₹${(n / 1e3).toFixed(0)}k`;
  return `₹${Math.round(n)}`;
}

function fmtPct(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (p / 100) * (sorted.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  return lo === hi ? sorted[lo] : sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildXirrLookup(
  monthlyInv: number,
  numPurchases: number,
  holdingMonths: number,
): (fv: number) => number {
  const yearFracsInv: number[] = [];
  for (let i = 0; i < numPurchases; i++) {
    yearFracsInv.push((30 * i) / 365.25);
  }
  const tFinal = (30 * holdingMonths) / 365.25;

  const R_LO = -0.5;
  const R_HI = 8.0;
  const R_PTS = 20000;
  const rGrid = new Float64Array(R_PTS);
  const fvGrid = new Float64Array(R_PTS);

  for (let k = 0; k < R_PTS; k++) {
    const r = R_LO + ((R_HI - R_LO) * k) / (R_PTS - 1);
    rGrid[k] = r;
    let fvSum = 0;
    const base = 1 + r;
    for (let i = 0; i < numPurchases; i++) {
      fvSum += Math.pow(base, tFinal - yearFracsInv[i]);
    }
    fvGrid[k] = monthlyInv * fvSum;
  }

  return function fvToXirr(fv: number): number {
    if (fv <= fvGrid[0]) return NaN;
    if (fv >= fvGrid[R_PTS - 1]) return NaN;
    let lo = 0;
    let hi = R_PTS - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (fvGrid[mid] <= fv) lo = mid;
      else hi = mid;
    }
    const t = (fv - fvGrid[lo]) / (fvGrid[hi] - fvGrid[lo]);
    return (rGrid[lo] + t * (rGrid[hi] - rGrid[lo])) * 100;
  };
}

function buildHistogram(
  values: number[],
  nbins: number,
  formatVal: (v: number) => string,
): { bins: HistogramBin[]; maxCount: number; closestCenter: (target: number) => number } {
  if (values.length === 0) {
    return { bins: [], maxCount: 10, closestCenter: () => 0 };
  }
  let min = values[0];
  let max = values[0];
  for (let i = 1; i < values.length; i++) {
    if (values[i] < min) min = values[i];
    if (values[i] > max) max = values[i];
  }
  if (max === min) {
    max = min + 1;
  }

  const binW = (max - min) / nbins;
  const counts = new Array<number>(nbins).fill(0);
  for (let i = 0; i < values.length; i++) {
    let idx = Math.floor((values[i] - min) / binW);
    if (idx >= nbins) idx = nbins - 1;
    if (idx < 0) idx = 0;
    counts[idx]++;
  }

  let maxCount = 0;
  const bins: HistogramBin[] = counts.map((count, i) => {
    if (count > maxCount) maxCount = count;
    const start = min + i * binW;
    const end = start + binW;
    const center = Number(((start + end) / 2).toFixed(2));
    return {
      center,
      rangeLabel: `${formatVal(start)} – ${formatVal(end)}`,
      count,
    };
  });

  const closestCenter = (target: number) => {
    let best = bins[0].center;
    let bestDist = Math.abs(best - target);
    for (let i = 1; i < bins.length; i++) {
      const d = Math.abs(bins[i].center - target);
      if (d < bestDist) {
        bestDist = d;
        best = bins[i].center;
      }
    }
    return best;
  };

  return { bins, maxCount, closestCenter };
}

export default function MonteCarloSimulator() {
  const { isDark } = useTheme();
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(10000);
  const [numMonths, setNumMonths] = useState<number>(36);
  const [totalStocks, setTotalStocks] = useState<number>(36);
  const [numSims, setNumSims] = useState<number>(10000);
  const [topCount, setTopCount] = useState<number>(BRACKETS[0].defaultCount);
  const [botCount, setBotCount] = useState<number>(BRACKETS[2].defaultCount);
  const [isExtended, setIsExtended] = useState<boolean>(false);
  const [extendedMonths, setExtendedMonths] = useState<number>(120);

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 10000,
  });
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const csvUrlRef = useRef<string | null>(null);
  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);
  const cancelRunRef = useRef<boolean>(false);

  const midCountRaw = totalStocks - topCount - botCount;
  const midCount = Math.max(0, midCountRaw);
  const bracketExceedError =
    midCountRaw < 0
      ? `Top (${topCount}) + Bottom (${botCount}) = ${topCount + botCount} exceeds total (${totalStocks}). Reduce inputs.`
      : null;

  useEffect(() => {
    return () => {
      cancelRunRef.current = true;
      if (csvUrlRef.current) {
        URL.revokeObjectURL(csvUrlRef.current);
      }
    };
  }, []);

  const handleMonthsChange = (val: number) => {
    const clean = Math.max(0, Math.floor(val || 0));
    setNumMonths(clean);
    if (!isExtended) {
      setTotalStocks(clean);
    }
    setValidationError(null);
  };

  const handleTotalStocksChange = (val: number) => {
    const clean = Math.max(0, Math.floor(val || 0));
    setTotalStocks(clean);
    if (!isExtended) {
      setNumMonths(clean);
    }
    setValidationError(null);
  };

  const handleExtendToggle = (checked: boolean) => {
    setIsExtended(checked);
    setValidationError(null);
    if (checked) {
      setExtendedMonths(Math.max(numMonths * 2, 120));
    } else {
      setNumMonths(totalStocks);
    }
  };

  const resetDefaults = () => {
    setMonthlyInvestment(10000);
    setNumMonths(36);
    setTotalStocks(36);
    setNumSims(10000);
    setTopCount(BRACKETS[0].defaultCount);
    setBotCount(BRACKETS[2].defaultCount);
    setIsExtended(false);
    setExtendedMonths(120);
    setValidationError(null);
  };

  const runSimulation = useCallback(async () => {
    if (isRunning) return;

    if (monthlyInvestment < 1000) {
      setValidationError('Monthly investment should be at least ₹1,000.');
      return;
    }
    if (totalStocks < 1) {
      setValidationError('Total stocks must be at least 1.');
      return;
    }
    if (midCountRaw < 0) {
      setValidationError(
        `Top (${topCount}) + Bottom (${botCount}) exceeds total stocks (${totalStocks}). Adjust your distribution.`,
      );
      return;
    }

    const numPurchases = totalStocks;
    const holdingMonths = isExtended ? extendedMonths : totalStocks;

    if (isExtended && holdingMonths < numPurchases) {
      setValidationError(
        `Holding period (${holdingMonths} months) must be at least the investment period (${numPurchases} months).`,
      );
      return;
    }

    const counts = [topCount, midCount, botCount];
    const totalDefined = counts.reduce((a, b) => a + b, 0);
    if (totalDefined === 0) {
      setValidationError('Enter at least one stock in any return bracket.');
      return;
    }

    setValidationError(null);
    setIsRunning(true);
    setProgress({ done: 0, total: numSims });
    cancelRunRef.current = false;

    const probs = counts.map((c) => c / totalDefined);
    const cumProbs = new Float64Array(BRACKETS.length);
    cumProbs[0] = probs[0];
    for (let i = 1; i < BRACKETS.length; i++) {
      cumProbs[i] = cumProbs[i - 1] + probs[i];
    }
    cumProbs[BRACKETS.length - 1] = 1.0;

    const fvToXirr = buildXirrLookup(monthlyInvestment, numPurchases, holdingMonths);
    const totalInvested = monthlyInvestment * numPurchases;
    const rng = mulberry32(Date.now() & 0xffffffff);

    const finalValues = new Float64Array(numSims);
    const xirrValues = new Float64Array(numSims);

    const BATCH = 500;
    let done = 0;

    await new Promise<void>((resolve) => {
      function processBatch() {
        if (cancelRunRef.current) {
          resolve();
          return;
        }
        const end = Math.min(done + BATCH, numSims);
        for (let s = done; s < end; s++) {
          let portfolioValue = 0;
          for (let m = 0; m < numPurchases; m++) {
            const u1 = rng();
            let bIdx = 0;
            for (let b = 0; b < cumProbs.length; b++) {
              if (u1 <= cumProbs[b]) {
                bIdx = b;
                break;
              }
            }
            const lo = BRACKETS[bIdx].low;
            const hi = BRACKETS[bIdx].high;
            const ret = lo + rng() * (hi - lo);
            portfolioValue += monthlyInvestment * (1 + ret);
          }
          finalValues[s] = portfolioValue;
          xirrValues[s] = fvToXirr(portfolioValue);
        }
        done = end;
        setProgress({ done, total: numSims });

        if (done < numSims) {
          window.requestAnimationFrame(processBatch);
        } else {
          resolve();
        }
      }
      window.requestAnimationFrame(processBatch);
    });

    if (cancelRunRef.current) {
      setIsRunning(false);
      return;
    }

    const finalArr = Array.from(finalValues);
    const sorted = finalArr.slice().sort((a, b) => a - b);
    const mean = finalArr.reduce((a, b) => a + b, 0) / numSims;
    const median = percentile(sorted, 50);
    const p5 = percentile(sorted, 5);
    const p10 = percentile(sorted, 10);
    const p25 = percentile(sorted, 25);
    const p75 = percentile(sorted, 75);
    const p90 = percentile(sorted, 90);
    const p95 = percentile(sorted, 95);

    let profitCount = 0;
    for (let i = 0; i < finalArr.length; i++) {
      if (finalArr[i] > totalInvested) profitCount++;
    }
    const probProfit = (profitCount / numSims) * 100;

    const validXirr = Array.from(xirrValues).filter((v) => !Number.isNaN(v));
    const sortedXirr = validXirr.slice().sort((a, b) => a - b);
    const meanXirr =
      validXirr.length > 0 ? validXirr.reduce((a, b) => a + b, 0) / validXirr.length : 0;
    const medianXirr = percentile(sortedXirr, 50);

    const retPct = (v: number) => (v / totalInvested - 1) * 100;

    // 48 clean responsive bins for crisp Recharts histograms with shared Y-axis scale
    const NBINS = 48;
    const valHist = buildHistogram(finalArr, NBINS, fmtCompactInr);
    const xirrHist = buildHistogram(validXirr, NBINS, (v) => `${v.toFixed(1)}%`);
    const sharedMaxY = Math.ceil(Math.max(valHist.maxCount, xirrHist.maxCount) * 1.28);

    const scenarios: ScenarioRow[] = (
      [
        ['Worst Case (5th pct)', p5],
        ['10th Percentile', p10],
        ['25th Percentile', p25],
        ['Median (50th pct)', median],
        ['Mean (Expected)', mean],
        ['75th Percentile', p75],
        ['90th Percentile', p90],
        ['Best Case (95th pct)', p95],
      ] as [string, number][]
    ).map(([name, value]) => ({
      name,
      value,
      returnPct: retPct(value),
      xirrPct: fvToXirr(value),
    }));

    // Build CSV download URL
    const rows: string[] = ['Simulation,Portfolio_Value,Absolute_Return,Return_Pct,XIRR_Pct'];
    for (let i = 0; i < numSims; i++) {
      const fv = finalValues[i];
      const xv = xirrValues[i];
      rows.push(
        `${i + 1},${fv.toFixed(2)},${(fv - totalInvested).toFixed(2)},${retPct(fv).toFixed(2)},${Number.isNaN(xv) ? '' : xv.toFixed(2)}`,
      );
    }
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    if (csvUrlRef.current) URL.revokeObjectURL(csvUrlRef.current);
    const csvUrl = URL.createObjectURL(blob);
    csvUrlRef.current = csvUrl;

    setResult({
      totalInvested,
      numPurchases,
      holdingMonths,
      numSims,
      probProfit,
      mean,
      median,
      meanXirr,
      medianXirr,
      p5,
      p95,
      portfolioBins: valHist.bins,
      xirrBins: xirrHist.bins,
      sharedMaxY,
      investedBinCenter: valHist.closestCenter(totalInvested),
      medianValBinCenter: valHist.closestCenter(median),
      breakEvenBinCenter: xirrHist.closestCenter(0),
      medianXirrBinCenter: xirrHist.closestCenter(medianXirr),
      scenarios,
      csvUrl,
    });

    setIsRunning(false);
    window.setTimeout(() => {
      resultsAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [
    isRunning,
    monthlyInvestment,
    totalStocks,
    midCountRaw,
    topCount,
    botCount,
    midCount,
    isExtended,
    extendedMonths,
    numSims,
  ]);

  const progressPct = useMemo(
    () => (progress.total > 0 ? Math.min(100, (progress.done / progress.total) * 100) : 0),
    [progress],
  );

  const inputCls =
    'mt-2 w-full rounded-lg border border-[#C6DAE8] bg-white/80 px-3.5 py-2.5 font-mono text-sm font-semibold text-[#0D2236] transition-colors focus:border-[#0A3A6B] focus:outline-none dark:border-[#1E4F63] dark:bg-[#04141F]/80 dark:text-[#F4F9FA] dark:focus:border-[#F5B800]';

  return (
    <div className="space-y-6">
      {/* Intro & Settings Card */}
      <div className="arham-glass rounded-2xl border border-[#C6DCE5] p-5 sm:p-9 dark:border-[#1E4F63]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D5E6ED] pb-6 sm:flex-row sm:items-end dark:border-[#173E50]">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#B98A00] uppercase dark:text-[#F5B800]">
              Research Tool · Interactive Strategy Modeler
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
              SANKALP Predictor
            </h2>
            <p className="editorial-note mt-2 max-w-[68ch]">
              Explore how SANKALP’s structured monthly stock-SIP approach works across a multi-year
              horizon. Adjust your monthly investment, duration, and expected return brackets to
              test how the portfolio could perform across thousands of simulated paths—showing both
              ending corpus ranges and XIRR distributions.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#C4DBE4] bg-white/70 px-3.5 py-2 font-mono text-[11px] font-medium text-[#456676] transition-colors hover:border-[#0A3A6B] hover:text-[#052436] sm:self-auto dark:border-[#1E4F63] dark:bg-[#061A26]/75 dark:text-[#9BB8C4] dark:hover:border-[#F5B800] dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>

        {/* Step 1: Investment Settings */}
        <div className="mt-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#0A3A6B] dark:text-[#F5B800]" />
            <h3 className="font-heading text-sm font-bold tracking-[-0.01em] text-[#0D2236] dark:text-[#F4F9FA]">
              1. Investment Settings
            </h3>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="mc-monthly-inv"
                className="block font-mono text-[11px] font-semibold tracking-[0.06em] text-[#557585] uppercase dark:text-[#8EAAB7]"
              >
                Monthly Investment (₹)
              </label>
              <input
                id="mc-monthly-inv"
                type="number"
                min={1000}
                step={1000}
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Number(e.target.value) || 0)}
                className={inputCls}
              />
            </div>

            {!isExtended && (
              <div>
                <label
                  htmlFor="mc-num-months"
                  className="block font-mono text-[11px] font-semibold tracking-[0.06em] text-[#557585] uppercase dark:text-[#8EAAB7]"
                >
                  Number of Months
                </label>
                <input
                  id="mc-num-months"
                  type="number"
                  min={6}
                  max={360}
                  step={1}
                  value={numMonths}
                  onChange={(e) => handleMonthsChange(Number(e.target.value))}
                  className={inputCls}
                />
              </div>
            )}

            <div>
              <label
                htmlFor="mc-num-sims"
                className="block font-mono text-[11px] font-semibold tracking-[0.06em] text-[#557585] uppercase dark:text-[#8EAAB7]"
              >
                Monte Carlo Simulations
              </label>
              <select
                id="mc-num-sims"
                value={numSims}
                onChange={(e) => setNumSims(Number(e.target.value))}
                className={inputCls}
              >
                {SIM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Expected Return Distribution */}
        <div className="mt-8 border-t border-[#D5E6ED] pt-7 dark:border-[#173E50]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-sm font-bold tracking-[-0.01em] text-[#0D2236] dark:text-[#F4F9FA]">
                2. Expected Return Distribution
              </h3>
              <p className="mt-1 font-prose text-xs text-[#557585] dark:text-[#8EAAB7]">
                Total stocks equal the number of months by default. Enter the high-return and
                deep-loss counts; the middle bracket auto-fills with the remainder.
              </p>
            </div>

            <div className="arham-glass-sub flex items-center gap-3 self-start rounded-xl border border-[#C6DAE8] px-4 py-2.5 sm:self-auto dark:border-[#1E4F63]">
              <label
                htmlFor="mc-total-stocks"
                className="font-mono text-[11px] font-semibold text-[#456676] dark:text-[#9BB8C4]"
              >
                Total Stocks {isExtended ? '(Buy Period)' : '(= Months)'}:
              </label>
              <input
                id="mc-total-stocks"
                type="number"
                min={1}
                max={360}
                step={1}
                value={totalStocks}
                onChange={(e) => handleTotalStocksChange(Number(e.target.value))}
                className="w-20 rounded-md border border-[#B9D2DC] bg-white/90 px-2.5 py-1.5 text-center font-mono text-sm font-bold text-[#0A3A6B] focus:border-[#0A3A6B] focus:outline-none dark:border-[#245A70] dark:bg-[#04141F] dark:text-[#F5B800] dark:focus:border-[#F5B800]"
              />
            </div>
          </div>

          {/* 3 Return Brackets */}
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {/* Bracket 0: +100% to +300% */}
            <div className="arham-glass-sub rounded-xl border border-[#BFE0BE] p-4 text-center transition-colors dark:border-[#225849]">
              <label
                htmlFor="mc-bracket-top"
                className="block font-mono text-xs font-bold text-[#2B7A34] dark:text-[#7CD649]"
              >
                {BRACKETS[0].label}
              </label>
              <input
                id="mc-bracket-top"
                type="number"
                min={0}
                step={1}
                value={topCount}
                onChange={(e) => {
                  setTopCount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
                  setValidationError(null);
                }}
                className="mt-2.5 w-full rounded-lg border border-[#C7E2C5] bg-white/85 px-3 py-2 text-center font-mono text-lg font-bold text-[#0D2236] focus:border-[#3E9B45] focus:outline-none dark:border-[#1E4F63] dark:bg-[#04141F]/80 dark:text-white dark:focus:border-[#7CD649]"
              />
              <p className="mt-2 font-mono text-[10.5px] text-[#557585] dark:text-[#8EAAB7]">
                Outperformers ({totalStocks > 0 ? ((topCount / totalStocks) * 100).toFixed(0) : 0}%)
              </p>
            </div>

            {/* Bracket 1: -50% to +100% (Auto-filled) */}
            <div className="arham-glass-sub rounded-xl border border-[#BDD4EE] bg-[#EAF1FB]/40 p-4 text-center dark:border-[#1E4F63] dark:bg-[#0A2B3D]/35">
              <label
                htmlFor="mc-bracket-mid"
                className="block font-mono text-xs font-bold text-[#0A3A6B] dark:text-[#5EEAD4]"
              >
                {BRACKETS[1].label}
              </label>
              <input
                id="mc-bracket-mid"
                type="number"
                readOnly
                tabIndex={-1}
                value={midCount}
                className="mt-2.5 w-full cursor-default rounded-lg border border-[#C6DAE8] bg-[#EAF1FB]/70 px-3 py-2 text-center font-mono text-lg font-bold text-[#0A3A6B] focus:outline-none dark:border-[#1D4B5E] dark:bg-[#072030]/80 dark:text-[#5EEAD4]"
              />
              <span className="mt-2 inline-block rounded-full bg-[#EAF1FB] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.06em] text-[#0A3A6B] uppercase dark:bg-[#0E3648] dark:text-[#5EEAD4]">
                Auto-calculated ({totalStocks > 0 ? ((midCount / totalStocks) * 100).toFixed(0) : 0}
                %)
              </span>
            </div>

            {/* Bracket 2: Below -50% */}
            <div className="arham-glass-sub rounded-xl border border-rose-200 p-4 text-center transition-colors dark:border-rose-500/30">
              <label
                htmlFor="mc-bracket-bot"
                className="block font-mono text-xs font-bold text-rose-700 dark:text-rose-400"
              >
                {BRACKETS[2].label}
              </label>
              <input
                id="mc-bracket-bot"
                type="number"
                min={0}
                step={1}
                value={botCount}
                onChange={(e) => {
                  setBotCount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
                  setValidationError(null);
                }}
                className="mt-2.5 w-full rounded-lg border border-rose-200 bg-white/85 px-3 py-2 text-center font-mono text-lg font-bold text-[#0D2236] focus:border-rose-500 focus:outline-none dark:border-[#1E4F63] dark:bg-[#04141F]/80 dark:text-white dark:focus:border-rose-400"
              />
              <p className="mt-2 font-mono text-[10.5px] text-[#557585] dark:text-[#8EAAB7]">
                Deep drawdowns ({totalStocks > 0 ? ((botCount / totalStocks) * 100).toFixed(0) : 0}
                %)
              </p>
            </div>
          </div>

          {bracketExceedError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50/85 px-4 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{bracketExceedError}</span>
            </div>
          )}

          {/* Extend Holding Horizon Toggle */}
          <div className="arham-glass-sub mt-5 rounded-xl border border-[#CBE0E8] p-4 dark:border-[#184255]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="mc-extend-toggle"
                  className="cursor-pointer font-sans text-xs font-semibold text-[#0D2236] sm:text-[13px] dark:text-[#F4F9FA]"
                >
                  Extend simulation beyond stock pool
                </label>
                <p className="mt-0.5 font-prose text-xs text-[#557585] dark:text-[#8EAAB7]">
                  {isExtended
                    ? 'Invest for the stock-count months, then hold without new investments and evaluate XIRR at a later month.'
                    : 'Months and stocks are synced. Enable to hold longer without adding new monthly investments.'}
                </p>
              </div>
              <button
                id="mc-extend-toggle"
                type="button"
                role="switch"
                aria-checked={isExtended}
                onClick={() => handleExtendToggle(!isExtended)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
                  isExtended
                    ? 'border-[#0A3A6B] bg-[#0A3A6B] dark:border-[#F5B800] dark:bg-[#F5B800]'
                    : 'border-[#B9D2DC] bg-[#DCE7EE] dark:border-[#245A70] dark:bg-[#0B2A3C]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform dark:bg-[#031018] ${
                    isExtended ? 'translate-x-5.5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {isExtended && (
              <div className="mt-4 max-w-xs border-t border-[#D5E6ED] pt-4 dark:border-[#173E50]">
                <label
                  htmlFor="mc-extended-months"
                  className="block font-mono text-[11px] font-semibold tracking-[0.04em] text-[#557585] uppercase dark:text-[#8EAAB7]"
                >
                  Check Portfolio at Month (hold without new investment)
                </label>
                <input
                  id="mc-extended-months"
                  type="number"
                  min={Math.max(1, totalStocks)}
                  max={360}
                  step={1}
                  value={extendedMonths}
                  onChange={(e) => {
                    setExtendedMonths(Math.max(1, Math.floor(Number(e.target.value) || 0)));
                    setValidationError(null);
                  }}
                  className={inputCls}
                />
              </div>
            )}
          </div>

          {validationError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50/85 px-4 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Run Button & Live Progress */}
          <div className="mt-6">
            <button
              type="button"
              disabled={isRunning || Boolean(bracketExceedError)}
              onClick={runSimulation}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0A3A6B] px-6 py-4 font-sans text-sm font-bold tracking-[0.02em] text-white shadow-[0_14px_34px_-14px_rgba(10,58,107,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#072B50] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 dark:bg-[#F5B800] dark:text-[#031018] dark:shadow-[0_14px_34px_-14px_rgba(245,184,0,0.5)] dark:hover:bg-[#FACC15]"
            >
              <Play className="h-4 w-4 fill-current" />
              {isRunning
                ? `Running ${numSims.toLocaleString('en-IN')} Simulations...`
                : `Run ${numSims.toLocaleString('en-IN')} Monte Carlo Simulations`}
            </button>

            {isRunning && (
              <div className="mt-3">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE7EE] dark:bg-[#102E3D]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0A3A6B] to-[#3E9B45] transition-all duration-150 dark:from-[#F5B800] dark:to-[#7CD649]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-center font-mono text-[11px] text-[#557585] tabular-nums dark:text-[#8EAAB7]">
                  {progress.done.toLocaleString('en-IN')} / {progress.total.toLocaleString('en-IN')}{' '}
                  simulations ({progressPct.toFixed(0)}%)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <motion.div
          ref={resultsAnchorRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: STUDIO_EASE }}
          className="scroll-mt-28 space-y-6"
        >
          {/* 6 KPI Metric Cards */}
          <div className="arham-glass rounded-2xl border border-[#C6DCE5] p-5 sm:p-8 dark:border-[#1E4F63]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D5E6ED] pb-4 dark:border-[#173E50]">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                  Simulation Output · {result.numSims.toLocaleString('en-IN')} Runs
                </p>
                <h3 className="mt-1 font-heading text-xl font-extrabold text-[#0A3A6B] sm:text-2xl dark:text-white">
                  Projected Outcome Summary
                </h3>
              </div>
              <span className="font-mono text-xs text-[#557585] dark:text-[#8EAAB7]">
                {result.numPurchases} monthly buys · Evaluated at month {result.holdingMonths}
              </span>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  label: 'Total Invested',
                  value: fmtInr(result.totalInvested),
                  delta: null as number | null,
                },
                {
                  label: 'Probability of Profit',
                  value: fmtPct(result.probProfit),
                  delta: null as number | null,
                },
                {
                  label: 'Expected (Mean) Value',
                  value: fmtInr(result.mean),
                  delta: (result.mean / result.totalInvested - 1) * 100,
                },
                {
                  label: 'Mean XIRR',
                  value: fmtPct(result.meanXirr),
                  delta: null as number | null,
                },
                {
                  label: 'Worst Case (5th pct)',
                  value: fmtInr(result.p5),
                  delta: (result.p5 / result.totalInvested - 1) * 100,
                },
                {
                  label: 'Best Case (95th pct)',
                  value: fmtInr(result.p95),
                  delta: (result.p95 / result.totalInvested - 1) * 100,
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="arham-glass-sub rounded-xl border border-[#CBE0E8] p-4 sm:p-5 dark:border-[#184356]"
                >
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#557585] uppercase dark:text-[#8EAAB7]">
                    {card.label}
                  </p>
                  <p className="mt-1.5 font-heading text-xl font-extrabold text-[#0D2236] tabular-nums sm:text-2xl dark:text-white">
                    {card.value}
                  </p>
                  {card.delta !== null && (
                    <p
                      className={`mt-1 font-mono text-xs font-semibold tabular-nums ${
                        card.delta >= 0
                          ? 'text-[#2B7A34] dark:text-[#7CD649]'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {card.delta >= 0 ? '+' : ''}
                      {card.delta.toFixed(1)}% vs invested
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Two Distribution Histograms (Shared Y-Axis Scale) */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Portfolio Value Histogram */}
            <div className="arham-glass rounded-2xl border border-[#C6DCE5] p-5 sm:p-7 dark:border-[#1E4F63]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-heading text-base font-bold text-[#0A3A6B] sm:text-lg dark:text-white">
                    Distribution of Final Portfolio Values
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                    Invested: {fmtInr(result.totalInvested)} · Median: {fmtInr(result.median)}
                  </p>
                </div>
              </div>

              <div className="mt-5 h-[290px] w-full sm:h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={result.portfolioBins}
                    margin={{ top: 22, right: 12, left: -8, bottom: 8 }}
                    barCategoryGap={1}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,58,107,0.08)'}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="center"
                      tickFormatter={(v) => fmtCompactInr(Number(v))}
                      minTickGap={28}
                      tick={{
                        fontSize: 10.5,
                        fill: isDark ? 'rgba(255,255,255,0.68)' : '#4B6C7D',
                        fontFamily: MONO_FONT,
                      }}
                      axisLine={{ stroke: isDark ? 'rgba(255,255,255,0.14)' : '#CBE0E8' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, result.sharedMaxY]}
                      tick={{
                        fontSize: 10.5,
                        fill: isDark ? 'rgba(255,255,255,0.68)' : '#4B6C7D',
                        fontFamily: MONO_FONT,
                      }}
                      axisLine={false}
                      tickLine={false}
                      width={48}
                    />
                    <Tooltip
                      cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(10,58,107,0.05)' }}
                      contentStyle={{
                        backgroundColor: isDark ? '#031018' : '#FFFFFF',
                        border: isDark ? '1px solid #245A70' : '1px solid #C6DCE5',
                        borderRadius: '8px',
                        color: isDark ? '#F4F9FA' : '#0D2236',
                        fontSize: '12px',
                        fontFamily: MONO_FONT,
                      }}
                      labelFormatter={(_label, payload) => {
                        const row = payload?.[0]?.payload as HistogramBin | undefined;
                        return row ? `Range: ${row.rangeLabel}` : '';
                      }}
                      formatter={(val: unknown) => [
                        `${Number(val).toLocaleString('en-IN')} runs`,
                        'Simulations',
                      ]}
                    />
                    <Bar
                      dataKey="count"
                      fill={isDark ? '#2DD4BF' : '#0A3A6B'}
                      fillOpacity={0.76}
                      radius={[2, 2, 0, 0]}
                    />
                    <ReferenceLine
                      x={result.investedBinCenter}
                      stroke="#E11D48"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      label={{
                        value: 'Invested',
                        position: 'top',
                        fill: isDark ? '#FB7185' : '#BE123C',
                        fontSize: 10.5,
                        fontFamily: MONO_FONT,
                      }}
                    />
                    <ReferenceLine
                      x={result.medianValBinCenter}
                      stroke={isDark ? '#7CD649' : '#2B7A34'}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      label={{
                        value: 'Median',
                        position: 'insideTopRight',
                        fill: isDark ? '#7CD649' : '#2B7A34',
                        fontSize: 10.5,
                        fontFamily: MONO_FONT,
                      }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* XIRR Histogram */}
            <div className="arham-glass rounded-2xl border border-[#C6DCE5] p-5 sm:p-7 dark:border-[#1E4F63]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-heading text-base font-bold text-[#0A3A6B] sm:text-lg dark:text-white">
                    Distribution of XIRR (%)
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                    Break-even: 0.0% · Median XIRR: {result.medianXirr.toFixed(1)}%
                  </p>
                </div>
              </div>

              <div className="mt-5 h-[290px] w-full sm:h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={result.xirrBins}
                    margin={{ top: 22, right: 12, left: -8, bottom: 8 }}
                    barCategoryGap={1}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,58,107,0.08)'}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="center"
                      tickFormatter={(v) => `${Number(v).toFixed(0)}%`}
                      minTickGap={28}
                      tick={{
                        fontSize: 10.5,
                        fill: isDark ? 'rgba(255,255,255,0.68)' : '#4B6C7D',
                        fontFamily: MONO_FONT,
                      }}
                      axisLine={{ stroke: isDark ? 'rgba(255,255,255,0.14)' : '#CBE0E8' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, result.sharedMaxY]}
                      tick={{
                        fontSize: 10.5,
                        fill: isDark ? 'rgba(255,255,255,0.68)' : '#4B6C7D',
                        fontFamily: MONO_FONT,
                      }}
                      axisLine={false}
                      tickLine={false}
                      width={48}
                    />
                    <Tooltip
                      cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(10,58,107,0.05)' }}
                      contentStyle={{
                        backgroundColor: isDark ? '#031018' : '#FFFFFF',
                        border: isDark ? '1px solid #245A70' : '1px solid #C6DCE5',
                        borderRadius: '8px',
                        color: isDark ? '#F4F9FA' : '#0D2236',
                        fontSize: '12px',
                        fontFamily: MONO_FONT,
                      }}
                      labelFormatter={(_label, payload) => {
                        const row = payload?.[0]?.payload as HistogramBin | undefined;
                        return row ? `XIRR Range: ${row.rangeLabel}` : '';
                      }}
                      formatter={(val: unknown) => [
                        `${Number(val).toLocaleString('en-IN')} runs`,
                        'Simulations',
                      ]}
                    />
                    <Bar
                      dataKey="count"
                      fill={isDark ? '#F5B800' : '#D49800'}
                      fillOpacity={0.78}
                      radius={[2, 2, 0, 0]}
                    />
                    <ReferenceLine
                      x={result.breakEvenBinCenter}
                      stroke={isDark ? 'rgba(255,255,255,0.45)' : '#64748B'}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      label={{
                        value: '0% Break-even',
                        position: 'top',
                        fill: isDark ? '#CBD5E1' : '#475569',
                        fontSize: 10.5,
                        fontFamily: MONO_FONT,
                      }}
                    />
                    <ReferenceLine
                      x={result.medianXirrBinCenter}
                      stroke={isDark ? '#7CD649' : '#2B7A34'}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      label={{
                        value: 'Median',
                        position: 'insideTopRight',
                        fill: isDark ? '#7CD649' : '#2B7A34',
                        fontSize: 10.5,
                        fontFamily: MONO_FONT,
                      }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Scenario Summary Table + CSV Download */}
          <div className="arham-glass rounded-2xl border border-[#C6DCE5] overflow-hidden dark:border-[#1E4F63]">
            <div className="arham-glass-sub flex flex-wrap items-center justify-between gap-4 border-b border-[#CBE0E8] px-5 py-4 sm:px-7 sm:py-5 dark:border-[#173E50]">
              <div>
                <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#B98A00] uppercase dark:text-[#F5B800]">
                  Percentile Distribution
                </p>
                <h4 className="mt-1 font-heading text-lg font-extrabold text-[#0A3A6B] sm:text-xl dark:text-white">
                  Scenario Summary
                </h4>
              </div>

              <a
                href={result.csvUrl}
                download="sankalp_predictor_results.csv"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#0A3A6B] bg-[#0A3A6B] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#072B50] dark:border-[#F5B800] dark:bg-[#F5B800]/15 dark:text-[#F5B800] dark:hover:bg-[#F5B800] dark:hover:text-[#031018]"
              >
                <Download className="h-3.5 w-3.5" />
                Download CSV ({result.numSims.toLocaleString('en-IN')} rows)
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-arham-petrol border-b border-[#CBE0E8] font-mono text-[11px] text-[#355666] uppercase dark:border-[#184356] dark:text-[#B4CCD5]">
                    <th className="px-5 py-3.5 font-semibold sm:px-7">Scenario</th>
                    <th className="px-4 py-3.5 text-right font-semibold">Portfolio Value (₹)</th>
                    <th className="px-4 py-3.5 text-right font-semibold">Return %</th>
                    <th className="px-5 py-3.5 text-right font-semibold sm:px-7">XIRR %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCEAF0] font-mono tabular-nums dark:divide-[#153A4C]">
                  {result.scenarios.map((row) => {
                    const pos = row.value >= result.totalInvested;
                    const highlight = row.name.startsWith('Median');
                    return (
                      <tr
                        key={row.name}
                        className={
                          highlight
                            ? 'bg-[#EAF6E8]/55 font-semibold dark:bg-[#0B2E3E]/60'
                            : 'hover:bg-white/45 dark:hover:bg-[#082231]/55'
                        }
                      >
                        <td className="px-5 py-3.5 font-sans font-semibold text-[#0D2236] sm:px-7 dark:text-[#F4F9FA]">
                          {row.name}
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold text-[#0D2236] dark:text-white">
                          {fmtInr(row.value)}
                        </td>
                        <td
                          className={`px-4 py-3.5 text-right font-semibold ${
                            pos
                              ? 'text-[#2B7A34] dark:text-[#7CD649]'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {row.returnPct >= 0 ? '+' : ''}
                          {row.returnPct.toFixed(2)}%
                        </td>
                        <td
                          className={`px-5 py-3.5 text-right font-semibold sm:px-7 ${
                            pos
                              ? 'text-[#2B7A34] dark:text-[#7CD649]'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {Number.isNaN(row.xirrPct) ? '—' : `${row.xirrPct.toFixed(2)}%`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Percentile Tip & Scope Disclaimer */}
          <div className="arham-glass-sub flex items-start gap-3 rounded-xl border border-[#BDD4EE] p-4 sm:p-5 dark:border-[#1E4F63]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3A6B] dark:text-[#5EEAD4]" />
            <div className="space-y-1.5 font-prose text-xs leading-relaxed text-[#2A3D4F] dark:text-[#C2D8E0]">
              <p>
                <strong className="font-sans font-semibold text-[#0A3A6B] dark:text-white">
                  Interpreting the distribution:
                </strong>{' '}
                Focus on the 5th–10th percentile outcomes when setting conservative expectations.
                Mean outcomes can be pulled upward by a small number of high-return outliers.
              </p>
              <p className="text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                This simulator is a mathematical illustration driven entirely by your chosen inputs
                and return brackets. It does not predict actual equity performance or assure returns.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
