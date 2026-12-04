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
import { NavigateFn } from '../types/navigation';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

interface PortfolioReviewToolProps {
  onNavigate: NavigateFn;
}

const HEADING_FONT = '"Montserrat", system-ui, sans-serif';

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

function scoreColorHex(score: number): string {
  if (score >= 80) return '#2B8A3E';
  if (score >= 65) return '#79B51F';
  if (score >= 50) return '#D39B12';
  if (score >= 35) return '#E07A2C';
  return '#CF4339';
}

export default function PortfolioReviewTool({ onNavigate }: PortfolioReviewToolProps) {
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

    const summaryText = `Portfolio Health Rating: ${overall}/100 (${grade})\nAllocation: Large-Cap ${normLarge}%, Mid/Small ${normMidSmall}%, ETFs ${normEtfs}%, Gold/Debt ${normGoldDebt}%, Cash ${normCash}%\nSub-Scores: Fundamental ${fundamentalScore}/100, Balance ${balanceScore}/100, Risk ${riskScore}/100, Exit ${exitScore}/100\nAligned Product: ${recommendedMandate}`;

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
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Column: Portfolio Inputs & Discipline Checks */}
      <div className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 sm:p-8 lg:col-span-5 dark:border-[#1B495C]">
        <div className="flex items-start justify-between gap-3 border-b border-[#E2ECF4] pb-5 dark:border-[#173D4F]">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
              Instant Portfolio Rating
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0A3A6B] dark:text-white">
              Score your current mix
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#C6D8E6] bg-[#F7FAFD] px-3.5 font-sans text-xs font-semibold text-[#557585] transition-colors hover:border-[#2B7A34] hover:text-[#2B7A34] dark:border-[#1E4F63] dark:bg-[#04141F] dark:text-[#9BB8C4] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]"
          >
            <RotateCcw strokeWidth={1.8} className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        {/* Allocation Sliders */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#557585] dark:text-[#9BB8C4]">
              Approximate Asset Mix
            </span>
            <span
              className="font-mono font-bold tabular-nums"
              style={{
                color: totalAlloc === 100 ? '#2B8A3E' : '#D39B12',
              }}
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
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor={s.id} className="font-medium text-[#2A3D4F] dark:text-[#D5E6EC]">
                  {s.label}
                </label>
                <span className="font-mono font-bold text-[#2B7A34] tabular-nums dark:text-[#7CD649]">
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
        <div className="mt-6 grid gap-5 border-t border-[#E2ECF4] pt-5 sm:grid-cols-2 dark:border-[#173D4F]">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#557585] uppercase dark:text-[#8EAAB7]">
              Total Holdings
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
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
                  className={`h-9 cursor-pointer rounded-full border font-sans text-xs font-bold transition-colors ${
                    holdings === b.id
                      ? 'border-[#2B7A34] bg-[#2B7A34] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'border-[#C6D8E6] bg-[#F7FAFD] text-[#355666] hover:border-[#0A3A6B] dark:border-[#1E4F63] dark:bg-[#04141F] dark:text-[#C3D8E0] dark:hover:border-[#F5B800]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#557585] uppercase dark:text-[#8EAAB7]">
              Time Horizon
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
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
                  className={`h-9 cursor-pointer rounded-full border font-sans text-xs font-bold transition-colors ${
                    horizon === h.id
                      ? 'border-[#2B7A34] bg-[#2B7A34] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'border-[#C6D8E6] bg-[#F7FAFD] text-[#355666] hover:border-[#0A3A6B] dark:border-[#1E4F63] dark:bg-[#04141F] dark:text-[#C3D8E0] dark:hover:border-[#F5B800]'
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Process Discipline Checks */}
        <div className="mt-6 border-t border-[#E2ECF4] pt-5 dark:border-[#173D4F]">
          <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#557585] uppercase dark:text-[#8EAAB7]">
            Your Current Research Process
          </p>
          <div className="mt-3 space-y-2.5">
            {DISCIPLINE_CHECKS.map((item) => {
              const active = Boolean(checks[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-left text-xs transition-colors sm:text-[13px] ${
                    active
                      ? 'border-[#3E9B45] bg-[#EAF6E8] text-[#0D2236] dark:border-[#7CD649]/60 dark:bg-[#102B1D] dark:text-white'
                      : 'border-[#D4E2EE] bg-[#F7FAFD] text-[#355666] hover:border-[#0A3A6B]/40 dark:border-[#1B495C] dark:bg-[#04141F] dark:text-[#C3D8E0]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                      active
                        ? 'bg-[#2B7A34] text-white dark:bg-[#7CD649] dark:text-[#031018]'
                        : 'border border-[#C6D8E6] bg-white text-[#62748A] dark:border-[#1E4F63] dark:bg-[#071D2B] dark:text-[#8EAAB7]'
                    }`}
                  >
                    {active ? <Check strokeWidth={2.2} className="h-3 w-3" /> : item.step}
                  </span>
                  <span className="leading-snug">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Diagnostic Report Card */}
      <div className="flex flex-col justify-between rounded-3xl border border-[#D4E2EE] bg-white p-6 text-[#0D2236] shadow-[0_22px_52px_-24px_rgba(10,58,107,0.22)] sm:p-8 lg:col-span-7 dark:border-[#1E4F66] dark:shadow-[0_24px_60px_-20px_rgba(10,58,107,0.45)]">
        <div className="space-y-7">
          {/* Score Gauge + 4 Sub-Scores */}
          <div className="grid items-center gap-6 border-b border-[#E2ECF4] pb-7 sm:grid-cols-12">
            <div className="flex flex-col items-center justify-center sm:col-span-5">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 132 132">
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#E6ECF3"
                    strokeWidth="9"
                  />
                  <motion.circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke={scoreColorHex(diagnostic.overall)}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ duration: 0.55, ease: STUDIO_EASE }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-heading text-4xl font-extrabold leading-none text-[#0D2236] tabular-nums">
                    {diagnostic.overall}
                  </span>
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#62748A]">
                    / 100
                  </span>
                </div>
              </div>
              <p
                className="mt-2.5 text-center font-heading text-sm font-bold"
                style={{ color: scoreColorHex(diagnostic.overall) }}
              >
                {diagnostic.grade}
              </p>
            </div>

            <div className="space-y-4 sm:col-span-7">
              {diagnostic.subScores.map((sub) => (
                <div key={sub.label}>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-[#0D2236]">{sub.label}</span>
                    <span
                      className="font-mono font-bold tabular-nums"
                      style={{ color: scoreColorHex(sub.value) }}
                    >
                      {sub.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6ECF3]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${sub.value}%` }}
                      transition={{ duration: 0.45, ease: STUDIO_EASE }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: scoreColorHex(sub.value) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Allocation Comparison Chart */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-heading text-base font-bold text-[#0A3A6B]">
                Your Mix vs. Balanced Multi-Asset Reference (%)
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#62748A]">
                Illustrative Diagnostic
              </span>
            </div>
            <div className="mt-4 h-[205px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={diagnostic.chartData}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  barGap={6}
                >
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2ECF4" vertical={false} />
                  <XAxis
                    dataKey="bucket"
                    tick={{ fontSize: 11.5, fill: '#62748A', fontFamily: HEADING_FONT }}
                    axisLine={{ stroke: '#E6ECF3' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11.5, fill: '#62748A', fontFamily: HEADING_FONT }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(10, 58, 107, 0.04)' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E6ECF3',
                      borderRadius: '14px',
                      color: '#0D2236',
                      fontSize: '12.5px',
                      fontFamily: HEADING_FONT,
                      boxShadow: '0 10px 28px -8px rgba(13, 34, 54, 0.16)',
                    }}
                    formatter={(val: unknown, name: unknown) => [`${val}%`, String(name)]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                  <Bar
                    dataKey="Yours"
                    name="Your Mix"
                    fill="#3E9B45"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={28}
                  />
                  <Bar
                    dataKey="Reference"
                    name="Balanced Reference"
                    fill="#0A3A6B"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={28}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Findings */}
          <div className="grid gap-3 sm:grid-cols-2">
            {diagnostic.findings.map((f) => (
              <div
                key={f.text}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E2ECF4] bg-[#F7FAFD] p-4 text-xs leading-relaxed text-[#2A3D4F]"
              >
                {f.type === 'strength' ? (
                  <CheckCircle2
                    strokeWidth={1.8}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2B8A3E]"
                  />
                ) : (
                  <AlertTriangle
                    strokeWidth={1.8}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D39B12]"
                  />
                )}
                <span>{f.text}</span>
              </div>
            ))}
          </div>

          {/* Product Alignment Handover */}
          <div className="rounded-2xl border border-[#C8DCF2] bg-[#EAF1FB] p-5 sm:p-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.06em] text-[#0A3A6B] uppercase">
                  <ShieldCheck strokeWidth={1.8} className="h-4 w-4 shrink-0 text-[#2B7A34]" />
                  Suggested Product Alignment · {diagnostic.recommendedMandate}
                </p>
                <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#2A3D4F] sm:text-[13.5px]">
                  {diagnostic.mandateReason}
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-wrap items-center gap-2.5 sm:w-auto">
                <NovaButton
                  label="Get in touch"
                  variant="primary"
                  size="sm"
                  icon={<ArrowRight strokeWidth={1.8} className="h-3.5 w-3.5" />}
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
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#C6D8E6] bg-white px-4 font-sans text-xs font-semibold text-[#0D2236] transition-colors hover:border-[#0A3A6B]"
                >
                  {copied ? (
                    <Check strokeWidth={1.8} className="h-3.5 w-3.5 text-[#2B7A34]" />
                  ) : (
                    <Copy strokeWidth={1.8} className="h-3.5 w-3.5" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 border-t border-[#E2ECF4] pt-4 text-xs leading-relaxed text-[#62748A]">
          <AlertTriangle strokeWidth={1.8} className="mt-0.5 h-4 w-4 shrink-0 text-[#D39B12]" />
          <span>
            Self-assessment educational tool illustrating ARHAM QUANT&apos;s portfolio hygiene
            principles—not personalized investment advice or portfolio management.
          </span>
        </p>
      </div>
    </div>
  );
}
