// ─────────────────────────────────────────────────────────────────────────────
// ARHAM Quant — 5-Factor Quantitative NSE Stock Scoring Engine & FORT Report Mapper
// Aligned with Arham Quant's Investo_research rules-based research screen.
// [EDIT] Figures below are an INDICATIVE snapshot for demonstration.
// Before production launch, connect verified financial feed & update DATA_AS_OF.
// ─────────────────────────────────────────────────────────────────────────────

export const DATA_AS_OF = 'Indicative snapshot'; // [EDIT] e.g. 'Data as of 31 Oct 2026'

export interface StockRecord {
  symbol: string;
  name: string;
  sector: string;
  fin?: boolean;
  roe: number;
  roce?: number;
  roa?: number;
  gnpa?: number;
  sales3y: number | null;
  profit3y: number | null;
  pe: number;
  sectorPe: number;
  de?: number;
  promoter: number;
  pledge: number;
  ret1y: number;
  offHigh: number;
}

export type FactorKey = 'quality' | 'growth' | 'valuation' | 'strength' | 'momentum';

export interface FactorMeta {
  key: FactorKey;
  name: string;
  weight: number;
  hint: string;
}

export interface FactorResult {
  score: number;
  metrics: [string, string][];
}

export interface ScoreBand {
  label: string;
  tone: 'high' | 'good' | 'mid' | 'low' | 'poor';
}

export interface StockScoreResult {
  factors: Record<FactorKey, FactorResult>;
  total: number;
  band: ScoreBand;
}

export interface StockFortProfile {
  fortScores: {
    fundamental: number;
    overview: number;
    risk: number;
    trigger: number;
  };
  fortComposite: number;
  riskRating: 'Low' | 'Moderate' | 'High';
  horizon: string;
  allocation: string;
  entryZone: { min: number; max: number; label: string };
  targetRange: { min: number; max: number; label: string };
  priceSeries: { label: string; price: number }[];
  reviewConditions: string[];
  exitConditions: string[];
}

const S = (
  symbol: string,
  name: string,
  sector: string,
  d: Omit<StockRecord, 'symbol' | 'name' | 'sector'>,
): StockRecord => ({ symbol, name, sector, ...d });

export const STOCKS: StockRecord[] = [
  S('RELIANCE', 'Reliance Industries', 'Oil, Gas & Retail', { roe: 8.5, roce: 9.7, sales3y: 13, profit3y: 6, pe: 25, sectorPe: 14, de: 0.41, promoter: 50.1, pledge: 0, ret1y: 2, offHigh: 9 }),
  S('TCS', 'Tata Consultancy Services', 'IT Services', { roe: 52, roce: 64, sales3y: 10, profit3y: 9, pe: 23, sectorPe: 25, de: 0.09, promoter: 71.8, pledge: 0, ret1y: -22, offHigh: 28 }),
  S('INFY', 'Infosys', 'IT Services', { roe: 29, roce: 39, sales3y: 10, profit3y: 7, pe: 22, sectorPe: 25, de: 0.09, promoter: 14.6, pledge: 0, ret1y: -14, offHigh: 23 }),
  S('HCLTECH', 'HCL Technologies', 'IT Services', { roe: 25, roce: 32, sales3y: 11, profit3y: 8, pe: 24, sectorPe: 25, de: 0.08, promoter: 60.8, pledge: 0, ret1y: -12, offHigh: 22 }),
  S('WIPRO', 'Wipro', 'IT Services', { roe: 16, roce: 19, sales3y: 5, profit3y: 3, pe: 20, sectorPe: 25, de: 0.22, promoter: 72.7, pledge: 0, ret1y: -8, offHigh: 20 }),
  S('HDFCBANK', 'HDFC Bank', 'Banking', { fin: true, roe: 14, roa: 1.8, sales3y: 24, profit3y: 20, pe: 21, sectorPe: 14, gnpa: 1.3, promoter: 0, pledge: 0, ret1y: 15, offHigh: 4 }),
  S('ICICIBANK', 'ICICI Bank', 'Banking', { fin: true, roe: 18, roa: 2.3, sales3y: 22, profit3y: 28, pe: 19, sectorPe: 14, gnpa: 1.7, promoter: 0, pledge: 0, ret1y: 18, offHigh: 6 }),
  S('SBIN', 'State Bank of India', 'Banking', { fin: true, roe: 17, roa: 1.1, sales3y: 18, profit3y: 40, pe: 9, sectorPe: 14, gnpa: 1.8, promoter: 57.4, pledge: 0, ret1y: 5, offHigh: 10 }),
  S('KOTAKBANK', 'Kotak Mahindra Bank', 'Banking', { fin: true, roe: 14, roa: 2.4, sales3y: 20, profit3y: 20, pe: 21, sectorPe: 14, gnpa: 1.4, promoter: 25.9, pledge: 0, ret1y: 20, offHigh: 6 }),
  S('AXISBANK', 'Axis Bank', 'Banking', { fin: true, roe: 16, roa: 1.7, sales3y: 20, profit3y: 30, pe: 13, sectorPe: 14, gnpa: 1.3, promoter: 8.2, pledge: 0, ret1y: 0, offHigh: 12 }),
  S('BAJFINANCE', 'Bajaj Finance', 'NBFC', { fin: true, roe: 19, roa: 4.2, sales3y: 28, profit3y: 30, pe: 32, sectorPe: 20, gnpa: 1.1, promoter: 54.7, pledge: 0, ret1y: 35, offHigh: 5 }),
  S('ITC', 'ITC', 'FMCG', { roe: 28, roce: 37, sales3y: 9, profit3y: 13, pe: 26, sectorPe: 45, de: 0, promoter: 0, pledge: 0, ret1y: -12, offHigh: 22 }),
  S('HINDUNILVR', 'Hindustan Unilever', 'FMCG', { roe: 21, roce: 28, sales3y: 6, profit3y: 7, pe: 55, sectorPe: 45, de: 0.03, promoter: 61.9, pledge: 0, ret1y: -2, offHigh: 15 }),
  S('NESTLEIND', 'Nestle India', 'FMCG', { roe: 85, roce: 110, sales3y: 10, profit3y: 12, pe: 70, sectorPe: 45, de: 0.2, promoter: 62.8, pledge: 0, ret1y: -5, offHigh: 15 }),
  S('ASIANPAINT', 'Asian Paints', 'Paints', { roe: 23, roce: 30, sales3y: 6, profit3y: 4, pe: 60, sectorPe: 50, de: 0.1, promoter: 52.6, pledge: 3.7, ret1y: -10, offHigh: 20 }),
  S('TITAN', 'Titan Company', 'Consumer Durables', { roe: 31, roce: 21, sales3y: 22, profit3y: 10, pe: 85, sectorPe: 60, de: 1.3, promoter: 52.9, pledge: 0, ret1y: 5, offHigh: 8 }),
  S('MARUTI', 'Maruti Suzuki India', 'Automobiles', { roe: 16, roce: 21, sales3y: 18, profit3y: 40, pe: 27, sectorPe: 28, de: 0, promoter: 58.3, pledge: 0, ret1y: 15, offHigh: 5 }),
  S('M&M', 'Mahindra & Mahindra', 'Automobiles', { roe: 18, roce: 17, sales3y: 25, profit3y: 35, pe: 30, sectorPe: 28, de: 1.6, promoter: 18.5, pledge: 0, ret1y: 30, offHigh: 3 }),
  S('BAJAJ-AUTO', 'Bajaj Auto', 'Automobiles', { roe: 28, roce: 35, sales3y: 14, profit3y: 16, pe: 32, sectorPe: 28, de: 0.1, promoter: 55, pledge: 0, ret1y: -5, offHigh: 15 }),
  S('SUNPHARMA', 'Sun Pharmaceutical', 'Pharmaceuticals', { roe: 16, roce: 20, sales3y: 11, profit3y: 25, pe: 35, sectorPe: 33, de: 0.03, promoter: 54.5, pledge: 0, ret1y: -5, offHigh: 15 }),
  S('DRREDDY', "Dr. Reddy's Laboratories", 'Pharmaceuticals', { roe: 19, roce: 25, sales3y: 15, profit3y: 25, pe: 19, sectorPe: 33, de: 0.1, promoter: 26.6, pledge: 0, ret1y: -5, offHigh: 12 }),
  S('CIPLA', 'Cipla', 'Pharmaceuticals', { roe: 17, roce: 23, sales3y: 9, profit3y: 25, pe: 23, sectorPe: 33, de: 0.02, promoter: 30.9, pledge: 0, ret1y: 0, offHigh: 10 }),
  S('LT', 'Larsen & Toubro', 'Construction & Engineering', { roe: 16, roce: 15, sales3y: 15, profit3y: 15, pe: 33, sectorPe: 40, de: 1.1, promoter: 0, pledge: 0, ret1y: 10, offHigh: 4 }),
  S('BHARTIARTL', 'Bharti Airtel', 'Telecom', { roe: 28, roce: 16, sales3y: 15, profit3y: 60, pe: 38, sectorPe: 30, de: 1.6, promoter: 51, pledge: 0, ret1y: 25, offHigh: 3 }),
  S('ULTRACEMCO', 'UltraTech Cement', 'Cement', { roe: 10, roce: 13, sales3y: 12, profit3y: 5, pe: 50, sectorPe: 40, de: 0.3, promoter: 59.2, pledge: 0, ret1y: 10, offHigh: 5 }),
  S('TATASTEEL', 'Tata Steel', 'Metals', { roe: 4, roce: 9, sales3y: 5, profit3y: -40, pe: 50, sectorPe: 18, de: 1.0, promoter: 33.2, pledge: 0, ret1y: 8, offHigh: 6 }),
  S('JSWSTEEL', 'JSW Steel', 'Metals', { roe: 5, roce: 10, sales3y: 10, profit3y: -35, pe: 50, sectorPe: 18, de: 1.0, promoter: 45, pledge: 5, ret1y: 12, offHigh: 4 }),
  S('ADANIENT', 'Adani Enterprises', 'Diversified', { roe: 10, roce: 10, sales3y: 5, profit3y: 30, pe: 45, sectorPe: 25, de: 1.4, promoter: 72.6, pledge: 1, ret1y: -15, offHigh: 25 }),
  S('NTPC', 'NTPC', 'Power', { roe: 13, roce: 10, sales3y: 12, profit3y: 12, pe: 14, sectorPe: 20, de: 1.4, promoter: 51.1, pledge: 0, ret1y: -10, offHigh: 18 }),
  S('POWERGRID', 'Power Grid Corporation', 'Power', { roe: 18, roce: 13, sales3y: 4, profit3y: 4, pe: 17, sectorPe: 20, de: 1.3, promoter: 51.3, pledge: 0, ret1y: -10, offHigh: 20 }),
  S('COALINDIA', 'Coal India', 'Mining', { roe: 35, roce: 45, sales3y: 6, profit3y: 25, pe: 7, sectorPe: 12, de: 0.1, promoter: 63.1, pledge: 0, ret1y: -10, offHigh: 25 }),
  S('ONGC', 'Oil & Natural Gas Corporation', 'Oil & Gas', { roe: 13, roce: 15, sales3y: 12, profit3y: 10, pe: 8, sectorPe: 14, de: 0.5, promoter: 58.9, pledge: 0, ret1y: -10, offHigh: 20 }),
  S('DMART', 'Avenue Supermarts', 'Retail', { roe: 13, roce: 18, sales3y: 25, profit3y: 14, pe: 95, sectorPe: 70, de: 0.04, promoter: 74.6, pledge: 0, ret1y: 5, offHigh: 12 }),
  S('TRENT', 'Trent', 'Retail', { roe: 30, roce: 28, sales3y: 55, profit3y: 90, pe: 100, sectorPe: 70, de: 0.6, promoter: 37, pledge: 0, ret1y: -25, offHigh: 35 }),
  S('PIDILITIND', 'Pidilite Industries', 'Chemicals', { roe: 23, roce: 30, sales3y: 10, profit3y: 18, pe: 70, sectorPe: 40, de: 0.04, promoter: 69.6, pledge: 0, ret1y: 0, offHigh: 10 }),
  S('DIXON', 'Dixon Technologies', 'Electronics Manufacturing', { roe: 35, roce: 40, sales3y: 65, profit3y: 60, pe: 90, sectorPe: 60, de: 0.2, promoter: 32.3, pledge: 0, ret1y: 20, offHigh: 15 }),
  S('HAL', 'Hindustan Aeronautics', 'Defence', { roe: 26, roce: 35, sales3y: 9, profit3y: 25, pe: 38, sectorPe: 45, de: 0, promoter: 71.6, pledge: 0, ret1y: 0, offHigh: 12 }),
  S('BEL', 'Bharat Electronics', 'Defence', { roe: 27, roce: 37, sales3y: 14, profit3y: 30, pe: 50, sectorPe: 45, de: 0, promoter: 51.1, pledge: 0, ret1y: 35, offHigh: 5 }),
  S('ETERNAL', 'Eternal (Zomato)', 'Internet & Delivery', { roe: 2, roce: 2, sales3y: 60, profit3y: null, pe: 300, sectorPe: 70, de: 0.1, promoter: 0, pledge: 0, ret1y: 10, offHigh: 15 }),
  S('IRCTC', 'Indian Railway Catering & Tourism', 'Travel Services', { roe: 38, roce: 50, sales3y: 25, profit3y: 25, pe: 45, sectorPe: 45, de: 0, promoter: 62.4, pledge: 0, ret1y: -15, offHigh: 20 }),
  S('ASTRAL', 'Astral', 'Pipes', { roe: 15, roce: 20, sales3y: 13, profit3y: 5, pe: 75, sectorPe: 45, de: 0.05, promoter: 54, pledge: 0, ret1y: -15, offHigh: 25 }),
  S('POLYCAB', 'Polycab India', 'Cables & Wires', { roe: 22, roce: 29, sales3y: 25, profit3y: 30, pe: 45, sectorPe: 45, de: 0.03, promoter: 63, pledge: 0, ret1y: 15, offHigh: 5 }),
];

/** Indicative reference price scale (₹) per symbol for realistic entry & target zone visualization */
const INDICATIVE_PRICE_MAP: Record<string, number> = {
  RELIANCE: 1340,
  TCS: 3580,
  INFY: 1620,
  HCLTECH: 1590,
  WIPRO: 275,
  HDFCBANK: 1840,
  ICICIBANK: 1360,
  SBIN: 825,
  KOTAKBANK: 2090,
  AXISBANK: 1185,
  BAJFINANCE: 8740,
  ITC: 432,
  HINDUNILVR: 2380,
  NESTLEIND: 2290,
  ASIANPAINT: 2410,
  TITAN: 3420,
  MARUTI: 12450,
  'M&M': 3080,
  'BAJAJ-AUTO': 8620,
  SUNPHARMA: 1790,
  DRREDDY: 1210,
  CIPLA: 1515,
  LT: 3640,
  BHARTIARTL: 1810,
  ULTRACEMCO: 11680,
  TATASTEEL: 156,
  JSWSTEEL: 995,
  ADANIENT: 2420,
  NTPC: 358,
  POWERGRID: 304,
  COALINDIA: 408,
  ONGC: 256,
  DMART: 4120,
  TRENT: 5480,
  PIDILITIND: 2990,
  DIXON: 15650,
  HAL: 4380,
  BEL: 332,
  ETERNAL: 238,
  IRCTC: 775,
  ASTRAL: 1460,
  POLYCAB: 6180,
};

const scale = (v: number | null | undefined, weak: number, strong: number): number => {
  if (v == null || Number.isNaN(v)) return 50;
  const t = (v - weak) / (strong - weak);
  return Math.round(Math.min(1, Math.max(0, t)) * 100);
};

const avg = (...xs: number[]): number =>
  Math.round(xs.reduce((a, b) => a + b, 0) / xs.length);

const pct = (v: number | null | undefined): string => (v == null ? 'n/a' : `${v}%`);
const mult = (v: number | null | undefined): string => (v == null ? 'n/a' : `${v}x`);

export const FACTORS: FactorMeta[] = [
  { key: 'quality', name: 'Quality', weight: 25, hint: 'How efficiently the business earns on its capital' },
  { key: 'growth', name: 'Growth', weight: 20, hint: 'How fast sales and profits have grown over 3 years' },
  { key: 'valuation', name: 'Valuation', weight: 20, hint: 'How current price compares with earnings and sector peers' },
  { key: 'strength', name: 'Financial Strength', weight: 20, hint: 'Balance sheet debt, asset quality and promoter pledge' },
  { key: 'momentum', name: 'Momentum', weight: 15, hint: '1-year price trend and distance from 52-week high' },
];

export function scoreBand(n: number): ScoreBand {
  if (n >= 75) return { label: 'High Score', tone: 'high' };
  if (n >= 60) return { label: 'Above Average', tone: 'good' };
  if (n >= 45) return { label: 'Average', tone: 'mid' };
  if (n >= 30) return { label: 'Below Average', tone: 'low' };
  return { label: 'Low Score', tone: 'poor' };
}

export function scoreStock(s: StockRecord): StockScoreResult {
  const relPe = s.pe && s.sectorPe ? +(s.pe / s.sectorPe).toFixed(2) : null;
  const factors: Record<FactorKey, FactorResult> = {
    quality: s.fin
      ? {
          score: avg(scale(s.roe, 6, 20), scale(s.roa, 0.5, 2.5)),
          metrics: [
            ['ROE', pct(s.roe)],
            ['ROA', pct(s.roa)],
          ],
        }
      : {
          score: avg(scale(s.roe, 6, 30), scale(s.roce, 8, 35)),
          metrics: [
            ['ROE', pct(s.roe)],
            ['ROCE', pct(s.roce)],
          ],
        },
    growth: {
      score: avg(scale(s.sales3y, 0, 25), scale(s.profit3y, 0, 30)),
      metrics: [
        ['Sales CAGR (3Y)', pct(s.sales3y)],
        ['Profit CAGR (3Y)', pct(s.profit3y)],
      ],
    },
    valuation: {
      score: avg(scale(relPe, 1.8, 0.6), scale(s.pe, 80, 10)),
      metrics: [
        ['P/E Ratio', mult(s.pe)],
        ['Sector P/E', mult(s.sectorPe)],
      ],
    },
    strength: s.fin
      ? {
          score: avg(scale(s.gnpa, 5, 0.5), scale(s.pledge, 10, 0)),
          metrics: [
            ['Gross NPA', pct(s.gnpa)],
            ['Promoter Pledge', pct(s.pledge)],
          ],
        }
      : {
          score: avg(scale(s.de, 1.5, 0), scale(s.pledge, 10, 0)),
          metrics: [
            ['Debt / Equity', mult(s.de)],
            ['Promoter Pledge', pct(s.pledge)],
          ],
        },
    momentum: {
      score: avg(scale(s.ret1y, -20, 30), scale(s.offHigh, 30, 0)),
      metrics: [
        ['1-Year Return', pct(s.ret1y)],
        ['Off 52W High', pct(s.offHigh)],
      ],
    },
  };

  const total = Math.round(
    FACTORS.reduce((acc, f) => acc + factors[f.key].score * f.weight, 0) / 100,
  );
  return { factors, total, band: scoreBand(total) };
}

function roundPrice(v: number): number {
  if (v >= 5000) return Math.round(v / 50) * 50;
  if (v >= 1000) return Math.round(v / 10) * 10;
  if (v >= 300) return Math.round(v / 5) * 5;
  return Math.round(v);
}

function formatInr(v: number): string {
  return `₹${Math.round(v).toLocaleString('en-IN')}`;
}

/** Deterministic pseudo-random wave per stock symbol for realistic 44-point equity chart */
function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function buildStockFortProfile(s: StockRecord, scored: StockScoreResult): StockFortProfile {
  const { quality, growth, valuation, strength, momentum } = scored.factors;

  // Map 5-factor model cleanly onto FORT pillars (Fundamental · Overview · Risk · Trigger)
  const fundamental = Math.round(quality.score * 0.65 + growth.score * 0.35);
  const overview = Math.round(growth.score * 0.55 + quality.score * 0.25 + valuation.score * 0.2);
  const risk = strength.score;
  const trigger = Math.round(valuation.score * 0.45 + momentum.score * 0.55);
  const fortComposite = scored.total;

  // Risk rating derived from balance-sheet strength, valuation multiple & promoter pledge
  const isHighRisk = strength.score < 55 || s.pe > 75 || s.pledge > 2 || (s.de ?? 0) > 1.25;
  const isLowRisk = strength.score >= 82 && s.pe <= 38 && s.pledge === 0 && scored.total >= 68;
  const riskRating: 'Low' | 'Moderate' | 'High' = isHighRisk
    ? 'High'
    : isLowRisk
      ? 'Low'
      : 'Moderate';

  const horizon =
    riskRating === 'Low'
      ? '24 – 48 months'
      : riskRating === 'Moderate'
        ? '18 – 36 months'
        : '24 – 60 months';

  const allocation =
    riskRating === 'Low'
      ? 'Up to 5% of equity portfolio'
      : riskRating === 'Moderate'
        ? 'Up to 4% of equity portfolio'
        : 'Up to 2.5% of equity portfolio';

  const spot = INDICATIVE_PRICE_MAP[s.symbol] ?? 950;
  const entryMin = roundPrice(spot * 0.94);
  const entryMax = roundPrice(spot * 1.0);
  const upsideFactor = scored.total >= 75 ? 1.28 : scored.total >= 60 ? 1.22 : 1.18;
  const targetMin = roundPrice(spot * upsideFactor);
  const targetMax = roundPrice(spot * (upsideFactor + 0.1));

  // Generate 44-point realistic ascending price trajectory landing right near/inside entry zone
  const seed = hashSeed(s.symbol);
  const startPrice = roundPrice(spot * (s.ret1y >= 0 ? 0.78 : 0.84));
  const endPrice = roundPrice(entryMax * 1.012);
  const totalPts = 44;
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

  const priceSeries: { label: string; price: number }[] = [];
  for (let i = 0; i < totalPts; i++) {
    const t = i / (totalPts - 1);
    // Gentle accelerating trend with realistic market pullbacks
    const trend = startPrice + (endPrice - startPrice) * (0.28 * t + 0.72 * Math.pow(t, 1.22));
    const wave1 = Math.sin(t * Math.PI * 5.2 + (seed % 11)) * (spot * 0.022);
    const wave2 = Math.cos(t * Math.PI * 13.7 + (seed % 7)) * (spot * 0.011);
    const micro = (((seed + i * 37) % 19) - 9) * (spot * 0.0014);
    const damp = i === 0 || i === totalPts - 1 ? 0 : Math.sin(t * Math.PI);
    const raw = i === totalPts - 1 ? endPrice : trend + (wave1 + wave2 + micro) * (0.45 + 0.55 * damp);
    const mIdx = Math.min(months.length - 1, Math.floor(t * months.length));
    const wk = (i % 4) + 1;
    priceSeries.push({
      label: `${months[mIdx]} W${wk}`,
      price: Math.max(10, Math.round(raw)),
    });
  }

  const invalidation = roundPrice(entryMin * 0.9);

  const reviewConditions = s.fin
    ? [
        `Gross NPA exceeds ${Math.max(2.2, Number(((s.gnpa ?? 1.5) + 0.7).toFixed(1)))}% for two consecutive quarters`,
        `Return on Assets (ROA) slips below ${Math.max(0.8, Number(((s.roa ?? 1.5) * 0.75).toFixed(1)))}%`,
        'Any increase in promoter share pledge or governance red flag',
        'Two consecutive quarters of loan growth or NIM compression below peer median',
      ]
    : [
        'Two consecutive quarters of revenue growth below 10%',
        'Operating cash flow falls below 70% of net profit',
        s.pledge > 0
          ? `Promoter pledge increases above current ${s.pledge}% level`
          : 'Any increase in promoter pledge',
        'Change in key management personnel or margin contraction >200 bps',
      ];

  const exitConditions = [
    `Price reaches the upper end of the target range (${formatInr(targetMax)})`,
    'The investment thesis is broken by a structural change',
    'Material governance concern is identified',
    `Price closes below the defined invalidation level (${formatInr(invalidation)})`,
  ];

  return {
    fortScores: {
      fundamental,
      overview,
      risk,
      trigger,
    },
    fortComposite,
    riskRating,
    horizon,
    allocation,
    entryZone: {
      min: entryMin,
      max: entryMax,
      label: `${formatInr(entryMin)} – ${formatInr(entryMax)}`,
    },
    targetRange: {
      min: targetMin,
      max: targetMax,
      label: `${formatInr(targetMin)} – ${formatInr(targetMax)}`,
    },
    priceSeries,
    reviewConditions,
    exitConditions,
  };
}

export function searchStocks(q: string, limit = 8): StockRecord[] {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  const rank = (s: StockRecord): number => {
    const sym = s.symbol.toLowerCase();
    const name = s.name.toLowerCase();
    const sec = s.sector.toLowerCase();
    if (sym === t) return 0;
    if (sym.startsWith(t)) return 1;
    if (name.startsWith(t)) return 2;
    if (name.split(/[\s(&.-]+/).some((w) => w.startsWith(t))) return 3;
    if (sym.includes(t) || name.includes(t) || sec.includes(t)) return 4;
    return 9;
  };
  return STOCKS.map((s) => [rank(s), s] as const)
    .filter(([r]) => r < 9)
    .sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name))
    .slice(0, limit)
    .map(([, s]) => s);
}

export const POPULAR_SYMBOLS = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ITC', 'BEL', 'POLYCAB', 'HAL'];
