// ─────────────────────────────────────────────────────────────────────────────
// ARHAM Quant — Institutional Research Content, Quantitative Datasets & SEBI Data
// Items marked [EDIT] are regulatory placeholders centralized for easy update.
// ─────────────────────────────────────────────────────────────────────────────

export type ScreeningStageId = 'fundamentals' | 'business' | 'risk' | 'valuation';
export type TimeframeKey = '1D' | '1W' | '1M' | '1Y';
export type FinancialMetricKey =
  | 'revenueProfit'
  | 'roceVsCoc'
  | 'cashFlowVsPat'
  | 'debtToEquity'
  | 'valuationBand';
export type DatasetEntityKey = 'hypothetical' | 'sankalpAvg' | 'shiftEtf';

export const LOGO_PATH = '/assets/aistudio/Arham_Quant_blue_jpg_e4fda15b.jpg';

export const FIRM = {
  brand: 'ARHAM QUANT',
  tagline: 'Research. Clarity. Conviction.',
  email: 'research@example.com', // [EDIT]
  phone: '+91 00000 00000', // [EDIT]
  hours: 'Mon – Fri, 9:30 AM – 6:00 PM IST', // [EDIT]
  registeredName: 'ARHAM QUANT RESEARCH PRIVATE LIMITED',
  sebiReg: 'INH000032832',
  cin: 'U66190GJ2011PTC066522 (formerly listed under U51109GJ2011PTC066522)',
  bseEnlistment: '0000', // [EDIT] BSE enlistment no.
  office: 'U-8, Jolly Plaza, Athwagate, Surat, Gujarat – 395001',
  registrationStatus:
    'Registered as Research Analyst with SEBI having registration number INH000032832.',
  complianceEmail: 'compliance@arhamquant.com',
  principalOfficerEmail: 'principalofficer@arham.com',
  complianceOfficer: '[Compliance Officer Name] · compliance@arhamquant.com', // [EDIT]
  principalOfficer: 'principalofficer@arham.com',
  grievance: 'compliance@arhamquant.com · +91 00000 00000', // [EDIT]
};

export interface ResearchJourneyStage {
  step: string;
  title: string;
  summary: string;
}

export const RESEARCH_JOURNEY: ResearchJourneyStage[] = [
  {
    step: '01',
    title: 'Define & Scan',
    summary:
      'Define the investible universe and use initial quantitative filters to identify companies worth researching.',
  },
  {
    step: '02',
    title: 'Quantitative Research',
    summary:
      'Evaluate shortlisted companies using FORT indicators to measure their fundamentals, outlook, risk, and triggers.',
  },
  {
    step: '03',
    title: 'Qualitative Validation',
    summary:
      'Investigate the business model, management track record, competitive durability, industry structure, and balance-sheet realities.',
  },
  {
    step: '04',
    title: 'Investment View',
    summary:
      'Synthesize quantitative data and qualitative judgement into a documented thesis with entry zones, risk context, and invalidation markers.',
  },
  {
    step: '05',
    title: 'Review & Monitor',
    summary:
      'Track quarterly earnings, cash conversion, valuation shifts, and emerging triggers against pre-defined review and exit conditions.',
  },
];

export interface FortPillarDetail {
  letter: 'F' | 'O' | 'R' | 'T';
  name: string;
  shortDesc: string;
  coreQuestion: string;
  purpose: string;
  accentLight: string;
  accentDark: string;
  barColor: string;
  quantIndicators: string[];
  qualAssessment: string[];
  scopeNote?: string;
}

export const FORT_FRAMEWORK: FortPillarDetail[] = [
  {
    letter: 'F',
    name: 'Fundamentals',
    shortDesc: 'Financial strength, business quality, ownership, and corporate governance.',
    coreQuestion: 'Is the business financially sound and fundamentally strong?',
    purpose:
      'Evaluates underlying financial durability, capital efficiency, ownership alignment, and governance standards before growth projections or market timing are considered.',
    accentLight: '#0F766E',
    accentDark: '#2DD4BF',
    barColor: '#0F8C9B',
    quantIndicators: [
      'ROCE and ROE across cycles',
      'Operating and net profit margins',
      'Revenue and PAT growth consistency',
      'Operating cash-flow conversion vs. reported PAT',
      'Debt-to-equity ratio and interest coverage',
      'Promoter holding and promoter share pledge',
    ],
    qualAssessment: [
      'Core business model and unit economics',
      'Competitive position and customer retention',
      'Management capability and execution history',
      'Corporate governance standards and related-party hygiene',
      'Capital allocation track record',
      'Quality of profitability and ownership structure',
    ],
    scopeNote:
      'Business, financial, and governance risks are assessed directly within Fundamentals.',
  },
  {
    letter: 'O',
    name: 'Outlook',
    shortDesc: 'Visibility, durability, and market expectations behind future growth.',
    coreQuestion: 'Can the business sustain growth, and what supports that view?',
    purpose:
      'Examines whether historical performance has credible continuity, assessing both the runway ahead and what the market already expects.',
    accentLight: '#2B7A34',
    accentDark: '#7CD649',
    barColor: '#168A4A',
    quantIndicators: [
      '3–5-year revenue, EBITDA, and PAT CAGR',
      'Recent quarterly growth and margin trajectory',
      'Earnings consistency and cyclicality',
      'Forward P/E and PEG context',
      'Consensus estimate revisions',
    ],
    qualAssessment: [
      'Structural growth drivers and demand runway',
      'Competitive durability and margin defensibility',
      'Operating results versus expectations and management commentary',
      'Realism of forward earnings expectations',
    ],
  },
  {
    letter: 'R',
    name: 'Risk',
    shortDesc: 'Valuation discipline, downside sensitivity, and market-related risk.',
    coreQuestion:
      'Is the current market price justified by the company’s growth prospects, and what downside risk could investors face if expectations are not met?',
    purpose:
      'Focuses on valuation comfort and market-related risk—evaluating whether prevailing market pricing leaves room for error or exposes capital to multiple compression.',
    accentLight: '#B98A00',
    accentDark: '#F5B800',
    barColor: '#F2B705',
    quantIndicators: [
      'Beta, standard deviation, and downside deviation',
      'Historical maximum drawdown behavior',
      'Valuation multiples versus sector peers and history',
      'PEG ratio and market-implied growth expectations',
    ],
    qualAssessment: [
      'Growth and margin expectations already priced in',
      'Valuation comfort relative to business quality',
      'Vulnerability to valuation multiple compression',
      'Downside profile and margin of safety',
    ],
  },
  {
    letter: 'T',
    name: 'Trigger',
    shortDesc: 'Market signals, institutional positioning, and business catalysts.',
    coreQuestion: 'What signals or events could support or change the investment view?',
    purpose:
      'Monitors price behavior, ownership shifts, and tangible business milestones that either validate an active thesis or indicate when it warrants re-examination.',
    accentLight: '#C2410C',
    accentDark: '#FB923C',
    barColor: '#DF5E22',
    quantIndicators: [
      'Primary price trend and relative strength',
      'Direction of earnings revisions',
      'Trading volume and delivery participation',
      'Institutional ownership changes',
      'Relative sector performance',
    ],
    qualAssessment: [
      'Order wins, long-term contracts, and new client additions',
      'Capacity commissioning and brownfield expansion milestones',
      'New product launches or geographic entry',
      'Regulatory, tariff, or policy developments',
      'Industry inflection points and supply-chain shifts',
    ],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    num: 'I.',
    title: 'Cash-Flow Evidence Over Narrative',
    body: 'Reported profits require verification against operating cash conversion, capital-employed efficiency, and multi-cycle working-capital discipline.',
  },
  {
    num: 'II.',
    title: 'Structured Downside Assessment',
    body: 'Before forming an investment view, governance integrity, balance-sheet leverage, liquidity depth, and valuation risk are evaluated in writing.',
  },
  {
    num: 'III.',
    title: 'Pre-Defined Review & Exit Discipline',
    body: 'Every research report establishes entry zones, review triggers, and exit conditions upfront so ongoing decisions remain objective.',
  },
];

// ── 4-Step Plain-English Research Decision Process ───────────────────────────
export interface CaseMetric {
  label: string;
  value: string;
}

export interface ResearchCaseExample {
  label: string;
  metrics: CaseMetric[];
  verdict: string;
}

export interface ResearchStep {
  id: ScreeningStageId;
  stepNumber: string;
  shortTitle: string;
  tagline: string;
  question: string;
  summary: string;
  checks: { title: string; detail: string }[];
  passCase: ResearchCaseExample;
  rejectCase: ResearchCaseExample;
  takeaway: string;
}

export const RESEARCH_STEPS: ResearchStep[] = [
  {
    id: 'fundamentals',
    stepNumber: '01',
    shortTitle: 'Real Cash, Not Paper Profit',
    tagline: 'Financial Strength',
    question: 'Do reported profits actually show up as real cash in the bank?',
    summary:
      'A company can show rising profits on paper while struggling to collect money from customers. We start by checking whether earnings turn into real bank cash, debt stays low, and capital earns strong returns.',
    checks: [
      {
        title: 'Cash Matches Profit',
        detail: 'Operating cash flow should back at least 70% of reported net profit over multi-year cycles.',
      },
      {
        title: 'Healthy Return on Capital',
        detail: 'The business must earn comfortably more than the cost of funding its operations.',
      },
      {
        title: 'Safe Debt Levels',
        detail: 'Low borrowing ensures the company survives high interest rates and slowdowns safely.',
      },
      {
        title: 'Clean Receivables',
        detail: 'Customers pay on time rather than leaving unpaid bills piling up on the balance sheet.',
      },
    ],
    passCase: {
      label: 'Illustrative Company A',
      metrics: [
        { label: 'Cash vs. Reported Profit', value: '91% Real Cash' },
        { label: 'Debt-to-Equity', value: '0.18x (Low Debt)' },
        { label: 'Return on Capital (ROCE)', value: '23.4%' },
      ],
      verdict: 'Profits convert cleanly into cash and expansion is funded internally without heavy loans.',
    },
    rejectCase: {
      label: 'Illustrative Company B',
      metrics: [
        { label: 'Cash vs. Reported Profit', value: '29% (Paper Profit)' },
        { label: 'Debt-to-Equity', value: '1.85x (High Debt)' },
        { label: 'Return on Capital (ROCE)', value: '8.2%' },
      ],
      verdict: 'Skipped immediately — profits are trapped in unpaid bills while rising debt adds risk.',
    },
    takeaway: 'If cash flow does not confirm the profit statement, we walk away immediately.',
  },
  {
    id: 'business',
    stepNumber: '02',
    shortTitle: 'A Business Customers Stick With',
    tagline: 'Industry & Advantage',
    question: 'Does the company have a lasting edge in a growing market?',
    summary:
      'Good numbers from last year mean very little if rivals can easily undercut prices next year. We look for growing industries where a company holds genuine pricing power and steadily wins market share.',
    checks: [
      {
        title: 'Growing Sector Demand',
        detail: 'Long-term tailwinds over 3 to 5+ years rather than a short one-quarter demand spike.',
      },
      {
        title: 'Defensible Pricing Power',
        detail: 'Strong brand trust, distribution reach, or technical edge that protects profit margins.',
      },
      {
        title: 'Gaining Market Share',
        detail: 'Consistent growth ahead of industry peers without slashing prices to stay afloat.',
      },
      {
        title: 'Smart Reinvestment',
        detail: 'Management invests profits back into core high-return growth instead of risky detours.',
      },
    ],
    passCase: {
      label: 'Illustrative Company A',
      metrics: [
        { label: '5-Year Market Share', value: '14% → 21%' },
        { label: 'Operating Margin Trend', value: 'Steady 19–22%' },
        { label: 'Repeat Client Revenue', value: '78% Recurring' },
      ],
      verdict: 'Customers stay loyal even during raw-material inflation, protecting long-term compounding.',
    },
    rejectCase: {
      label: 'Illustrative Company B',
      metrics: [
        { label: '5-Year Market Share', value: '12% → 7%' },
        { label: 'Operating Margin Trend', value: '16% → 8% Falling' },
        { label: 'Repeat Client Revenue', value: 'Price-Bid Only' },
      ],
      verdict: 'Skipped — commodity business forced to cut prices every time a new competitor enters.',
    },
    takeaway: 'We only back businesses whose customers choose them for quality, not just the cheapest price.',
  },
  {
    id: 'risk',
    stepNumber: '03',
    shortTitle: 'Trustworthy Promoters & Clean Books',
    tagline: 'Governance & Safety',
    question: 'Are the promoters trustworthy and is the stock safe to enter and exit?',
    summary:
      'Protecting your capital comes before chasing returns. We examine promoter share pledging, related-party transactions, auditor notes, and daily trading liquidity before considering any stock.',
    checks: [
      {
        title: 'Zero / Minimal Promoter Pledge',
        detail: 'Promoters should not have pledged their own shares as collateral for personal loans.',
      },
      {
        title: 'Clean Audit & Related-Party Checks',
        detail: 'Transparent financial footnotes with no hidden loans to promoter-owned private entities.',
      },
      {
        title: 'Healthy Daily Liquidity',
        detail: 'Enough daily NSE/BSE trading volume so investors can buy and sell smoothly.',
      },
      {
        title: 'Written Worst-Case Downside',
        detail: 'Every stock receives a clear risk rating and maximum suggested portfolio weight upfront.',
      },
    ],
    passCase: {
      label: 'Illustrative Company A',
      metrics: [
        { label: 'Promoter Shares Pledged', value: '0.0%' },
        { label: 'Auditor Red Flags', value: 'None in 5 Years' },
        { label: 'Daily Trading Liquidity', value: 'High (NSE / BSE)' },
      ],
      verdict: 'Clean governance and high liquidity protect minority shareholders from sudden shocks.',
    },
    rejectCase: {
      label: 'Illustrative Company B',
      metrics: [
        { label: 'Promoter Shares Pledged', value: '44% Pledged' },
        { label: 'Auditor Red Flags', value: 'Related-Party Loans' },
        { label: 'Daily Trading Liquidity', value: 'Thin / Circuit-Prone' },
      ],
      verdict: 'Skipped — high share pledging can trigger forced lender selling and steep crashes.',
    },
    takeaway: 'Good returns never justify poor corporate governance or hidden promoter risk.',
  },
  {
    id: 'valuation',
    stepNumber: '04',
    shortTitle: 'Fair Price & Written Exit Plan',
    tagline: 'Entry & Exit Discipline',
    question: 'Is today’s price sensible — and do we know upfront when to sell?',
    summary:
      'Even India’s finest company becomes a poor investment if bought at an inflated price. We only publish a stock when its price sits in a sensible entry zone — with written review and exit rules ready on day one.',
    checks: [
      {
        title: 'Reasonable Valuation Margin',
        detail: 'Current share price is compared against realistic earnings growth and fair intrinsic value.',
      },
      {
        title: 'Clear Entry Zone',
        detail: 'Every report gives a defined buy corridor rather than chasing stocks after sharp rallies.',
      },
      {
        title: 'Quarterly Review Triggers',
        detail: 'Specific warning signs (such as margin drops or rising debt) automatically trigger a review.',
      },
      {
        title: 'Pre-Written Exit Rules',
        detail: 'Both target profit zones and thesis-invalidation exits are stated clearly in advance.',
      },
    ],
    passCase: {
      label: 'Illustrative Company A',
      metrics: [
        { label: 'Price vs. Fair Value', value: '18% Below Fair Value' },
        { label: 'Entry & Target Zones', value: 'Defined on Page 1' },
        { label: 'Exit & Review Rules', value: 'Written Upfront' },
      ],
      verdict: 'Attractive margin of safety with clear guardrails telling investors exactly when to act.',
    },
    rejectCase: {
      label: 'Illustrative Company B',
      metrics: [
        { label: 'Price vs. Fair Value', value: '42% Overpriced' },
        { label: 'Entry & Target Zones', value: 'Chasing 52W High' },
        { label: 'Exit & Review Rules', value: 'None Defined' },
      ],
      verdict: 'Skipped — even if the business performs well, an inflated starting price caps future gains.',
    },
    takeaway: 'Discipline means knowing your buy price, your target range, and your exit trigger before investing.',
  },
];

// ── Searchable Hypothetical Sample Research Reports (Analytics Explorer) ─────
export interface SampleReportProfile {
  id: string;
  company: string;
  ticker: string;
  sector: string;
  exchange: string;
  mandate: 'SANKALP' | 'EDGE' | 'SHIFT';
  compositeScore: number;
  pillars: {
    cashFlowQuality: number;
    businessMoat: number;
    governanceSafety: number;
    valuationMargin: number;
  };
  riskRating: 'Low' | 'Moderate' | 'High';
  horizon: string;
  allocation: string;
  entryZone: { min: number; max: number; label: string };
  targetRange: { min: number; max: number; label: string };
  invalidation: number;
  summary: string;
  priceSeries: { month: string; price: number }[];
  reviewConditions: string[];
  exitConditions: string[];
}

export const HYPOTHETICAL_REPORTS: SampleReportProfile[] = [
  {
    id: 'hypothetical-industries',
    company: 'Hypothetical Industries Ltd.',
    ticker: 'HYPOIND',
    sector: 'Industrial Manufacturing',
    exchange: 'NSE / BSE',
    mandate: 'SANKALP',
    compositeScore: 74,
    pillars: { cashFlowQuality: 82, businessMoat: 76, governanceSafety: 71, valuationMargin: 68 },
    riskRating: 'Moderate',
    horizon: '18 – 36 months',
    allocation: 'Up to 4% of equity portfolio',
    entryZone: { min: 820, max: 870, label: '₹820 – ₹870' },
    targetRange: { min: 1050, max: 1150, label: '₹1,050 – ₹1,150' },
    invalidation: 745,
    summary:
      'Precision industrial assemblies manufacturer with 94% cumulative cash conversion, steady deleveraging to 0.34x D/E, and brownfield capacity commissioning in H2.',
    priceSeries: [
      { month: 'Jan', price: 735 },
      { month: 'Feb', price: 754 },
      { month: 'Mar', price: 746 },
      { month: 'Apr', price: 778 },
      { month: 'May', price: 792 },
      { month: 'Jun', price: 784 },
      { month: 'Jul', price: 814 },
      { month: 'Aug', price: 836 },
      { month: 'Sep', price: 824 },
      { month: 'Oct', price: 851 },
      { month: 'Nov', price: 846 },
      { month: 'Dec', price: 862 },
    ],
    reviewConditions: [
      'Two consecutive quarters of revenue growth below 10%',
      'Operating cash flow falls below 70% of net profit',
      'Any increase in promoter pledge',
      'Change in key management personnel',
    ],
    exitConditions: [
      'Price reaches the upper end of the target range',
      'The investment thesis is broken by a structural change',
      'Material governance concern is identified',
      'Price closes below the defined invalidation level',
    ],
  },
  {
    id: 'aarav-biolabs',
    company: 'Aarav BioLabs Ltd.',
    ticker: 'AARAVBIO',
    sector: 'Specialty Pharmaceuticals & CDMO',
    exchange: 'NSE / BSE',
    mandate: 'EDGE',
    compositeScore: 81,
    pillars: { cashFlowQuality: 86, businessMoat: 84, governanceSafety: 75, valuationMargin: 78 },
    riskRating: 'Moderate',
    horizon: '24 – 48 months',
    allocation: 'Up to 4.5% of equity portfolio',
    entryZone: { min: 1240, max: 1320, label: '₹1,240 – ₹1,320' },
    targetRange: { min: 1620, max: 1780, label: '₹1,620 – ₹1,780' },
    invalidation: 1110,
    summary:
      'Regulated-market specialty API and custom synthesis leader backed by USFDA-cleared facilities, 24.6% ROCE, and multi-year innovator molecule contracts.',
    priceSeries: [
      { month: 'Jan', price: 1090 },
      { month: 'Feb', price: 1125 },
      { month: 'Mar', price: 1140 },
      { month: 'Apr', price: 1172 },
      { month: 'May', price: 1164 },
      { month: 'Jun', price: 1210 },
      { month: 'Jul', price: 1238 },
      { month: 'Aug', price: 1265 },
      { month: 'Sep', price: 1248 },
      { month: 'Oct', price: 1292 },
      { month: 'Nov', price: 1280 },
      { month: 'Dec', price: 1308 },
    ],
    reviewConditions: [
      'USFDA Form 483 observations impacting flagship sterile plant',
      'EBITDA margin slips below 22% for two straight quarters',
      'R&D spend drops below 5% of annual sales',
      'Working-capital cycle stretches beyond 115 days',
    ],
    exitConditions: [
      'Price reaches ₹1,780 target corridor upper bound',
      'Regulatory import alert on key export facility',
      'Loss of top-two innovator CDMO supply contracts',
      'Weekly close below ₹1,110 invalidation level',
    ],
  },
  {
    id: 'deccan-grid-infra',
    company: 'Deccan Grid Systems Ltd.',
    ticker: 'DECCANGRD',
    sector: 'Power Transmission & Smart Grid',
    exchange: 'NSE / BSE',
    mandate: 'EDGE',
    compositeScore: 78,
    pillars: { cashFlowQuality: 79, businessMoat: 85, governanceSafety: 70, valuationMargin: 77 },
    riskRating: 'High',
    horizon: '24 – 60 months',
    allocation: 'Up to 3% of equity portfolio',
    entryZone: { min: 510, max: 555, label: '₹510 – ₹555' },
    targetRange: { min: 690, max: 760, label: '₹690 – ₹760' },
    invalidation: 445,
    summary:
      'High-voltage transformer and substation automation specialist capturing India’s renewable evacuation capex with a 2.8x book-to-bill order backlog.',
    priceSeries: [
      { month: 'Jan', price: 430 },
      { month: 'Feb', price: 448 },
      { month: 'Mar', price: 462 },
      { month: 'Apr', price: 455 },
      { month: 'May', price: 484 },
      { month: 'Jun', price: 498 },
      { month: 'Jul', price: 516 },
      { month: 'Aug', price: 508 },
      { month: 'Sep', price: 530 },
      { month: 'Oct', price: 544 },
      { month: 'Nov', price: 538 },
      { month: 'Dec', price: 551 },
    ],
    reviewConditions: [
      'Order inflow declines year-on-year for two consecutive quarters',
      'Receivable days from state utilities exceed 130 days',
      'Copper & CRGO steel inflation compresses gross margin >250 bps',
      'Debt-to-equity rises above 0.65x',
    ],
    exitConditions: [
      'Valuation exceeds 38x forward earnings near ₹760',
      'State utility payment defaults impair operating cash flow',
      'Promoter stake dilution without strategic rationale',
      'Close below ₹445 thesis invalidation level',
    ],
  },
  {
    id: 'sahyadri-auto-systems',
    company: 'Sahyadri Auto Systems Ltd.',
    ticker: 'SAHYAUTO',
    sector: 'EV Powertrain & Precision Auto',
    exchange: 'NSE / BSE',
    mandate: 'EDGE',
    compositeScore: 72,
    pillars: { cashFlowQuality: 74, businessMoat: 78, governanceSafety: 66, valuationMargin: 71 },
    riskRating: 'High',
    horizon: '24 – 48 months',
    allocation: 'Up to 3% of equity portfolio',
    entryZone: { min: 640, max: 690, label: '₹640 – ₹690' },
    targetRange: { min: 860, max: 940, label: '₹860 – ₹940' },
    invalidation: 565,
    summary:
      'Tier-1 aluminium die-casting and EV thermal-management supplier diversifying revenue from legacy ICE components toward electric two-wheelers and exports.',
    priceSeries: [
      { month: 'Jan', price: 575 },
      { month: 'Feb', price: 590 },
      { month: 'Mar', price: 582 },
      { month: 'Apr', price: 604 },
      { month: 'May', price: 622 },
      { month: 'Jun', price: 615 },
      { month: 'Jul', price: 642 },
      { month: 'Aug', price: 658 },
      { month: 'Sep', price: 648 },
      { month: 'Oct', price: 670 },
      { month: 'Nov', price: 664 },
      { month: 'Dec', price: 681 },
    ],
    reviewConditions: [
      'EV & export revenue share stalls below 28% of sales',
      'Single OEM customer concentration crosses 40%',
      'ROCE slips below 15% following new plant ramp-up',
      'Operating cash conversion dips below 65%',
    ],
    exitConditions: [
      'Price achieves ₹940 upper target range',
      'Loss of flagship EV platform nomination',
      'Unfunded debt-led acquisition outside core competence',
      'Price closes below ₹565 invalidation support',
    ],
  },
  {
    id: 'malabar-consumer-foods',
    company: 'Malabar Consumer Foods Ltd.',
    ticker: 'MALFOODS',
    sector: 'Branded Packaged FMCG',
    exchange: 'NSE / BSE',
    mandate: 'SANKALP',
    compositeScore: 84,
    pillars: { cashFlowQuality: 89, businessMoat: 86, governanceSafety: 85, valuationMargin: 76 },
    riskRating: 'Low',
    horizon: '36 – 60+ months',
    allocation: 'Up to 6% of equity portfolio',
    entryZone: { min: 1580, max: 1670, label: '₹1,580 – ₹1,670' },
    targetRange: { min: 1980, max: 2150, label: '₹1,980 – ₹2,150' },
    invalidation: 1410,
    summary:
      'Debt-free regional-to-national branded staples franchise with 31% ROCE, negative working capital, and direct distribution across 4.2 lakh retail outlets.',
    priceSeries: [
      { month: 'Jan', price: 1465 },
      { month: 'Feb', price: 1490 },
      { month: 'Mar', price: 1510 },
      { month: 'Apr', price: 1502 },
      { month: 'May', price: 1538 },
      { month: 'Jun', price: 1564 },
      { month: 'Jul', price: 1575 },
      { month: 'Aug', price: 1605 },
      { month: 'Sep', price: 1592 },
      { month: 'Oct', price: 1624 },
      { month: 'Nov', price: 1638 },
      { month: 'Dec', price: 1654 },
    ],
    reviewConditions: [
      'Core volume growth stays below 5% for three straight quarters',
      'Gross margin declines more than 200 bps due to unpassed input costs',
      'Advertising & brand investment falls below 4% of revenue',
      'Unrelated capital deployment outside core food categories',
    ],
    exitConditions: [
      'Valuation stretches beyond historical 55x P/E upper band',
      'Sustained loss of market share in flagship southern markets',
      'Any governance or related-party royalty concern',
      'Price closes below ₹1,410 structural invalidation level',
    ],
  },
  {
    id: 'narmada-finserve',
    company: 'Narmada FinServe Ltd.',
    ticker: 'NARMFIN',
    sector: 'Secured Retail NBFC & Housing',
    exchange: 'NSE / BSE',
    mandate: 'SANKALP',
    compositeScore: 77,
    pillars: { cashFlowQuality: 80, businessMoat: 77, governanceSafety: 78, valuationMargin: 73 },
    riskRating: 'Moderate',
    horizon: '36 – 60 months',
    allocation: 'Up to 5% of equity portfolio',
    entryZone: { min: 920, max: 980, label: '₹920 – ₹980' },
    targetRange: { min: 1210, max: 1320, label: '₹1,210 – ₹1,320' },
    invalidation: 825,
    summary:
      'Tier-2 and Tier-3 affordable housing and MSME secured lender maintaining sub-1.1% Gross NPA, 2.9% ROA, and conservative ALM maturity buffers.',
    priceSeries: [
      { month: 'Jan', price: 840 },
      { month: 'Feb', price: 858 },
      { month: 'Mar', price: 852 },
      { month: 'Apr', price: 874 },
      { month: 'May', price: 892 },
      { month: 'Jun', price: 904 },
      { month: 'Jul', price: 918 },
      { month: 'Aug', price: 936 },
      { month: 'Sep', price: 928 },
      { month: 'Oct', price: 952 },
      { month: 'Nov', price: 960 },
      { month: 'Dec', price: 972 },
    ],
    reviewConditions: [
      'Gross Stage-3 assets (GNPA) rise above 1.8%',
      'Net Interest Margin compresses below 5.2% for two quarters',
      'Credit cost exceeds 1.1% of average loan book',
      'Capital adequacy (CRAR) dips below 19%',
    ],
    exitConditions: [
      'Price-to-Book exceeds 4.2x near ₹1,320 upper target',
      'RBI supervisory restriction or asset-quality divergence',
      'Rapid unsecured lending pivot diluting collateral coverage',
      'Price closes below ₹825 invalidation floor',
    ],
  },
  {
    id: 'vindhya-specialty-chem',
    company: 'Vindhya Specialty Chem Ltd.',
    ticker: 'VINDCHEM',
    sector: 'Fluorochemicals & Agro-Intermediates',
    exchange: 'NSE / BSE',
    mandate: 'EDGE',
    compositeScore: 69,
    pillars: { cashFlowQuality: 72, businessMoat: 73, governanceSafety: 65, valuationMargin: 66 },
    riskRating: 'High',
    horizon: '24 – 48 months',
    allocation: 'Up to 3% of equity portfolio',
    entryZone: { min: 2140, max: 2280, label: '₹2,140 – ₹2,280' },
    targetRange: { min: 2780, max: 3020, label: '₹2,780 – ₹3,020' },
    invalidation: 1920,
    summary:
      'Backward-integrated specialty fluorination chemistry player exiting a 2-year global destocking cycle with higher-margin electronic chemical approvals underway.',
    priceSeries: [
      { month: 'Jan', price: 2010 },
      { month: 'Feb', price: 1985 },
      { month: 'Mar', price: 2020 },
      { month: 'Apr', price: 2055 },
      { month: 'May', price: 2090 },
      { month: 'Jun', price: 2075 },
      { month: 'Jul', price: 2135 },
      { month: 'Aug', price: 2168 },
      { month: 'Sep', price: 2152 },
      { month: 'Oct', price: 2204 },
      { month: 'Nov', price: 2225 },
      { month: 'Dec', price: 2248 },
    ],
    reviewConditions: [
      'Chinese dumping drives realization prices down >12% QoQ',
      'New multipurpose plant utilization stays under 60% after 3 quarters',
      'Net debt-to-EBITDA exceeds 1.8x',
      'Delay in Japanese & European customer qualification audits',
    ],
    exitConditions: [
      'Price reaches ₹3,020 upper target zone',
      'Environmental or plant-safety shutdown order',
      'Structural margin erosion below 17% EBITDA',
      'Close below ₹1,920 invalidation threshold',
    ],
  },
  {
    id: 'kaveri-cloudtech',
    company: 'Kaveri CloudTech Ltd.',
    ticker: 'KAVCLOUD',
    sector: 'Enterprise Engineering & Cloud IT',
    exchange: 'NSE / BSE',
    mandate: 'SANKALP',
    compositeScore: 80,
    pillars: { cashFlowQuality: 85, businessMoat: 81, governanceSafety: 82, valuationMargin: 72 },
    riskRating: 'Moderate',
    horizon: '24 – 48 months',
    allocation: 'Up to 5% of equity portfolio',
    entryZone: { min: 3180, max: 3360, label: '₹3,180 – ₹3,360' },
    targetRange: { min: 3980, max: 4280, label: '₹3,980 – ₹4,280' },
    invalidation: 2880,
    summary:
      'Embedded ER&D and cloud-modernization specialist with zero debt, 98% OCF/PAT conversion, and sticky multi-year Fortune 500 engineering accounts.',
    priceSeries: [
      { month: 'Jan', price: 2940 },
      { month: 'Feb', price: 2985 },
      { month: 'Mar', price: 3015 },
      { month: 'Apr', price: 3060 },
      { month: 'May', price: 3042 },
      { month: 'Jun', price: 3115 },
      { month: 'Jul', price: 3168 },
      { month: 'Aug', price: 3210 },
      { month: 'Sep', price: 3190 },
      { month: 'Oct', price: 3265 },
      { month: 'Nov', price: 3290 },
      { month: 'Dec', price: 3325 },
    ],
    reviewConditions: [
      'Constant-currency USD revenue growth falls below 8% YoY',
      'Net deal TCV book-to-bill stays below 1.1x for two quarters',
      'Voluntary attrition rises above 18%',
      'Operating margin slips below 17.5%',
    ],
    exitConditions: [
      'Price hits ₹4,280 target band upper limit',
      'Loss of anchor top-3 global engineering client',
      'Value-dilutive large acquisition burning net cash',
      'Close below ₹2,880 thesis invalidation level',
    ],
  },
  {
    id: 'shift-core-etf-model',
    company: 'SHIFT Sector & Core ETF Basket',
    ticker: 'SHIFT-ETF',
    sector: 'Index, Sector & Sovereign Gold ETFs',
    exchange: 'NSE / BSE ETFs',
    mandate: 'SHIFT',
    compositeScore: 86,
    pillars: { cashFlowQuality: 84, businessMoat: 88, governanceSafety: 91, valuationMargin: 81 },
    riskRating: 'Low',
    horizon: '12 – 36+ months',
    allocation: 'Core ETF sleeve (25% – 50%)',
    entryZone: { min: 278, max: 294, label: '₹278 – ₹294 (Indexed)' },
    targetRange: { min: 335, max: 365, label: '₹335 – ₹365 (Indexed)' },
    invalidation: 254,
    summary:
      'Illustrative SHIFT allocation combining liquid index, sector, and sovereign gold ETFs to capture changing sector leadership while reducing single-stock risk.',
    priceSeries: [
      { month: 'Jan', price: 258 },
      { month: 'Feb', price: 263 },
      { month: 'Mar', price: 267 },
      { month: 'Apr', price: 269 },
      { month: 'May', price: 274 },
      { month: 'Jun', price: 276 },
      { month: 'Jul', price: 280 },
      { month: 'Aug', price: 283 },
      { month: 'Sep', price: 285 },
      { month: 'Oct', price: 288 },
      { month: 'Nov', price: 290 },
      { month: 'Dec', price: 292 },
    ],
    reviewConditions: [
      'Tracking error on any constituent ETF exceeds 0.35% p.a.',
      'Market-maker bid-ask spread widens past 20 bps consistently',
      'Macro relative-strength signal rotates from cyclical equity to gold/debt',
      'Index forward P/E crosses 25x sustained overvaluation threshold',
    ],
    exitConditions: [
      'Scheduled regime shift triggers sleeve rotation to defensive ETFs',
      'Sector sleeve achieves relative-strength target band',
      'ETF liquidity drops below institutional execution criteria',
      'Core allocation exceeds client risk-profile ceiling',
    ],
  },
];

// ── Real-Time Illustrative Market Benchmarks (Shift ETF Tracker) ─────────────
export interface MarketBenchmark {
  symbol: string;
  name: string;
  category: 'Index' | 'Broad Market' | 'Sector ETF' | 'Commodity ETF';
  basePrice: number;
  baseChangePct: number;
  peRatio: string;
  roleLabel: string;
  series: Record<TimeframeKey, { label: string; value: number }[]>;
}

export const MARKET_BENCHMARKS: MarketBenchmark[] = [
  {
    symbol: 'NIFTY 50',
    name: 'NSE Large-Cap Institutional Benchmark',
    category: 'Index',
    basePrice: 24685.4,
    baseChangePct: 0.64,
    peRatio: '22.4x',
    roleLabel: 'Core Anchor',
    series: {
      '1D': [
        { label: '09:15', value: 24530 },
        { label: '10:00', value: 24572 },
        { label: '10:45', value: 24558 },
        { label: '11:30', value: 24610 },
        { label: '12:15', value: 24628 },
        { label: '13:00', value: 24604 },
        { label: '13:45', value: 24645 },
        { label: '14:30', value: 24668 },
        { label: '15:15', value: 24685.4 },
      ],
      '1W': [
        { label: 'Mon', value: 24310 },
        { label: 'Tue', value: 24425 },
        { label: 'Wed', value: 24380 },
        { label: 'Thu', value: 24540 },
        { label: 'Fri', value: 24685.4 },
      ],
      '1M': [
        { label: 'Wk 1', value: 23940 },
        { label: 'Wk 2', value: 24185 },
        { label: 'Wk 3', value: 24410 },
        { label: 'Wk 4', value: 24685.4 },
      ],
      '1Y': [
        { label: 'Q1', value: 21850 },
        { label: 'Q2', value: 22940 },
        { label: 'Q3', value: 23780 },
        { label: 'Q4', value: 24685.4 },
      ],
    },
  },
  {
    symbol: 'NIFTY BANK',
    name: 'NSE Banking & Credit Cycle Proxy',
    category: 'Index',
    basePrice: 52418.75,
    baseChangePct: 0.92,
    peRatio: '15.8x',
    roleLabel: 'Valuation Margin',
    series: {
      '1D': [
        { label: '09:15', value: 51940 },
        { label: '10:00', value: 52055 },
        { label: '10:45', value: 52120 },
        { label: '11:30', value: 52080 },
        { label: '12:15', value: 52215 },
        { label: '13:00', value: 52260 },
        { label: '13:45', value: 52310 },
        { label: '14:30', value: 52385 },
        { label: '15:15', value: 52418.75 },
      ],
      '1W': [
        { label: 'Mon', value: 51480 },
        { label: 'Tue', value: 51720 },
        { label: 'Wed', value: 51890 },
        { label: 'Thu', value: 52150 },
        { label: 'Fri', value: 52418.75 },
      ],
      '1M': [
        { label: 'Wk 1', value: 50620 },
        { label: 'Wk 2', value: 51190 },
        { label: 'Wk 3', value: 51840 },
        { label: 'Wk 4', value: 52418.75 },
      ],
      '1Y': [
        { label: 'Q1', value: 46800 },
        { label: 'Q2', value: 48950 },
        { label: 'Q3', value: 50820 },
        { label: 'Q4', value: 52418.75 },
      ],
    },
  },
  {
    symbol: 'MIDCAP 150',
    name: 'NSE Mid-Cap Compounding Universe',
    category: 'Broad Market',
    basePrice: 21342.1,
    baseChangePct: 1.18,
    peRatio: '31.2x',
    roleLabel: 'EDGE Coverage',
    series: {
      '1D': [
        { label: '09:15', value: 21095 },
        { label: '10:00', value: 21140 },
        { label: '10:45', value: 21188 },
        { label: '11:30', value: 21210 },
        { label: '12:15', value: 21192 },
        { label: '13:00', value: 21245 },
        { label: '13:45', value: 21288 },
        { label: '14:30', value: 21315 },
        { label: '15:15', value: 21342.1 },
      ],
      '1W': [
        { label: 'Mon', value: 20890 },
        { label: 'Tue', value: 20965 },
        { label: 'Wed', value: 21080 },
        { label: 'Thu', value: 21195 },
        { label: 'Fri', value: 21342.1 },
      ],
      '1M': [
        { label: 'Wk 1', value: 20410 },
        { label: 'Wk 2', value: 20740 },
        { label: 'Wk 3', value: 21020 },
        { label: 'Wk 4', value: 21342.1 },
      ],
      '1Y': [
        { label: 'Q1', value: 17900 },
        { label: 'Q2', value: 19240 },
        { label: 'Q3', value: 20380 },
        { label: 'Q4', value: 21342.1 },
      ],
    },
  },
  {
    symbol: 'SMALLCAP 250',
    name: 'NSE Emerging Leaders Index',
    category: 'Broad Market',
    basePrice: 17584.6,
    baseChangePct: -0.34,
    peRatio: '28.9x',
    roleLabel: 'Selective Screen',
    series: {
      '1D': [
        { label: '09:15', value: 17645 },
        { label: '10:00', value: 17660 },
        { label: '10:45', value: 17632 },
        { label: '11:30', value: 17615 },
        { label: '12:15', value: 17590 },
        { label: '13:00', value: 17572 },
        { label: '13:45', value: 17598 },
        { label: '14:30', value: 17580 },
        { label: '15:15', value: 17584.6 },
      ],
      '1W': [
        { label: 'Mon', value: 17690 },
        { label: 'Tue', value: 17720 },
        { label: 'Wed', value: 17655 },
        { label: 'Thu', value: 17620 },
        { label: 'Fri', value: 17584.6 },
      ],
      '1M': [
        { label: 'Wk 1', value: 17210 },
        { label: 'Wk 2', value: 17490 },
        { label: 'Wk 3', value: 17680 },
        { label: 'Wk 4', value: 17584.6 },
      ],
      '1Y': [
        { label: 'Q1', value: 14920 },
        { label: 'Q2', value: 16180 },
        { label: 'Q3', value: 17110 },
        { label: 'Q4', value: 17584.6 },
      ],
    },
  },
  {
    symbol: 'GOLDBEES',
    name: 'Domestic Sovereign Gold ETF Proxy',
    category: 'Commodity ETF',
    basePrice: 64.82,
    baseChangePct: 0.45,
    peRatio: 'ETF',
    roleLabel: 'SHIFT Hedge',
    series: {
      '1D': [
        { label: '09:15', value: 64.53 },
        { label: '10:00', value: 64.58 },
        { label: '10:45', value: 64.61 },
        { label: '11:30', value: 64.64 },
        { label: '12:15', value: 64.7 },
        { label: '13:00', value: 64.68 },
        { label: '13:45', value: 64.75 },
        { label: '14:30', value: 64.79 },
        { label: '15:15', value: 64.82 },
      ],
      '1W': [
        { label: 'Mon', value: 63.95 },
        { label: 'Tue', value: 64.18 },
        { label: 'Wed', value: 64.42 },
        { label: 'Thu', value: 64.61 },
        { label: 'Fri', value: 64.82 },
      ],
      '1M': [
        { label: 'Wk 1', value: 62.8 },
        { label: 'Wk 2', value: 63.45 },
        { label: 'Wk 3', value: 64.12 },
        { label: 'Wk 4', value: 64.82 },
      ],
      '1Y': [
        { label: 'Q1', value: 55.4 },
        { label: 'Q2', value: 58.9 },
        { label: 'Q3', value: 62.1 },
        { label: 'Q4', value: 64.82 },
      ],
    },
  },
  {
    symbol: 'ITBEES',
    name: 'NSE Information Technology ETF',
    category: 'Sector ETF',
    basePrice: 43.15,
    baseChangePct: -0.21,
    peRatio: '29.4x',
    roleLabel: 'Sector Rotation',
    series: {
      '1D': [
        { label: '09:15', value: 43.24 },
        { label: '10:00', value: 43.29 },
        { label: '10:45', value: 43.22 },
        { label: '11:30', value: 43.18 },
        { label: '12:15', value: 43.12 },
        { label: '13:00', value: 43.16 },
        { label: '13:45', value: 43.14 },
        { label: '14:30', value: 43.19 },
        { label: '15:15', value: 43.15 },
      ],
      '1W': [
        { label: 'Mon', value: 43.6 },
        { label: 'Tue', value: 43.48 },
        { label: 'Wed', value: 43.31 },
        { label: 'Thu', value: 43.22 },
        { label: 'Fri', value: 43.15 },
      ],
      '1M': [
        { label: 'Wk 1', value: 42.1 },
        { label: 'Wk 2', value: 42.85 },
        { label: 'Wk 3', value: 43.45 },
        { label: 'Wk 4', value: 43.15 },
      ],
      '1Y': [
        { label: 'Q1', value: 36.8 },
        { label: 'Q2', value: 39.2 },
        { label: 'Q3', value: 41.9 },
        { label: 'Q4', value: 43.15 },
      ],
    },
  },
];

// ── Quantitative Financial Visualizer Datasets (Recharts) ────────────────────
export interface MetricDefinition {
  key: FinancialMetricKey;
  label: string;
  shortLabel: string;
  stageTag: string;
  unit: string;
  primaryKey: string;
  primaryLabel: string;
  secondaryKey?: string;
  secondaryLabel?: string;
  benchmarkLine?: { value: number; label: string };
  summaryNote: string;
}

export const METRIC_DEFINITIONS: MetricDefinition[] = [
  {
    key: 'revenueProfit',
    label: 'Revenue & Net Profit Trajectory',
    shortLabel: 'Revenue & PAT',
    stageTag: 'Stage 01 · Fundamentals',
    unit: '₹ Cr',
    primaryKey: 'revenue',
    primaryLabel: 'Revenue (₹ Cr)',
    secondaryKey: 'pat',
    secondaryLabel: 'Net Profit / PAT (₹ Cr)',
    summaryNote:
      'Isolates organic operating leverage and multi-year earnings expansion stripped of extraordinary or non-operating gains.',
  },
  {
    key: 'roceVsCoc',
    label: 'ROCE Spread vs Cost of Capital',
    shortLabel: 'ROCE Spread (%)',
    stageTag: 'Stage 01 · Capital Efficiency',
    unit: '%',
    primaryKey: 'roce',
    primaryLabel: 'ROCE (%)',
    secondaryKey: 'coc',
    secondaryLabel: 'Cost of Capital (%)',
    benchmarkLine: { value: 15, label: 'Screening Floor (15%)' },
    summaryNote:
      'True economic value is created only when incremental return on capital employed consistently exceeds the cost of capital across cycles.',
  },
  {
    key: 'cashFlowVsPat',
    label: 'Operating Cash Flow vs Accounting PAT',
    shortLabel: 'OCF / PAT Integrity',
    stageTag: 'Stage 01 & 03 · Cash Check',
    unit: '₹ Cr',
    primaryKey: 'ocf',
    primaryLabel: 'Operating Cash Flow (₹ Cr)',
    secondaryKey: 'pat',
    secondaryLabel: 'Net Profit (₹ Cr)',
    summaryNote:
      'Verifies that accounting profits translate reliably into bankable cash; sustained conversion below 70% triggers an automatic thesis review.',
  },
  {
    key: 'debtToEquity',
    label: 'Balance-Sheet Leverage vs Peer Median',
    shortLabel: 'Debt-to-Equity',
    stageTag: 'Stage 03 · Risk & Balance Sheet',
    unit: 'x',
    primaryKey: 'de',
    primaryLabel: 'Debt / Equity (x)',
    secondaryKey: 'sectorAvgDe',
    secondaryLabel: 'Peer Median D/E (x)',
    benchmarkLine: { value: 0.75, label: 'Prudent Cap (0.75x)' },
    summaryNote:
      'Stress-tests solvency and interest-coverage buffers to ensure businesses survive tightening credit cycles without equity dilution.',
  },
  {
    key: 'valuationBand',
    label: 'Market Price vs Intrinsic Fair Value',
    shortLabel: 'Valuation Corridor',
    stageTag: 'Stage 04 · Valuation & Entry',
    unit: '₹',
    primaryKey: 'marketPrice',
    primaryLabel: 'Market Price (₹)',
    secondaryKey: 'fairValue',
    secondaryLabel: 'Intrinsic Fair Value (₹)',
    summaryNote:
      'Quantifies margin of safety by tracking market price against discounted cash-flow and through-cycle peer valuation corridors.',
  },
];

export interface EntityFinancialData {
  id: DatasetEntityKey;
  name: string;
  subtitle: string;
  disclaimer: string;
  annual: Record<FinancialMetricKey, Record<string, string | number>[]>;
  quarterly: Record<FinancialMetricKey, Record<string, string | number>[]>;
}

export const ENTITY_FINANCIAL_DATA: Record<DatasetEntityKey, EntityFinancialData> = {
  hypothetical: {
    id: 'hypothetical',
    name: 'Hypothetical Industries Ltd.',
    subtitle: 'Illustrative Research Specimen · FORT Score 74/100',
    disclaimer:
      'Hypothetical dataset presented purely to illustrate ARHAM QUANT screening checkpoints (not a recommendation).',
    annual: {
      revenueProfit: [
        { period: 'FY21', revenue: 1180, pat: 112 },
        { period: 'FY22', revenue: 1410, pat: 148 },
        { period: 'FY23', revenue: 1690, pat: 194 },
        { period: 'FY24', revenue: 1985, pat: 242 },
        { period: 'FY25E', revenue: 2310, pat: 298 },
      ],
      roceVsCoc: [
        { period: 'FY21', roce: 16.4, coc: 11.2 },
        { period: 'FY22', roce: 18.9, coc: 11.4 },
        { period: 'FY23', roce: 21.2, coc: 11.8 },
        { period: 'FY24', roce: 22.8, coc: 11.6 },
        { period: 'FY25E', roce: 24.1, coc: 11.5 },
      ],
      cashFlowVsPat: [
        { period: 'FY21', ocf: 104, pat: 112 },
        { period: 'FY22', ocf: 136, pat: 148 },
        { period: 'FY23', ocf: 184, pat: 194 },
        { period: 'FY24', ocf: 229, pat: 242 },
        { period: 'FY25E', ocf: 278, pat: 298 },
      ],
      debtToEquity: [
        { period: 'FY21', de: 0.62, sectorAvgDe: 0.85 },
        { period: 'FY22', de: 0.51, sectorAvgDe: 0.82 },
        { period: 'FY23', de: 0.41, sectorAvgDe: 0.79 },
        { period: 'FY24', de: 0.34, sectorAvgDe: 0.76 },
        { period: 'FY25E', de: 0.28, sectorAvgDe: 0.74 },
      ],
      valuationBand: [
        { period: 'FY21', marketPrice: 480, fairValue: 540 },
        { period: 'FY22', marketPrice: 590, fairValue: 645 },
        { period: 'FY23', marketPrice: 710, fairValue: 760 },
        { period: 'FY24', marketPrice: 795, fairValue: 880 },
        { period: 'FY25E', marketPrice: 848, fairValue: 1085 },
      ],
    },
    quarterly: {
      revenueProfit: [
        { period: 'Q1 FY24', revenue: 465, pat: 54 },
        { period: 'Q2 FY24', revenue: 488, pat: 58 },
        { period: 'Q3 FY24', revenue: 504, pat: 62 },
        { period: 'Q4 FY24', revenue: 528, pat: 68 },
        { period: 'Q1 FY25', revenue: 552, pat: 71 },
        { period: 'Q2 FY25', revenue: 576, pat: 75 },
      ],
      roceVsCoc: [
        { period: 'Q1 FY24', roce: 21.6, coc: 11.7 },
        { period: 'Q2 FY24', roce: 22.1, coc: 11.6 },
        { period: 'Q3 FY24', roce: 22.5, coc: 11.6 },
        { period: 'Q4 FY24', roce: 22.8, coc: 11.6 },
        { period: 'Q1 FY25', roce: 23.4, coc: 11.5 },
        { period: 'Q2 FY25', roce: 23.9, coc: 11.5 },
      ],
      cashFlowVsPat: [
        { period: 'Q1 FY24', ocf: 49, pat: 54 },
        { period: 'Q2 FY24', ocf: 55, pat: 58 },
        { period: 'Q3 FY24', ocf: 59, pat: 62 },
        { period: 'Q4 FY24', ocf: 66, pat: 68 },
        { period: 'Q1 FY25', ocf: 67, pat: 71 },
        { period: 'Q2 FY25', ocf: 72, pat: 75 },
      ],
      debtToEquity: [
        { period: 'Q1 FY24', de: 0.39, sectorAvgDe: 0.78 },
        { period: 'Q2 FY24', de: 0.38, sectorAvgDe: 0.77 },
        { period: 'Q3 FY24', de: 0.36, sectorAvgDe: 0.76 },
        { period: 'Q4 FY24', de: 0.34, sectorAvgDe: 0.76 },
        { period: 'Q1 FY25', de: 0.31, sectorAvgDe: 0.75 },
        { period: 'Q2 FY25', de: 0.29, sectorAvgDe: 0.74 },
      ],
      valuationBand: [
        { period: 'Q1 FY24', marketPrice: 740, fairValue: 820 },
        { period: 'Q2 FY24', marketPrice: 765, fairValue: 850 },
        { period: 'Q3 FY24', marketPrice: 782, fairValue: 885 },
        { period: 'Q4 FY24', marketPrice: 795, fairValue: 920 },
        { period: 'Q1 FY25', marketPrice: 825, fairValue: 1010 },
        { period: 'Q2 FY25', marketPrice: 848, fairValue: 1085 },
      ],
    },
  },
  sankalpAvg: {
    id: 'sankalpAvg',
    name: 'SANKALP Stock-SIP Profile (Illustrative)',
    subtitle: 'Composite Financial Profile · Disciplined Monthly Equity Approach',
    disclaimer:
      'Hypothetical composite profile demonstrating financial screening criteria for SANKALP (not actual returns).',
    annual: {
      revenueProfit: [
        { period: 'FY21', revenue: 3420, pat: 410 },
        { period: 'FY22', revenue: 3980, pat: 495 },
        { period: 'FY23', revenue: 4610, pat: 590 },
        { period: 'FY24', revenue: 5290, pat: 695 },
        { period: 'FY25E', revenue: 6040, pat: 815 },
      ],
      roceVsCoc: [
        { period: 'FY21', roce: 19.2, coc: 10.8 },
        { period: 'FY22', roce: 20.8, coc: 11.0 },
        { period: 'FY23', roce: 22.4, coc: 11.1 },
        { period: 'FY24', roce: 23.6, coc: 11.0 },
        { period: 'FY25E', roce: 24.8, coc: 10.9 },
      ],
      cashFlowVsPat: [
        { period: 'FY21', ocf: 392, pat: 410 },
        { period: 'FY22', ocf: 468, pat: 495 },
        { period: 'FY23', ocf: 562, pat: 590 },
        { period: 'FY24', ocf: 668, pat: 695 },
        { period: 'FY25E', ocf: 785, pat: 815 },
      ],
      debtToEquity: [
        { period: 'FY21', de: 0.28, sectorAvgDe: 0.65 },
        { period: 'FY22', de: 0.24, sectorAvgDe: 0.62 },
        { period: 'FY23', de: 0.21, sectorAvgDe: 0.6 },
        { period: 'FY24', de: 0.18, sectorAvgDe: 0.58 },
        { period: 'FY25E', de: 0.15, sectorAvgDe: 0.57 },
      ],
      valuationBand: [
        { period: 'FY21', marketPrice: 1120, fairValue: 1180 },
        { period: 'FY22', marketPrice: 1295, fairValue: 1360 },
        { period: 'FY23', marketPrice: 1460, fairValue: 1550 },
        { period: 'FY24', marketPrice: 1640, fairValue: 1790 },
        { period: 'FY25E', marketPrice: 1780, fairValue: 1995 },
      ],
    },
    quarterly: {
      revenueProfit: [
        { period: 'Q1 FY24', revenue: 1240, pat: 160 },
        { period: 'Q2 FY24', revenue: 1295, pat: 168 },
        { period: 'Q3 FY24', revenue: 1350, pat: 179 },
        { period: 'Q4 FY24', revenue: 1405, pat: 188 },
        { period: 'Q1 FY25', revenue: 1470, pat: 196 },
        { period: 'Q2 FY25', revenue: 1525, pat: 206 },
      ],
      roceVsCoc: [
        { period: 'Q1 FY24', roce: 22.8, coc: 11.1 },
        { period: 'Q2 FY24', roce: 23.1, coc: 11.0 },
        { period: 'Q3 FY24', roce: 23.4, coc: 11.0 },
        { period: 'Q4 FY24', roce: 23.6, coc: 11.0 },
        { period: 'Q1 FY25', roce: 24.1, coc: 10.9 },
        { period: 'Q2 FY25', roce: 24.5, coc: 10.9 },
      ],
      cashFlowVsPat: [
        { period: 'Q1 FY24', ocf: 152, pat: 160 },
        { period: 'Q2 FY24', ocf: 161, pat: 168 },
        { period: 'Q3 FY24', ocf: 171, pat: 179 },
        { period: 'Q4 FY24', ocf: 184, pat: 188 },
        { period: 'Q1 FY25', ocf: 188, pat: 196 },
        { period: 'Q2 FY25', ocf: 199, pat: 206 },
      ],
      debtToEquity: [
        { period: 'Q1 FY24', de: 0.2, sectorAvgDe: 0.6 },
        { period: 'Q2 FY24', de: 0.19, sectorAvgDe: 0.59 },
        { period: 'Q3 FY24', de: 0.19, sectorAvgDe: 0.58 },
        { period: 'Q4 FY24', de: 0.18, sectorAvgDe: 0.58 },
        { period: 'Q1 FY25', de: 0.17, sectorAvgDe: 0.57 },
        { period: 'Q2 FY25', de: 0.16, sectorAvgDe: 0.57 },
      ],
      valuationBand: [
        { period: 'Q1 FY24', marketPrice: 1510, fairValue: 1620 },
        { period: 'Q2 FY24', marketPrice: 1560, fairValue: 1690 },
        { period: 'Q3 FY24', marketPrice: 1605, fairValue: 1745 },
        { period: 'Q4 FY24', marketPrice: 1640, fairValue: 1790 },
        { period: 'Q1 FY25', marketPrice: 1715, fairValue: 1890 },
        { period: 'Q2 FY25', marketPrice: 1780, fairValue: 1995 },
      ],
    },
  },
  shiftEtf: {
    id: 'shiftEtf',
    name: 'SHIFT ETF Rotation Model (Illustrative)',
    subtitle: 'Illustrative Sector & Multi-Asset ETF Metrics',
    disclaimer:
      'Illustrative model data depicting relative fundamental and valuation context across SHIFT ETF sleeves.',
    annual: {
      revenueProfit: [
        { period: 'FY21', revenue: 100, pat: 14 },
        { period: 'FY22', revenue: 118, pat: 18 },
        { period: 'FY23', revenue: 131, pat: 21 },
        { period: 'FY24', revenue: 148, pat: 25 },
        { period: 'FY25E', revenue: 166, pat: 29 },
      ],
      roceVsCoc: [
        { period: 'FY21', roce: 14.8, coc: 10.5 },
        { period: 'FY22', roce: 16.2, coc: 10.7 },
        { period: 'FY23', roce: 17.5, coc: 10.9 },
        { period: 'FY24', roce: 18.4, coc: 10.8 },
        { period: 'FY25E', roce: 19.1, coc: 10.7 },
      ],
      cashFlowVsPat: [
        { period: 'FY21', ocf: 13, pat: 14 },
        { period: 'FY22', ocf: 17, pat: 18 },
        { period: 'FY23', ocf: 20, pat: 21 },
        { period: 'FY24', ocf: 24, pat: 25 },
        { period: 'FY25E', ocf: 28, pat: 29 },
      ],
      debtToEquity: [
        { period: 'FY21', de: 0.44, sectorAvgDe: 0.55 },
        { period: 'FY22', de: 0.4, sectorAvgDe: 0.53 },
        { period: 'FY23', de: 0.37, sectorAvgDe: 0.51 },
        { period: 'FY24', de: 0.34, sectorAvgDe: 0.49 },
        { period: 'FY25E', de: 0.31, sectorAvgDe: 0.48 },
      ],
      valuationBand: [
        { period: 'FY21', marketPrice: 185, fairValue: 195 },
        { period: 'FY22', marketPrice: 212, fairValue: 224 },
        { period: 'FY23', marketPrice: 238, fairValue: 250 },
        { period: 'FY24', marketPrice: 266, fairValue: 282 },
        { period: 'FY25E', marketPrice: 289, fairValue: 315 },
      ],
    },
    quarterly: {
      revenueProfit: [
        { period: 'Q1 FY24', revenue: 34, pat: 5.8 },
        { period: 'Q2 FY24', revenue: 36, pat: 6.1 },
        { period: 'Q3 FY24', revenue: 38, pat: 6.4 },
        { period: 'Q4 FY24', revenue: 40, pat: 6.7 },
        { period: 'Q1 FY25', revenue: 41, pat: 7.1 },
        { period: 'Q2 FY25', revenue: 43, pat: 7.4 },
      ],
      roceVsCoc: [
        { period: 'Q1 FY24', roce: 17.8, coc: 10.9 },
        { period: 'Q2 FY24', roce: 18.0, coc: 10.8 },
        { period: 'Q3 FY24', roce: 18.2, coc: 10.8 },
        { period: 'Q4 FY24', roce: 18.4, coc: 10.8 },
        { period: 'Q1 FY25', roce: 18.7, coc: 10.7 },
        { period: 'Q2 FY25', roce: 19.0, coc: 10.7 },
      ],
      cashFlowVsPat: [
        { period: 'Q1 FY24', ocf: 5.5, pat: 5.8 },
        { period: 'Q2 FY24', ocf: 5.9, pat: 6.1 },
        { period: 'Q3 FY24', ocf: 6.2, pat: 6.4 },
        { period: 'Q4 FY24', ocf: 6.5, pat: 6.7 },
        { period: 'Q1 FY25', ocf: 6.8, pat: 7.1 },
        { period: 'Q2 FY25', ocf: 7.2, pat: 7.4 },
      ],
      debtToEquity: [
        { period: 'Q1 FY24', de: 0.36, sectorAvgDe: 0.5 },
        { period: 'Q2 FY24', de: 0.35, sectorAvgDe: 0.5 },
        { period: 'Q3 FY24', de: 0.35, sectorAvgDe: 0.49 },
        { period: 'Q4 FY24', de: 0.34, sectorAvgDe: 0.49 },
        { period: 'Q1 FY25', de: 0.33, sectorAvgDe: 0.48 },
        { period: 'Q2 FY25', de: 0.32, sectorAvgDe: 0.48 },
      ],
      valuationBand: [
        { period: 'Q1 FY24', marketPrice: 245, fairValue: 260 },
        { period: 'Q2 FY24', marketPrice: 252, fairValue: 268 },
        { period: 'Q3 FY24', marketPrice: 260, fairValue: 276 },
        { period: 'Q4 FY24', marketPrice: 266, fairValue: 282 },
        { period: 'Q1 FY25', marketPrice: 278, fairValue: 298 },
        { period: 'Q2 FY25', marketPrice: 289, fairValue: 315 },
      ],
    },
  },
};

// ── Three Distinct Research Strategies (SANKALP · EDGE · SHIFT) ──────────────
export interface ResearchService {
  id: 'shift' | 'edge' | 'sankalp';
  number: string;
  name: 'SANKALP' | 'EDGE' | 'SHIFT';
  subHeading?: string;
  shortSummary: string;
  tag: string;
  subtitle: string;
  intendedRoleLabel?: string;
  intendedRole: string;
  riskLevel: string;
  horizon: string;
  deployment: string;
  text: string;
  paragraphs?: string[];
  featuresLabel?: string;
  features: string[];
  coverage: string[];
  stats: { k: string; v: string }[];
  process: { t: string; d: string }[];
}

export const SERVICES: ResearchService[] = [
  {
    id: 'sankalp',
    number: '01',
    name: 'SANKALP',
    shortSummary: 'One stock each month. Selected for long-term compounding.',
    tag: 'Monthly stock recommendation focused on long-term compounding',
    subtitle: 'One carefully researched stock each month backed by fundamentals and valuation discipline',
    intendedRole:
      'Designed for investors who aim to build long-term equity wealth by investing small amounts regularly each month in carefully selected, fundamentally strong stocks.',
    riskLevel: 'Moderate – High',
    horizon: 'Long-term compounding',
    deployment: 'Monthly stock recommendation',
    text: 'SANKALP is a monthly stock recommendation service focused on identifying fundamentally strong businesses with the potential to compound earnings and shareholder wealth over the long term. Each month, we present one carefully researched stock, backed by business fundamentals, growth durability, valuation discipline, and a long-term investment thesis.',
    featuresLabel: 'Key Highlights',
    features: [
      'One fundamentally researched stock recommendation every month',
      'Focus on consistent businesses with sustainable earnings growth',
      'Emphasis on business quality, financial strength, and compounding potential',
      'Valuation-conscious selection with a long-term investment perspective',
    ],
    coverage: ['One Stock Monthly', 'Long-Term Compounding', 'Business Quality', 'Gradual Diversification'],
    stats: [
      { k: 'Monthly', v: 'One Stock' },
      { k: 'Long Term', v: 'Wealth Compounding' },
      { k: 'Diversification', v: 'Gradual Diversification' },
    ],
    process: [
      {
        t: 'Business Research',
        d: 'Evaluate business fundamentals, earnings quality, growth potential, financial strength, and competitive positioning.',
      },
      {
        t: 'Selective Inclusion',
        d: 'Select only businesses that meet our fundamental quality and valuation criteria.',
      },
      {
        t: 'Monthly Stock Selection',
        d: 'Identify and recommend one carefully researched stock each month with potential for long-term wealth creation.',
      },
      {
        t: 'Investment Thesis & Review',
        d: 'Define the investment rationale, key risks, and valuation outlook. Review the thesis as business fundamentals and market conditions evolve.',
      },
    ],
  },
  {
    id: 'edge',
    number: '02',
    name: 'EDGE',
    shortSummary: 'Fundamentals identify the opportunity. Momentum signals the timing.',
    tag: 'Fundamental strength paired with price momentum for tactical equity allocation',
    subtitle: 'Focused portfolio of up to 15 stocks combining business fundamentals with price momentum',
    intendedRoleLabel: 'Investment Role',
    intendedRole:
      'Designed for growth-oriented investors seeking tactical equity allocation through fundamentally researched businesses supported by positive price momentum.',
    riskLevel: 'High',
    horizon: '6 – 12 months',
    deployment: 'Gradual allocation across up to 15 stocks',
    text: 'EDGE combines fundamental research with price momentum to identify businesses demonstrating strong growth potential and improving market recognition.',
    paragraphs: [
      'EDGE combines fundamental research with price momentum to identify businesses demonstrating strong growth potential and improving market recognition.',
      'Fundamental analysis evaluates business quality, earnings growth, financial strength, and valuation. Price momentum helps identify opportunities where market trends support the investment thesis.',
      'The strategy seeks to build a focused portfolio of up to 15 stocks, combining business fundamentals with market strength and disciplined investment decisions.',
    ],
    featuresLabel: 'Our Approach',
    features: [
      'Fundamental Strength — Focus on business quality, earnings growth, and financial health.',
      'Momentum Trigger — Use price momentum to help identify when an opportunity becomes actionable.',
      'Relative Strength — Assess performance against the Nifty 500.',
      'Focused Portfolio — Up to 15 stocks with defined review and exit discipline.',
    ],
    coverage: ['Up to 15 Stocks', 'Nifty 500 Relative Strength', 'Price Momentum + Fundamental', 'Exit Discipline'],
    stats: [
      { k: 'Fundamentum', v: 'Price Momentum + Fundamental' },
      { k: 'Allocation', v: 'Tactical' },
      { k: 'Portfolio', v: 'Up to 15 Stocks' },
    ],
    process: [
      {
        t: 'Market & Momentum Scan',
        d: 'Identify emerging market strength through 52-week highs, multi-year breakouts, trading volumes, and relative strength against the Nifty 500. Assess market risk and potential investment triggers.',
      },
      {
        t: 'Fundamental Validation',
        d: 'Evaluate business soundness, earnings quality, growth outlook, financial strength, and valuation to validate whether market momentum is supported by underlying fundamentals.',
      },
      {
        t: 'Focused Portfolio Allocation',
        d: 'Build a concentrated portfolio of up to 15 fundamentally strong stocks supported by positive price momentum.',
      },
      {
        t: 'Ongoing Review & Exit',
        d: 'Monitor business performance, price momentum, and investment triggers. Reassess holdings and act according to predefined review and exit criteria.',
      },
    ],
  },
  {
    id: 'shift',
    number: '03',
    name: 'SHIFT',
    subHeading: 'Value & Contrarian',
    shortSummary: 'Look beyond market consensus. Identify value where others see uncertainty.',
    tag: 'Data-driven value and contrarian sector allocation through liquid ETFs',
    subtitle: 'Identify undervalued or overlooked sectors and emerging themes through liquid sector ETFs',
    intendedRoleLabel: 'Intended Role',
    intendedRole:
      'Designed for investors seeking diversified, sector-level exposure through a disciplined value and contrarian approach, with lower dependence on individual company outcomes.',
    riskLevel: 'Low – Moderate',
    horizon: 'Sector Rotation',
    deployment: 'Value & Contrarian',
    text: 'SHIFT follows a data-driven value and contrarian approach to identify undervalued or overlooked sectors and emerging market themes. Rather than relying on individual stock selection, the strategy allocates across liquid sector ETFs, seeking opportunities where valuations, market sentiment, and sector fundamentals indicate an attractive risk-reward.',
    featuresLabel: 'Strategy Highlights',
    features: [
      'Value Identification — Identify sectors trading below their potential or historical valuation levels.',
      'Contrarian Perspective — Look beyond prevailing market sentiment to uncover overlooked opportunities.',
      'Sector Rotation — Reallocate exposure as relative value and sector opportunities evolve.',
      'ETF-Based Exposure — Access sectors through liquid Exchange Traded Funds, reducing reliance on individual stock selection.',
    ],
    coverage: ['Value & Contrarian', 'Sector Rotation', 'Liquid ETFs', 'Thematic Allocation'],
    stats: [
      { k: 'Value', v: 'Contrarian Strategy' },
      { k: 'Sector', v: 'Rotation Framework' },
      { k: 'ETFs', v: 'Diversified Vehicle' },
    ],
    process: [
      {
        t: 'Theme Mapping',
        d: 'Map structural and cyclical themes shaping sector performance across the economy.',
      },
      {
        t: 'Value & Sentiment Assessment',
        d: 'Evaluate sectors trading below historical valuation levels and look beyond prevailing consensus to uncover overlooked opportunities.',
      },
      {
        t: 'ETF-Based Allocation',
        d: 'Express sector views through liquid Exchange Traded Funds for diversified, transparent sector exposure.',
      },
      {
        t: 'Dynamic Sector Rotation',
        d: 'Reallocate exposure across sector ETFs as relative value, fundamentals, and market opportunities evolve.',
      },
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    metric: 'Product Type',
    sankalp: 'Stock Recommendation Service',
    edge: 'Model Portfolio',
    shift: 'Model Portfolio',
  },
  {
    metric: 'Primary Focus',
    sankalp:
      'Monthly recommendations of fundamentally strong businesses with long-term compounding potential',
    edge: 'Growth-oriented stocks combining fundamental strength with positive price momentum',
    shift: 'Mapping sectoral themes and identifying opportunities through liquid ETFs',
  },
  {
    metric: 'Investment Approach',
    sankalp: 'Long-Term Fundamental Investing',
    edge: 'Fundamentum: Fundamental Research + Momentum',
    shift: 'Thematic · Value & Contrarian',
  },
  {
    metric: 'Risk Considerations',
    sankalp: 'Direct equity exposure; risks vary by company and valuation',
    edge: 'Focused equity exposure; risks vary with growth expectations and market momentum',
    shift: 'Sector-level ETF exposure; risks vary with sector concentration and market conditions',
  },
  {
    metric: 'Investment Role',
    sankalp: 'Long-term wealth creation through considered monthly stock recommendations',
    edge: 'Tactical equity allocation through a focused stock portfolio',
    shift: 'Thematic sector allocation through ETF-based portfolios',
  },
  {
    metric: 'Portfolio Structure',
    sankalp: 'Individual stock recommendations',
    edge: 'Model portfolio of up to 15 stocks',
    shift: 'Sector-level ETF allocation',
  },
  {
    metric: 'Research & Review',
    sankalp: 'Research reassessment based on business performance, valuation, and relevant developments',
    edge: 'Review of fundamentals, market strength, and investment triggers, as relevant',
    shift: 'Review of sector themes, valuations, relative opportunities, and changing market conditions',
  },
  {
    metric: 'Implementation',
    sankalp: 'Investors evaluate and implement recommendations independently',
    edge: 'Model portfolio research for investors to evaluate and implement independently',
    shift: 'ETF-based model portfolio research for investors to evaluate and implement independently',
  },
];

export type QuizChoiceKey = 'sankalp' | 'edge' | 'shift' | 'combo';

export type QuizMatchId =
  | 'sankalp'
  | 'edge'
  | 'shift'
  | 'sankalp+edge'
  | 'edge+shift'
  | 'sankalp+shift'
  | 'sankalp+edge+shift';

export interface QuizQuestion {
  id: 'goal' | 'approach' | 'usage';
  stepLabel: string;
  question: string;
  options: {
    code: 'A' | 'B' | 'C' | 'D';
    key: QuizChoiceKey;
    label: string;
    detail: string;
  }[];
}

export interface QuizMatchProfile {
  id: QuizMatchId;
  kind: 'single' | 'combination';
  title: string;
  subtitle: string;
  description: string;
  enquiryMandate: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'goal',
    stepLabel: 'Question 1 of 3',
    question: 'What would you primarily like to achieve through this research product?',
    options: [
      {
        code: 'A',
        key: 'sankalp',
        label: 'Build long-term wealth through individual businesses',
        detail:
          'Explore fundamentally strong companies with potential for long-term earnings and wealth compounding.',
      },
      {
        code: 'B',
        key: 'edge',
        label: 'Participate in growth opportunities',
        detail:
          'Identify businesses demonstrating growth potential, supported by fundamental strength and market momentum.',
      },
      {
        code: 'C',
        key: 'shift',
        label: 'Explore sectoral themes and overlooked opportunities',
        detail:
          'Identify value and contrarian opportunities across sectors through ETF-based model portfolios.',
      },
      {
        code: 'D',
        key: 'combo',
        label: 'Build a more diversified research approach',
        detail:
          'Combine different investment styles and market opportunities within my overall portfolio.',
      },
    ],
  },
  {
    id: 'approach',
    stepLabel: 'Question 2 of 3',
    question: 'Which investment approach best reflects your preference?',
    options: [
      {
        code: 'A',
        key: 'sankalp',
        label: 'Fundamental Investing',
        detail:
          'I prefer understanding business quality, financial strength, growth outlook, and valuation.',
      },
      {
        code: 'B',
        key: 'edge',
        label: 'Fundamental + Momentum',
        detail:
          'I prefer fundamentally sound businesses where price momentum supports the investment thesis.',
      },
      {
        code: 'C',
        key: 'shift',
        label: 'Thematic & Contrarian Investing',
        detail:
          'I prefer identifying sectoral themes, overlooked opportunities, and areas where market expectations may be changing.',
      },
      {
        code: 'D',
        key: 'combo',
        label: 'A combination of approaches',
        detail:
          'I prefer combining fundamental stock research, growth-oriented investing, and thematic sector exposure.',
      },
    ],
  },
  {
    id: 'usage',
    stepLabel: 'Question 3 of 3',
    question: 'How would you prefer to use research within your portfolio?',
    options: [
      {
        code: 'A',
        key: 'sankalp',
        label: 'Individual Stock Recommendations',
        detail:
          'I prefer reviewing stock recommendations and deciding independently when and how much to invest.',
      },
      {
        code: 'B',
        key: 'edge',
        label: 'Focused Equity Model Portfolio',
        detail:
          'I prefer a structured research model portfolio focused on selected growth stocks.',
      },
      {
        code: 'C',
        key: 'shift',
        label: 'Thematic ETF Model Portfolio',
        detail:
          'I prefer sector-level exposure through ETFs based on identified themes and research views.',
      },
      {
        code: 'D',
        key: 'combo',
        label: 'Multiple Portfolio Approaches',
        detail:
          'I prefer combining individual stock recommendations with one or more model portfolio strategies.',
      },
    ],
  },
];

export const QUIZ_MATCH_PROFILES: Record<QuizMatchId, QuizMatchProfile> = {
  sankalp: {
    id: 'sankalp',
    kind: 'single',
    title: 'SANKALP',
    subtitle: 'Monthly Stock Recommendation Service',
    description:
      'For investors interested in long-term fundamental stock investing through monthly research recommendations.',
    enquiryMandate: 'SANKALP',
  },
  edge: {
    id: 'edge',
    kind: 'single',
    title: 'EDGE',
    subtitle: 'Fundamentum Model Portfolio',
    description:
      'For investors seeking focused growth-oriented equity exposure combining fundamental research and price momentum.',
    enquiryMandate: 'EDGE',
  },
  shift: {
    id: 'shift',
    kind: 'single',
    title: 'SHIFT',
    subtitle: 'Thematic ETF Model Portfolio',
    description:
      'For investors interested in sectoral themes, value and contrarian opportunities, and ETF-based allocation.',
    enquiryMandate: 'SHIFT',
  },
  'sankalp+edge': {
    id: 'sankalp+edge',
    kind: 'combination',
    title: 'SANKALP + EDGE',
    subtitle: 'Product Combination',
    description:
      'Long-term stock recommendations combined with a focused growth model portfolio.',
    enquiryMandate: 'SANKALP + EDGE',
  },
  'edge+shift': {
    id: 'edge+shift',
    kind: 'combination',
    title: 'EDGE + SHIFT',
    subtitle: 'Product Combination',
    description:
      'Growth-oriented equity exposure combined with thematic sector allocation.',
    enquiryMandate: 'EDGE + SHIFT',
  },
  'sankalp+shift': {
    id: 'sankalp+shift',
    kind: 'combination',
    title: 'SANKALP + SHIFT',
    subtitle: 'Product Combination',
    description:
      'Individual stock research combined with value-oriented thematic ETF exposure.',
    enquiryMandate: 'SANKALP + SHIFT',
  },
  'sankalp+edge+shift': {
    id: 'sankalp+edge+shift',
    kind: 'combination',
    title: 'SANKALP + EDGE + SHIFT',
    subtitle: 'Full Research Suite Combination',
    description:
      'A combination of monthly stock recommendations, focused growth investing, and thematic sector strategies.',
    enquiryMandate: 'SANKALP + EDGE + SHIFT',
  },
};

export const QUIZ_DISCLAIMER =
  'Your result reflects the research approaches that appear closest to your stated preferences. Product combinations are intended to help explore different research styles and do not imply portfolio suitability or a recommended allocation.';

// ── Client Deliverables, Governance Expectations & Onboarding ────────────────
export const DELIVERABLES = [
  {
    number: '01',
    title: 'Research Reports',
    text: 'Research views on selected companies or ETFs, covering FORT-based assessment, investment rationale, key risks, and relevant price levels or review considerations, where applicable.',
  },
  {
    number: '02',
    title: 'Periodic Research Updates',
    text: 'Research reassessments based on quarterly results, material developments, or changes in the investment thesis and relevant financial indicators, as appropriate.',
  },
  {
    number: '03',
    title: 'Research & View Updates',
    text: 'Updates on relevant price levels, investment triggers, or research considerations, wherever considered suitable.',
  },
  {
    number: '04',
    title: 'Market Perspective',
    text: 'Perspectives on market conditions, sector trends, market leadership, and macroeconomic factors relevant to the research coverage.',
  },
  {
    number: '05',
    title: 'Analyst Interaction',
    text: 'Clarifications on published research, methodology, and key risk considerations, subject to availability and applicable policies.',
  },
];

export const EXPECT = {
  can: [
    'Independent research built on a consistent quantitative and qualitative process',
    'Clear documentation of the thesis, valuation context, and downside risks',
    'Defined entry zones, review triggers, and exit conditions stated upfront',
    'Ongoing updates as quarterly results and market signals evolve',
    'Transparent disclosures and a formal SEBI-compliant grievance mechanism',
  ],
  cannot: [
    'Guaranteed, assured, or fixed returns of any kind',
    'Discretionary management of your money, portfolio, or trading account',
    'Placing trades or executing orders on your behalf',
    'Holding your funds, demat securities, or account login credentials',
    'Informal stock tips via unofficial channels or unsolicited messages',
  ],
};

export const ONBOARDING = [
  {
    step: '01',
    title: 'Initial enquiry',
    text: 'Submit an enquiry or contact our desk to discuss products, research scope, and fee structure.',
  },
  {
    step: '02',
    title: 'KYC verification',
    text: 'Complete mandatory KYC verification in accordance with SEBI Research Analyst regulations.',
  },
  {
    step: '03',
    title: 'Terms & agreement',
    text: 'Review the scope of research services, risk disclosures, and client terms before onboarding.',
  },
  {
    step: '04',
    title: 'Official fee payment',
    text: 'Remit the research fee strictly through official, traceable banking channels.',
  },
  {
    step: '05',
    title: 'Research delivery',
    text: 'Receive published reports, quarterly reviews, and updates through verified communication channels.',
  },
];

// ── SEBI Investor Charter & Complaint Disclosures ────────────────────────────
export const INVESTOR_CHARTER = {
  vision: 'Invest with knowledge & safety.',
  mission:
    'Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.',
  businessTransacted: [
    'To publish research report based on the research activities of the Research Analyst (RA).',
    'To provide an independent unbiased view on securities.',
    'To offer unbiased recommendation, disclosing the financial interests in recommended securities.',
    'To provide research recommendations based on analysis of publicly available information and known observations.',
    'To conduct audit annually and ensure disclosures of all conflicts of interest.',
  ],
  dos: [
    'Always deal with SEBI-registered Research Analysts and verify registration on the SEBI website.',
    'Pay research fees only through official banking channels and preserve payment receipts.',
    'Read all disclosures, risk factors, and terms before acting on any research report.',
    'Use SEBI SCORES or SMART ODR if any grievance remains unresolved.',
  ],
  donts: [
    'Do not share demat login credentials, OTPs, or trading account passwords with anyone.',
    'Do not fall for promises of assured, guaranteed, or fixed stock market returns.',
    'Do not transfer funds to personal bank accounts or act on unsolicited social-media tips.',
  ],
};

export const COMPLAINT_MONTHLY = [
  {
    source: 'Directly from Investors',
    pendingStart: 0,
    received: 0,
    resolved: 0,
    totalPending: 0,
    pendingOver3Months: 0,
    avgResolutionDays: '0 days',
  },
  {
    source: 'SEBI (SCORES)',
    pendingStart: 0,
    received: 0,
    resolved: 0,
    totalPending: 0,
    pendingOver3Months: 0,
    avgResolutionDays: '0 days',
  },
  {
    source: 'Other Sources (if any)',
    pendingStart: 0,
    received: 0,
    resolved: 0,
    totalPending: 0,
    pendingOver3Months: 0,
    avgResolutionDays: '0 days',
  },
  {
    source: 'Grand Total',
    pendingStart: 0,
    received: 0,
    resolved: 0,
    totalPending: 0,
    pendingOver3Months: 0,
    avgResolutionDays: '0 days',
  },
];

export const COMPLAINT_ANNUAL = [
  { year: 'FY 2023–24 [EDIT]', carriedForward: 0, received: 0, resolved: 0, pending: 0 },
  { year: 'FY 2024–25 [EDIT]', carriedForward: 0, received: 0, resolved: 0, pending: 0 },
  { year: 'FY 2025–26 (YTD) [EDIT]', carriedForward: 0, received: 0, resolved: 0, pending: 0 },
];

export const GRIEVANCE_TIERS = [
  {
    tier: 'Tier 01',
    title: 'Contact our Grievance Officer',
    text: 'Write directly to our Compliance & Grievance Desk with your client details. Every grievance is logged, acknowledged promptly, and addressed within SEBI timelines.',
    cta: 'View grievance contact',
    href: '#contact',
    external: false,
  },
  {
    tier: 'Tier 02',
    title: 'SEBI SCORES Portal',
    text: "Should a concern remain unresolved to your satisfaction, escalate it formally via SEBI's centralized SCORES redressal portal for tracked closure.",
    cta: 'scores.sebi.gov.in',
    href: 'https://scores.sebi.gov.in',
    external: true,
  },
  {
    tier: 'Tier 03',
    title: 'SMART ODR Portal',
    text: 'For further escalation, investors may initiate online conciliation and arbitration seamlessly through the SEBI-mandated SMART ODR platform.',
    cta: 'smartodr.in',
    href: 'https://smartodr.in',
    external: true,
  },
];

export interface FaqItem {
  category: 'SEBI & Compliance' | 'Products' | 'Process';
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'SEBI & Compliance',
    q: 'Is ARHAM QUANT registered with SEBI?',
    a: 'Yes. ARHAM QUANT operates as a SEBI-registered Research Analyst and is enlisted with BSE. Registration details are published in the Governance & Disclosures ledger. Registration does not guarantee performance or assure returns.',
  },
  {
    category: 'SEBI & Compliance',
    q: 'Does ARHAM QUANT manage funds or execute trades on my behalf?',
    a: 'No. We provide independent research only. Every investment decision and trade execution remains entirely in your control through your own broker and demat account.',
  },
  {
    category: 'SEBI & Compliance',
    q: 'Are returns assured or guaranteed?',
    a: 'No. Investments in the securities market are subject to market risks. Neither quantitative research models nor analyst research eliminates market risk or assures returns.',
  },
  {
    category: 'Products',
    q: 'How do SANKALP, EDGE, and SHIFT differ from one another?',
    a: 'SANKALP follows a disciplined 36-month monthly stock-SIP approach to long-term equity investing. EDGE is a growth-based approach combining market-strength indicators with fundamental checks across up to 15 stocks. SHIFT is an ETF-focused research approach that rotates across sector ETFs as leadership changes.',
  },
  {
    category: 'Process',
    q: 'What is the FORT framework?',
    a: 'FORT is our structured research checklist covering Fundamentals, Outlook, Risk, and Trigger. It combines quantitative metrics with qualitative analyst validation to bring consistency to how opportunities are evaluated—without acting as a mechanical shortcut or guarantee.',
  },
  {
    category: 'Process',
    q: 'How are research reports and updates delivered to clients?',
    a: 'Reports, quarterly updates, and entry/exit notices are delivered strictly through official registered channels—such as email—to the details verified during onboarding.',
  },
  {
    category: 'SEBI & Compliance',
    q: 'How do I escalate a grievance?',
    a: 'Contact our Grievance Officer directly first. If a concern remains unresolved, you may escalate through the SEBI SCORES portal and subsequently through SMART ODR.',
  },
];
