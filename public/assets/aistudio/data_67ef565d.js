// ─────────────────────────────────────────────────────────────
//  All website copy lives here so it can be edited in one place.
//  Items marked [EDIT] are placeholders — replace with real details.
// ─────────────────────────────────────────────────────────────

export const FIRM = {
  brand: 'Arham Quant',
  tagline: 'Research that earns trust',
  email: 'research@example.com', // [EDIT]
  phone: '+91 00000 00000', // [EDIT]
  hours: 'Mon – Fri, 9:30 AM – 6:00 PM IST', // [EDIT]
  registeredName: '[Registered Entity Name]', // [EDIT]
  sebiReg: 'INH000000000', // [EDIT] SEBI Research Analyst registration no.
  bseEnlistment: '0000', // [EDIT] BSE enlistment no.
  office: '[Registered office address, City, State – PIN]', // [EDIT]
  complianceOfficer: '[Name] · compliance@example.com', // [EDIT]
  grievance: '[Name] · grievance@example.com · +91 00000 00000', // [EDIT]
}

export const NAV = [
  { id: 'approach', label: 'Approach' },
  { id: 'services', label: 'Strategies' },
  { id: 'scorecard', label: 'Stock Score' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

// How we research: a data-first pipeline, shown in the "Approach" section.
export const APPROACH = [
  {
    icon: 'filter',
    title: 'Screen',
    text: 'The listed universe is filtered on liquidity, governance red flags and data quality, so we only spend time on investable companies.',
  },
  {
    icon: 'chart',
    title: 'Score',
    text: 'Every company is scored on five measurable factors: quality, growth, valuation, financial strength and momentum.',
  },
  {
    icon: 'report',
    title: 'Research',
    text: 'High scorers get a full analyst review of the business, management and risks before anything reaches a client.',
  },
  {
    icon: 'refresh',
    title: 'Monitor',
    text: 'Scores are refreshed as results and prices change, with pre-defined review and exit rules for every idea.',
  },
]

// The three research products. Each has its own page at #/product/<id>.
export const SERVICES = [
  {
    id: 'sankalp',
    name: 'SANKALP SIP',
    tag: 'Disciplined, research-driven stock investing',
    color: 'green',
    text: 'A research-driven equity strategy that builds long-term wealth through disciplined, monthly investing in a concentrated portfolio of high-conviction stocks.',
    about: [
      'SANKALP SIP is a research-driven equity investment strategy designed to build long-term wealth through disciplined investing in a concentrated portfolio of high-conviction stocks.',
      'The strategy identifies promising businesses by analysing their fundamentals, growth potential and sectoral opportunities. It follows a systematic investment approach with a 36-month commitment, focusing on cost averaging, valuation discipline and selective stock allocation.',
      'One of its key features is capital recycling: partial exits are made when stocks achieve predefined targets, allowing the recovered capital to be deployed into new opportunities while profits remain invested for potential long-term compounding. SANKALP combines a business-owner mindset with rigorous research and portfolio discipline.',
    ],
    features: [
      'Concentrated portfolio of high-conviction stocks',
      'Systematic 36-month investment commitment',
      'Cost averaging with valuation discipline',
      'Capital recycling through partial exits at targets',
    ],
    stats: [
      { k: '36', v: 'Month commitment' },
      { k: 'SIP', v: 'Monthly, cost-averaged' },
      { k: 'Recycle', v: 'Partial exits at targets' },
    ],
    process: [
      { t: 'Business research', d: 'Fundamentals, growth potential and sectoral opportunities are analysed for every company.' },
      { t: 'Selective allocation', d: 'Only high-conviction businesses enter a concentrated portfolio, with valuation discipline.' },
      { t: 'Monthly accumulation', d: 'A systematic SIP over 36 months averages cost across market cycles.' },
      { t: 'Capital recycling', d: 'Partial exits at predefined targets redeploy capital while profits stay invested.' },
    ],
  },
  {
    id: 'edge',
    name: 'EDGE',
    tag: 'Growth identification through technical & fundamental analysis',
    color: 'teal',
    text: 'A growth-oriented strategy that combines market-strength indicators with detailed fundamental evaluation to find companies with strong growth potential.',
    about: [
      'EDGE is a growth-oriented equity investment strategy that combines market indicators with detailed fundamental business evaluation to identify companies with strong growth potential.',
      'Stocks are evaluated on market strength, including 52-week highs, multi-year breakouts, trading volumes and relative performance against the Nifty 500. These indicators are further supported by fundamental analysis covering sales and profit growth, improving profitability, liquidity and reasonable valuations.',
      'EDGE follows a selective portfolio approach with exposure to up to 15 stocks, supported by continuous market assessment, fundamental reviews, gradual allocation and defined exit discipline. Its objective is to identify emerging opportunities while maintaining a structured and disciplined investment process.',
    ],
    features: [
      '52-week highs, multi-year breakouts & volumes',
      'Relative strength vs the Nifty 500',
      'Growth, profitability & valuation checks',
      'Up to 15 stocks with defined exit discipline',
    ],
    stats: [
      { k: '15', v: 'Stocks, maximum' },
      { k: 'Nifty 500', v: 'Relative-strength benchmark' },
      { k: '2-way', v: 'Technical + fundamental' },
    ],
    process: [
      { t: 'Market strength scan', d: '52-week highs, multi-year breakouts, volumes and relative performance against the Nifty 500.' },
      { t: 'Fundamental check', d: 'Sales and profit growth, improving profitability, liquidity and reasonable valuations.' },
      { t: 'Gradual allocation', d: 'A selective portfolio of up to 15 stocks, built step by step.' },
      { t: 'Review & exit', d: 'Continuous market assessment, fundamental reviews and defined exit discipline.' },
    ],
  },
  {
    id: 'alphashift',
    name: 'AlphaShift',
    tag: 'Data-driven sector rotation through ETFs',
    color: 'lime',
    text: 'A data-driven sector rotation strategy that captures changing sector leadership by dynamically reallocating capital across sector ETFs.',
    about: [
      'AlphaShift is a data-driven sector rotation investment strategy designed to capture emerging market trends and changing sector leadership through Exchange Traded Funds (ETFs).',
      'Instead of maintaining exposure to the same sectors throughout the market cycle, AlphaShift identifies sectors showing early signs of strength and dynamically reallocates capital towards them.',
      'By investing through ETFs, the strategy provides diversified exposure to selected sectors while reducing dependence on individual stocks. AlphaShift aims to capture sectoral opportunities through systematic research, disciplined allocation and continuous monitoring of changing market trends.',
    ],
    features: [
      'Spots sectors showing early signs of strength',
      'Diversified exposure through sector ETFs',
      'Lower dependence on individual stocks',
      'Continuous monitoring and dynamic rotation',
    ],
    stats: [
      { k: '4', v: 'Stage process' },
      { k: 'ETF', v: 'Diversified vehicle' },
      { k: 'Dynamic', v: 'Capital rotation' },
    ],
    process: [
      { t: 'Theme mapping', d: 'Emerging market themes and trends are mapped across the economy.' },
      { t: 'Sector leadership ranking', d: 'Sectors are ranked on data to find early signs of strength.' },
      { t: 'ETF-based exposure', d: 'Capital is deployed through sector ETFs for diversified exposure.' },
      { t: 'Dynamic capital rotation', d: 'Allocation shifts as sector leadership changes through the cycle.' },
    ],
  },
]

export const DELIVERABLES = [
  { icon: 'report', title: 'Complete research reports', text: 'Detailed reports with factor scores, investment thesis, key risks, entry zones and exit rules.' },
  { icon: 'refresh', title: 'Quarterly company updates', text: 'Every covered company is reviewed after its quarterly results against the original thesis.' },
  { icon: 'bell', title: 'Entry & exit alerts', text: 'Timely alerts when a stock enters its entry zone or meets a review or exit condition.' },
  { icon: 'chart', title: 'Monthly market outlook', text: 'A monthly view of the market, sectors and macro factors that matter to our coverage.' },
  { icon: 'chat', title: 'Analyst Q&A', text: 'Ask questions about our research and get clarity directly from the analyst team.' },
]

export const EXPECT = {
  can: [
    'Independent, data-driven research with a clear, repeatable process',
    'Clear reasoning behind every idea, including risks and downside',
    'Defined entry zones, review conditions and exit rules',
    'Regular updates as results and conditions change',
    'Transparent communication and a clear grievance process',
  ],
  cannot: [
    'Guaranteed, assured or fixed returns of any kind',
    'Management of your money, portfolio or trading account',
    'Placing trades or executing orders on your behalf',
    'Holding your funds, securities or login credentials',
    'Tips through unofficial channels or unsolicited messages',
  ],
}

export const ONBOARDING = [
  { title: 'Initial contact', text: 'Reach out by email or phone. We explain our services, fees and research process.' },
  { title: 'KYC verification', text: 'Complete KYC as required by SEBI regulations for research analyst clients.' },
  { title: 'Risk profiling & agreement', text: 'We understand your risk profile and you review and accept the client agreement and terms.' },
  { title: 'Secure payment', text: 'Pay the research fee through official, traceable banking channels only.' },
  { title: 'Access research & alerts', text: 'Start receiving research reports, updates and alerts for your chosen service.' },
]

export const FAQS = [
  {
    q: 'Is Arham Quant registered with SEBI?',
    a: 'Yes. We are registered with SEBI as a Research Analyst and enlisted with BSE. Registration numbers are listed in the Contact section. Registration does not guarantee performance or returns.',
  },
  {
    q: 'Do you manage my money or trade on my behalf?',
    a: 'No. We provide research only. All investment decisions and trades are made by you, through your own broker and demat account.',
  },
  {
    q: 'Are returns guaranteed?',
    a: 'No. Investments in the securities market are subject to market risks and returns are never guaranteed. Losses are possible.',
  },
  {
    q: 'Which service is right for me?',
    a: 'SANKALP suits disciplined, long-term monthly investors. EDGE suits investors looking for growth stocks who accept higher risk. AlphaShift suits those who prefer diversified, sector-level exposure through ETFs.',
  },
  {
    q: 'How are reports and alerts delivered?',
    a: 'Through our official registered channels, such as email, to the contact details verified during onboarding.',
  },
  {
    q: 'How do I raise a complaint?',
    a: 'Contact our grievance officer first. If unresolved, escalate on SEBI SCORES and then the SMART ODR portal.',
  },
  {
    q: 'How is the Stock Score calculated?',
    a: 'Each stock is scored from 0 to 100 on five factors (quality, growth, valuation, financial strength and momentum) using reported financials and price data. The overall score is a weighted average. It is a research screen, not a buy or sell recommendation.',
  },
]
