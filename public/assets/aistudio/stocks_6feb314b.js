// ─────────────────────────────────────────────────────────────
//  Stock Score: data + scoring model for the "search a stock" tool.
//
//  [EDIT] The figures below are an INDICATIVE snapshot so the tool works
//  out of the box. They are approximate and will go out of date. Before
//  going live, replace STOCKS with your own verified data (or load it from
//  your data vendor / API) and update DATA_AS_OF.
//
//  Fields (all % values are plain numbers, e.g. 18 = 18%):
//    roe, roce        Return on equity / capital employed (latest FY)
//    roa, gnpa        Banks & NBFCs only: return on assets, gross NPA
//    sales3y, profit3y 3-year CAGR of revenue and net profit (null = not meaningful)
//    pe, sectorPe     Trailing P/E of the stock and its sector median
//    de               Debt-to-equity (not used for banks & NBFCs)
//    promoter, pledge Promoter holding and % of it pledged
//    ret1y            1-year price return
//    offHigh          % below the 52-week high
// ─────────────────────────────────────────────────────────────

export const DATA_AS_OF = 'Indicative snapshot' // [EDIT] e.g. 'Data as of 31 Oct 2026'

const S = (symbol, name, sector, d) => ({ symbol, name, sector, ...d })

export const STOCKS = [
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
]

// ── Scoring model ───────────────────────────────────────────────
// Each metric is mapped linearly onto 0–100 between a "weak" and a "strong"
// value (either can be the larger number), then clamped. Missing values score 50.
const scale = (v, weak, strong) => {
  if (v == null || Number.isNaN(v)) return 50
  const t = (v - weak) / (strong - weak)
  return Math.round(Math.min(1, Math.max(0, t)) * 100)
}
const avg = (...xs) => Math.round(xs.reduce((a, b) => a + b, 0) / xs.length)
const pct = (v) => (v == null ? 'n/a' : `${v}%`)
const x = (v) => (v == null ? 'n/a' : `${v}x`)

export const FACTORS = [
  { key: 'quality', name: 'Quality', weight: 25, icon: 'badge', hint: 'How efficiently the business earns on its capital' },
  { key: 'growth', name: 'Growth', weight: 20, icon: 'chart', hint: 'How fast sales and profits have grown' },
  { key: 'valuation', name: 'Valuation', weight: 20, icon: 'scale', hint: 'How the price compares with earnings and peers' },
  { key: 'strength', name: 'Financial strength', weight: 20, icon: 'shield', hint: 'Balance sheet, asset quality and promoter pledge' },
  { key: 'momentum', name: 'Momentum', weight: 15, icon: 'trend', hint: 'Recent price trend and distance from the high' },
]

export function scoreStock(s) {
  const relPe = s.pe && s.sectorPe ? +(s.pe / s.sectorPe).toFixed(2) : null
  const f = {
    quality: s.fin
      ? { score: avg(scale(s.roe, 6, 20), scale(s.roa, 0.5, 2.5)), metrics: [['ROE', pct(s.roe)], ['ROA', pct(s.roa)]] }
      : { score: avg(scale(s.roe, 6, 30), scale(s.roce, 8, 35)), metrics: [['ROE', pct(s.roe)], ['ROCE', pct(s.roce)]] },
    growth: {
      score: avg(scale(s.sales3y, 0, 25), scale(s.profit3y, 0, 30)),
      metrics: [['Sales CAGR (3y)', pct(s.sales3y)], ['Profit CAGR (3y)', pct(s.profit3y)]],
    },
    valuation: {
      score: avg(scale(relPe, 1.8, 0.6), scale(s.pe, 80, 10)),
      metrics: [['P/E', x(s.pe)], ['Sector P/E', x(s.sectorPe)]],
    },
    strength: s.fin
      ? { score: avg(scale(s.gnpa, 5, 0.5), scale(s.pledge, 10, 0)), metrics: [['Gross NPA', pct(s.gnpa)], ['Promoter pledge', pct(s.pledge)]] }
      : { score: avg(scale(s.de, 1.5, 0), scale(s.pledge, 10, 0)), metrics: [['Debt / equity', x(s.de)], ['Promoter pledge', pct(s.pledge)]] },
    momentum: {
      score: avg(scale(s.ret1y, -20, 30), scale(s.offHigh, 30, 0)),
      metrics: [['1-year return', pct(s.ret1y)], ['Below 52-wk high', pct(s.offHigh)]],
    },
  }
  const total = Math.round(FACTORS.reduce((a, k) => a + f[k.key].score * k.weight, 0) / 100)
  return { factors: f, total, band: band(total) }
}

export function band(n) {
  if (n >= 75) return { label: 'High score', tone: 'high' }
  if (n >= 60) return { label: 'Above average', tone: 'good' }
  if (n >= 45) return { label: 'Average', tone: 'mid' }
  if (n >= 30) return { label: 'Below average', tone: 'low' }
  return { label: 'Low score', tone: 'poor' }
}

/** Case-insensitive search across symbol and company name; symbol-prefix matches first. */
export function searchStocks(q, limit = 7) {
  const t = q.trim().toLowerCase()
  if (!t) return []
  const rank = (s) => {
    const sym = s.symbol.toLowerCase()
    const name = s.name.toLowerCase()
    if (sym === t) return 0
    if (sym.startsWith(t)) return 1
    if (name.startsWith(t)) return 2
    if (name.split(/[\s(&.-]+/).some((w) => w.startsWith(t))) return 3
    if (sym.includes(t) || name.includes(t)) return 4
    return 9
  }
  return STOCKS.map((s) => [rank(s), s])
    .filter(([r]) => r < 9)
    .sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name))
    .slice(0, limit)
    .map(([, s]) => s)
}

export const POPULAR = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ITC', 'BEL']
