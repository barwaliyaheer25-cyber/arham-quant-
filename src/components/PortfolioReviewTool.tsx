import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavigateFn } from '../types/navigation';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

interface PortfolioReviewToolProps {
  onNavigate: NavigateFn;
}

const MONO_FONT = '"IBM Plex Mono", ui-monospace, monospace';

type HoldingsBucket = 'under8' | '8to18' | '19to35' | 'over35';
type HorizonBucket = '1to3' | '3to5' | '5plus';

const DISCIPLINE_CHECKS = [
  {
    id: 'cashflow',
    step: '01',
    label: 'I check Operating Cash Flow vs. Profit before investing in a stock',
  },
  {
    id: 'overlap',
    step: '02',
    label: 'I track sector and mutual-fund overlap across my holdings',
  },
  {
    id: 'pledge',
    step: '03',
    label: 'I screen promoter pledge and debt levels before allocating capital',
  },
  {
    id: 'exit',
    step: '04',
    label: 'Every holding has a written thesis invalidation or exit rule',
  },
] as const;

export default function PortfolioReviewTool({ onNavigate }: PortfolioReviewToolProps) {
  const { isDark } = useTheme();
  const [largeCap, setLargeCap] = useState(40);
  const [midSmall, setMidSmall] = useState(35);
  const [etfs, setEtfs] = useState(10);
  const [goldDebt, setGoldDebt] = useState(10);
  const [cash, setCash] = useState(5);

  const [holdings, setHoldings] = useState<HoldingsBucket>('19to35');
  const [horizon, setHorizon] = useState<HorizonBucket>('3to5');
  const [checks, setChecks] = useState<Record<string, boolean>>({
    cashflow: true,
    overlap: false,
    pledge: false,
    exit: false,
  });
  const [copied, setCopied] = useState(false);

  const totalAlloc = largeCap + midSmall + etfs + goldDebt + cash;

  const diagnostic = useMemo(() => {
    const safeTotal = Math.max(1, totalAlloc);
    const normLarge = Math.round((largeCap / safeTotal) * 100);
    const normMidSmall = Math.round((midSmall / safeTotal) * 100);
    const normEtfs = Math.round((etfs / safeTotal) * 100);
    const normGoldDebt = Math.round((goldDebt / safeTotal) * 100);
    const normCash = Math.max(0, 100 - normLarge - normMidSmall - normEtfs - normGoldDebt);

    const fundamentalScore = (checks.cashflow ? 65 : 25) + (normLarge + normEtfs >= 35 ? 35 : 15);
    const balanceScore =
      (holdings === '8to18' ? 50 : holdings === '19to35' ? 38 : 22) +
      (checks.overlap ? 25 : 8) +
      (normMidSmall <= 45 ? 25 : 10);
    const riskScore =
      (checks.pledge ? 45 : 15) +
      (normGoldDebt + normCash >= 12 ? 35 : normGoldDebt + normCash >= 6 ? 20 : 8) +
      (normMidSmall <= 50 ? 20 : 5);
    const exitScore =
      (checks.exit ? 75 : 22) + (horizon === '5plus' ? 25 : horizon === '3to5' ? 18 : 10);

    const overall = Math.round(
      fundamentalScore * 0.28 + balanceScore * 0.24 + riskScore * 0.26 + exitScore * 0.22,
    );

    const grade =
      overall >= 78
        ? 'Disciplined & Well-Structured'
        : overall >= 56
          ? 'Moderate — Gaps Identified'
          : 'Needs Structural Overhaul';

    const findings: { type: 'gap' | 'strength'; text: string }[] = [];

    if (!checks.cashflow) {
      findings.push({
        type: 'gap',
        text: 'Accounting profits are not yet cross-checked against Operating Cash Flow.',
      });
    } else {
      findings.push({
        type: 'strength',
        text: 'Cash-flow verification habit aligns directly with Stage 01 financial screening.',
      });
    }

    if (normMidSmall > 45) {
      findings.push({
        type: 'gap',
        text: `${normMidSmall}% mid & small-cap concentration increases drawdown risk during domestic liquidity squeezes.`,
      });
    }

    if (normGoldDebt < 10) {
      findings.push({
        type: 'gap',
        text: 'Minimal gold or defensive allocation leaves core wealth unhedged against equity regime shifts.',
      });
    } else {
      findings.push({
        type: 'strength',
        text: `${normGoldDebt}% defensive sleeve helps cushion equity cycle drawdowns.`,
      });
    }

    if (holdings === 'over35') {
      findings.push({
        type: 'gap',
        text: 'Over 35 holdings dilutes high-conviction winners and usually mirrors an expensive index.',
      });
    } else if (holdings === 'under8') {
      findings.push({
        type: 'gap',
        text: 'Fewer than 8 holdings introduces steep single-company governance risk.',
      });
    }

    if (!checks.pledge) {
      findings.push({
        type: 'gap',
        text: 'Unchecked promoter pledges and leverage expose capital to forced-liquidation shocks.',
      });
    }

    if (!checks.exit) {
      findings.push({
        type: 'gap',
        text: 'Missing written exit rules turn temporary thesis breaks into multi-year capital traps.',
      });
    }

    let recommendedMandate: 'SHIFT' | 'EDGE' | 'SANKALP' = 'SANKALP';
    let mandateReason =
      'SANKALP offers a disciplined stock-SIP approach to long-term investing—accumulating fundamentally researched businesses monthly over a structured 36-month horizon.';

    if (normGoldDebt < 10 || horizon === '1to3' || normEtfs >= 25) {
      recommendedMandate = 'SHIFT';
      mandateReason =
        'SHIFT provides an ETF-focused research approach using data-driven sector rotation to capture shifting leadership while reducing single-stock concentration.';
    } else if (normMidSmall >= 35) {
      recommendedMandate = 'EDGE';
      mandateReason =
        'EDGE applies a growth-based investing approach—pairing market-strength signals with bottom-up fundamental validation across up to 15 focused stocks.';
    }

    const chartData = [
      { bucket: 'Large-Cap', Yours: normLarge, Reference: 40 },
      { bucket: 'Mid/Small', Yours: normMidSmall, Reference: 25 },
      { bucket: 'ETFs', Yours: normEtfs, Reference: 15 },
      { bucket: 'Gold/Debt', Yours: normGoldDebt, Reference: 15 },
      { bucket: 'Cash', Yours: normCash, Reference: 5 },
    ];

    const summaryText = `Portfolio Health Rating: ${overall}/100 (${grade})\nAllocation: Large-Cap ${normLarge}%, Mid/Small ${normMidSmall}%, ETFs ${normEtfs}%, Gold/Debt ${normGoldDebt}%, Cash ${normCash}%\nSub-Scores: Fundamental ${fundamentalScore}/100, Balance ${balanceScore}/100, Risk ${riskScore}/100, Exit ${exitScore}/100\nAligned Strategy: ${recommendedMandate}`;

    return {
      overall,
      grade,
      subScores: [
        { label: 'Fundamental Hygiene', value: fundamentalScore },
        { label: 'Portfolio Balance', value: balanceScore },
        { label: 'Downside Protection', value: riskScore },
        { label: 'Exit Discipline', value: exitScore },
      ],
      findings: findings.slice(0, 4),
      recommendedMandate,
      mandateReason,
      chartData,
      summaryText,
    };
  }, [largeCap, midSmall, etfs, goldDebt, cash, totalAlloc, holdings, horizon, checks]);

  const resetAll = () => {
    setLargeCap(40);
    setMidSmall(35);
    setEtfs(10);
    setGoldDebt(10);
    setCash(5);
    setHoldings('19to35');
    setHorizon('3to5');
    setChecks({ cashflow: true, overlap: false, pledge: false, exit: false });
  };

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (diagnostic.overall / 100) * circumference;

  return (
    <div className="arham-glass border border-[#C6DCE5] text-[#052436] dark:border-[#1E4F63] dark:text-white">
      <div className="grid lg:grid-cols-12">
        {/* Left Column: Portfolio Inputs & Discipline Checks */}
        <div className="arham-glass-sub border-b border-[#CBE0E8] p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 dark:border-[#184356]">
          <div className="flex items-start justify-between gap-3 border-b border-[#D5E6ED] pb-5 dark:border-[#153A4C]">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#3F8A1E] uppercase dark:text-[#63B631]">
                Instant Portfolio Rating
              </p>
              <h2 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-2xl dark:text-white">
                Score Your Current Mix
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#C4DBE4] bg-white/70 px-3 py-1.5 font-mono text-[11px] text-[#456676] transition-colors hover:border-[#529E26] hover:text-[#052436] dark:border-[#1E4D60] dark:bg-[#071F2E]/70 dark:text-[#9BB8C4] dark:hover:border-[#63B631] dark:hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          {/* Allocation Sliders */}
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="text-[#557585] dark:text-[#8EAAB7]">Approximate Asset Mix</span>
              <span
                className={
                  totalAlloc === 100
                    ? 'font-semibold text-[#2E7412] dark:text-[#63B631]'
                    : 'font-semibold text-amber-700 dark:text-amber-300'
                }
              >
                Total: {totalAlloc}% {totalAlloc !== 100 ? '(auto-normalized)' : ''}
              </span>
            </div>

            {[
              { id: 'pr-lc', label: 'Large-Cap Equities', value: largeCap, set: setLargeCap },
              { id: 'pr-ms', label: 'Mid & Small-Cap Equities', value: midSmall, set: setMidSmall },
              { id: 'pr-etf', label: 'Index & Sector ETFs', value: etfs, set: setEtfs },
              { id: 'pr-gd', label: 'Gold / Sovereign Debt', value: goldDebt, set: setGoldDebt },
              { id: 'pr-ch', label: 'Cash / Liquid Funds', value: cash, set: setCash },
            ].map((s) => (
              <div key={s.id}>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={s.id} className="font-medium text-[#2A4B5C] dark:text-[#C8DDE5]">
                    {s.label}
                  </label>
                  <span className="font-mono font-semibold text-[#2E7412] tabular-nums dark:text-[#63B631]">
                    {s.value}%
                  </span>
                </div>
                <input
                  id={s.id}
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={s.value}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="arham-slider mt-2"
                />
              </div>
            ))}
          </div>

          {/* Holdings Count & Horizon */}
          <div className="mt-6 grid gap-4 border-t border-[#D5E6ED] pt-5 sm:grid-cols-2 dark:border-[#153A4C]">
            <div>
              <p className="font-mono text-[10px] text-[#557585] uppercase dark:text-[#8EAAB7]">
                Total Holdings
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'under8', label: '< 8' },
                    { id: '8to18', label: '8–18' },
                    { id: '19to35', label: '19–35' },
                    { id: 'over35', label: '35+' },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setHoldings(b.id)}
                    className={`min-h-[38px] border py-1.5 font-mono text-xs font-medium transition-colors ${
                      holdings === b.id
                        ? 'border-[#529E26] bg-[#529E26] text-white dark:border-[#63B631] dark:bg-[#0F3647] dark:text-white'
                        : 'border-[#C4DBE4] bg-white/60 text-[#456676] hover:text-[#052436] dark:border-[#173E50] dark:bg-[#071D2B]/65 dark:text-[#8EAAB7] dark:hover:text-white'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] text-[#557585] uppercase dark:text-[#8EAAB7]">
                Time Horizon
              </p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: '1to3', label: '1–3Y' },
                    { id: '3to5', label: '3–5Y' },
                    { id: '5plus', label: '5Y+' },
                  ] as const
                ).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setHorizon(h.id)}
                    className={`min-h-[38px] border py-1.5 font-mono text-xs font-medium transition-colors ${
                      horizon === h.id
                        ? 'border-[#529E26] bg-[#529E26] text-white dark:border-[#63B631] dark:bg-[#0F3647] dark:text-white'
                        : 'border-[#C4DBE4] bg-white/60 text-[#456676] hover:text-[#052436] dark:border-[#173E50] dark:bg-[#071D2B]/65 dark:text-[#8EAAB7] dark:hover:text-white'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Process Discipline Checkboxes */}
          <div className="mt-6 border-t border-[#D5E6ED] pt-5 dark:border-[#153A4C]">
            <p className="font-mono text-[10px] text-[#557585] uppercase dark:text-[#8EAAB7]">
              Your Current Research Process
            </p>
            <div className="mt-3 space-y-2">
              {DISCIPLINE_CHECKS.map((item) => {
                const active = Boolean(checks[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`flex w-full items-start gap-3 border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? 'border-[#529E26]/70 bg-[#EEF8EA]/80 text-[#052436] dark:border-[#63B631]/70 dark:bg-[#0B2E3E]/70 dark:text-white'
                        : 'border-[#CBE0E8] bg-white/55 text-[#456676] hover:border-[#9CC0CE] dark:border-[#163B4D] dark:bg-[#061A26]/55 dark:text-[#9BB8C4] dark:hover:border-[#26586D]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border font-mono text-[9.5px] font-bold ${
                        active
                          ? 'border-[#529E26] bg-[#529E26] text-white dark:border-[#63B631] dark:bg-[#63B631] dark:text-[#031018]'
                          : 'border-[#A7C4D0] text-[#5B7B8B] dark:border-[#275468] dark:text-[#6E8F9E]'
                      }`}
                    >
                      {active ? <Check className="h-3 w-3" /> : item.step}
                    </span>
                    <span className="leading-relaxed">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Animated Diagnostic Output */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
          <div className="space-y-7">
            {/* Score Gauge + 4 Sub-Scores */}
            <div className="grid items-center gap-6 border-b border-[#D5E6ED] pb-7 sm:grid-cols-12 dark:border-[#184356]">
              <div className="flex flex-col items-center justify-center sm:col-span-5">
                <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 132 132">
                    <circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke={isDark ? '#123445' : '#D5E5EC'}
                      strokeWidth="9"
                    />
                    <motion.circle
                      cx="66"
                      cy="66"
                      r={radius}
                      fill="none"
                      stroke={
                        diagnostic.overall >= 78
                          ? '#63B631'
                          : diagnostic.overall >= 56
                            ? '#0EA5A4'
                            : '#E5A400'
                      }
                      strokeWidth="9"
                      strokeLinecap="butt"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{ duration: 0.55, ease: STUDIO_EASE }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-2xl font-bold text-[#052436] tabular-nums sm:text-3xl dark:text-white">
                      {diagnostic.overall}
                    </span>
                    <span className="font-mono text-[10px] text-[#557585] dark:text-[#8EAAB7]">
                      / 100
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-center font-heading text-xs font-bold tracking-[0.02em] text-[#2E7412] dark:text-[#63B631]">
                  {diagnostic.grade}
                </p>
              </div>

              <div className="space-y-3.5 sm:col-span-7">
                {diagnostic.subScores.map((sub) => (
                  <div key={sub.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#2A4B5C] dark:text-[#D8E7EC]">
                        {sub.label}
                      </span>
                      <span className="font-mono font-semibold text-[#2E7412] tabular-nums dark:text-[#63B631]">
                        {sub.value}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#D7E6EC] dark:bg-[#102E3D]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${sub.value}%` }}
                        transition={{ duration: 0.45, ease: STUDIO_EASE }}
                        className="h-full bg-gradient-to-r from-[#0EA5A4] to-[#63B631]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Allocation Comparison Chart */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-sm font-bold text-[#052436] dark:text-[#F4F9FA]">
                  Your Mix vs. Balanced Multi-Asset Reference (%)
                </h3>
                <span className="font-mono text-[10.5px] text-[#5B7B8B] dark:text-[#7E9FAD]">
                  Illustrative Diagnostic
                </span>
              </div>
              <div className="mt-4 h-[195px] w-full sm:h-[205px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={diagnostic.chartData}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    barGap={4}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(5,36,54,0.09)'}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="bucket"
                      tick={{ fontSize: 10.5, fill: isDark ? 'rgba(255,255,255,0.68)' : '#4B6C7D' }}
                      axisLine={{ stroke: isDark ? 'rgba(255,255,255,0.14)' : '#CBE0E8' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 10.5,
                        fill: isDark ? 'rgba(255,255,255,0.6)' : '#4B6C7D',
                        fontFamily: MONO_FONT,
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(5,36,54,0.04)' }}
                      contentStyle={{
                        backgroundColor: isDark ? '#031018' : '#FFFFFF',
                        border: isDark
                          ? '1px solid rgba(99,182,49,0.55)'
                          : '1px solid #C6DCE5',
                        borderRadius: '2px',
                        color: isDark ? '#FFFFFF' : '#052436',
                        fontSize: '12px',
                        fontFamily: MONO_FONT,
                      }}
                      formatter={(val: unknown, name: unknown) => [`${val}%`, String(name)]}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
                    <Bar
                      dataKey="Yours"
                      name="Your Mix"
                      fill="#63B631"
                      radius={[2, 2, 0, 0]}
                      maxBarSize={26}
                    />
                    <Bar
                      dataKey="Reference"
                      name="Balanced Reference"
                      fill="#0EA5A4"
                      radius={[2, 2, 0, 0]}
                      maxBarSize={26}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Key Findings */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {diagnostic.findings.map((f) => (
                <div
                  key={f.text}
                  className="arham-glass-sub flex items-start gap-2.5 border border-[#CBE0E8] p-3.5 text-xs leading-relaxed text-[#2C4C5B] dark:border-[#163E50] dark:text-[#C2D8E0]"
                >
                  {f.type === 'strength' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  )}
                  <span>{f.text}</span>
                </div>
              ))}
            </div>

            {/* Mandate Alignment & Handover */}
            <div className="bg-arham-petrol border border-[#B9D2DC] p-5 sm:p-6 dark:border-[#23596D]">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold text-[#2E7412] uppercase dark:text-[#63B631]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    Suggested Strategy Alignment · {diagnostic.recommendedMandate}
                  </p>
                  <p className="mt-1.5 font-prose text-xs leading-[1.72] text-[#2C4C5B] dark:text-[#D8E7EC]">
                    {diagnostic.mandateReason}
                  </p>
                </div>
                <div className="flex w-full shrink-0 flex-wrap items-center gap-2.5 sm:w-auto">
                  <NovaButton
                    label="Make an Enquiry"
                    variant="gold"
                    size="sm"
                    icon={<ArrowRight className="h-3.5 w-3.5" />}
                    onClick={() =>
                      onNavigate('desk', {
                        deskTab: 'enquire',
                        preselectMandate: diagnostic.recommendedMandate,
                        prefillNotes: diagnostic.summaryText,
                      })
                    }
                    className="flex-1 sm:flex-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(diagnostic.summaryText).catch(() => {});
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1800);
                    }}
                    className="inline-flex h-10 items-center gap-1.5 border border-[#B6CFD9] bg-white/75 px-3.5 font-mono text-[11px] font-medium text-[#052436] transition-colors hover:border-[#D49800] dark:border-white/25 dark:bg-[#04141F]/65 dark:text-[#D8E7EC] dark:hover:border-[#F5B800] dark:hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#3F8A1E] dark:text-[#63B631]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-[#D5E6ED] pt-3 font-prose text-[11.5px] text-[#557585] dark:border-[#153A4C] dark:text-[#7E9FAD]">
            Self-assessment educational tool illustrating ARHAM QUANT&apos;s portfolio hygiene
            principles—not personalized investment advice or portfolio management.
          </p>
        </div>
      </div>
    </div>
  );
}
