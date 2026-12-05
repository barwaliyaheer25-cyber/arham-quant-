import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Cpu,
  ExternalLink,
  FileCheck2,
  FileText,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  Scale,
  Search,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  COMPLAINT_ANNUAL,
  COMPLAINT_MONTHLY,
  EXPECT,
  FAQS,
  FIRM,
  INVESTOR_CHARTER,
  ONBOARDING,
} from '../data/researchData';
import { DeskTab, NavigateFn } from '../types/navigation';
import {
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  STUDIO_EASE,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface GovernanceDeskPageProps {
  activeTab: DeskTab;
  onChangeTab: (tab: DeskTab) => void;
  onNavigate: NavigateFn;
  preselectedMandate?: string;
  prefilledNotes?: string;
}

const REG_LEDGER = [
  { label: 'Brand / Trade Name', value: FIRM.brand },
  { label: 'Registered Entity Name', value: FIRM.registeredName },
  { label: 'Corporate Identity Number (CIN)', value: FIRM.cin },
  { label: 'SEBI Registration No.', value: FIRM.sebiReg },
  { label: 'SEBI Registration Status', value: FIRM.registrationStatus },
  { label: 'BSE Enlistment No.', value: FIRM.bseEnlistment },
  { label: 'Registered Office', value: FIRM.office },
  { label: 'Research Desk Email', value: FIRM.email },
  { label: 'Telephone / Desk Hours', value: `${FIRM.phone} · ${FIRM.hours}` },
  { label: 'Compliance Officer', value: FIRM.complianceOfficer },
  { label: 'Principal Officer', value: FIRM.principalOfficer },
  { label: 'Grievance Redressal Desk', value: FIRM.grievance },
];

const MITC_CLAUSES = [
  {
    id: 'scope',
    code: '01',
    title: 'Scope of Service',
    summary: 'Independent equity and ETF research only — zero execution or custody.',
    detail:
      'ARHAM QUANT provides purely independent equity and ETF research and recommendations. We do not undertake trade execution, discretionary or non-discretionary portfolio management, fund handling, or custody of client funds, demat accounts, or securities.',
    badgeClass:
      'border-[#BBD4F0] bg-[#EAF1FB] text-[#0A3A6B] dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]',
  },
  {
    id: 'fees',
    code: '02',
    title: 'Fee & Payment Rules',
    summary: 'SEBI-regulated fee structure via traceable banking channels only.',
    detail:
      'Research fees are charged strictly in accordance with SEBI Research Analyst regulations (including applicable statutory fee caps for individual and HUF clients). Payments are accepted solely through official, traceable banking channels (NEFT / IMPS / RTGS / UPI / Cheque) and are never accepted in cash or into personal accounts.',
    badgeClass:
      'border-[#CBE3C8] bg-[#EAF6E8] text-[#2B7A34] dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649]',
  },
  {
    id: 'risk',
    code: '03',
    title: 'Risk & No-Guarantee Clause',
    summary: 'Market investments carry risk; registration does not guarantee returns.',
    detail:
      'Investments in the securities market are subject to market risks, including potential loss of principal. Registration granted by SEBI, enlistment with BSE, and certification from NISM in no way guarantee the performance of the Research Analyst or provide any assurance of returns to investors.',
    badgeClass:
      'border-[#E6D08A]/75 bg-[#FFF6DC] text-[#9A7200] dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]',
  },
  {
    id: 'kyc',
    code: '04',
    title: 'Client Consent & KYC',
    summary: 'Mandatory KYC verification and explicit MITC acceptance before onboarding.',
    detail:
      'Completion of mandatory KYC verification (PAN, identity, and contact verification) and explicit written or electronic consent to the Most Important Terms & Conditions (MITC) and client agreement are required prior to paid onboarding and delivery of research services.',
    badgeClass:
      'border-[#BFE2DE] bg-[#E5F4F2] text-[#0F6E6A] dark:border-[#1A4B4F] dark:bg-[#0C2B30] dark:text-[#5EEAD4]',
  },
] as const;

const INPUT_CLASS =
  'w-full rounded-xl border border-[#C7D9E6] bg-[#F7FAFD] px-4 py-3 font-sans text-sm text-[#0D2236] placeholder:text-[#7A8FA3] transition-colors focus:border-[#0A3A6B] focus:bg-white focus:outline-none dark:border-[#1D4B5E] dark:bg-[#04141F] dark:text-[#F4F9FA] dark:placeholder:text-[#6D8D9B] dark:focus:border-[#F5B800] dark:focus:bg-[#061A26]';

export default function GovernanceDeskPage({
  activeTab,
  onChangeTab,
  onNavigate,
  preselectedMandate,
  prefilledNotes,
}: GovernanceDeskPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [mandate, setMandate] = useState(preselectedMandate || 'SANKALP');
  const [horizon, setHorizon] = useState('3–5 Years');
  const [message, setMessage] = useState(prefilledNotes || '');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ refId: string; summary: string } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [copiedLedgerKey, setCopiedLedgerKey] = useState<string | null>(null);
  const [openMitcIds, setOpenMitcIds] = useState<string[]>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? [MITC_CLAUSES[0].id]
      : MITC_CLAUSES.map((c) => c.id),
  );
  const [mobileExpectTab, setMobileExpectTab] = useState<'can' | 'cannot'>('can');
  const [mobileCharterTab, setMobileCharterTab] = useState<'dos' | 'donts'>('dos');
  const [faqCat, setFaqCat] = useState<'All' | 'SEBI & Compliance' | 'Products' | 'Process'>(
    'All',
  );
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.q ?? null);

  const toggleMitcClause = (id: string) => {
    setOpenMitcIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allMitcOpen = openMitcIds.length === MITC_CLAUSES.length;

  useEffect(() => {
    if (preselectedMandate) setMandate(preselectedMandate);
  }, [preselectedMandate]);

  useEffect(() => {
    if (prefilledNotes) {
      setMessage(prefilledNotes);
      setReceipt(null);
    }
  }, [prefilledNotes]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm that ARHAM QUANT provides independent research only.');
      return;
    }
    setError(null);
    const refId = `AQ-${Date.now().toString().slice(-6)}`;
    const summary = `Ref: ${refId}\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim() || 'Not provided'}\nProduct: ${mandate}\nHorizon: ${horizon}\nNotes: ${message.trim() || 'None'}`;
    setReceipt({ refId, summary });
  };

  const handleCopyLedger = (key: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedLedgerKey(key);
    window.setTimeout(() => setCopiedLedgerKey(null), 1800);
  };

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catOk = faqCat === 'All' || item.category === faqCat;
      const qOk = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [faqCat, faqQuery]);

  const goToDeskTab = (tab: DeskTab) => {
    onChangeTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-[82vh] overflow-x-clip bg-transparent text-[#0D2236] dark:text-[#F4F9FA]">
      {/* ── HERO MASTHEAD ── */}
      <section className="border-b border-[#D8E5F0] bg-white pt-12 pb-10 sm:pt-16 sm:pb-12 dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[50rem]">
            <HeroEntrance delay={0.04}>
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800] dark:max-sm:bg-transparent">
                Client Desk &amp; Statutory Governance
              </span>
            </HeroEntrance>

            <TextReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-heading text-[clamp(1.75rem,5.8vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                Onboarding, SEBI Charter &amp; Disclosures
              </h1>
            </TextReveal>

            <HeroEntrance delay={0.14}>
              <p className="editorial-lead mt-4 max-w-[44rem]">
                Initiate a private research enquiry, verify SEBI &amp; BSE registrations, inspect
                Annexure-B complaint tables, or search institutional FAQs.
              </p>
            </HeroEntrance>
          </div>

          {/* Single-Row Scrollable Tab Rail on Mobile, Pill Row on sm+ */}
          <HeroEntrance delay={0.2} className="mt-6 sm:mt-8">
            <div
              className="arham-glass no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[#D4E2EE] p-1.5 sm:inline-flex sm:w-auto sm:flex-wrap dark:border-[#1B495C]"
              role="tablist"
            >
              {(
                [
                  { id: 'enquire', label: 'Onboarding & Enquiry', icon: Send },
                  { id: 'charter', label: 'SEBI Charter & Ledger', icon: FileCheck2 },
                  { id: 'disclosures', label: 'Disclosures & Grievances', icon: Scale },
                  { id: 'faqs', label: 'Research FAQs', icon: HelpCircle },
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
                    className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-4 font-sans text-xs font-semibold whitespace-nowrap transition-all duration-200 sm:px-5 sm:text-[13px] ${
                      active
                        ? 'bg-[#0A3A6B] text-white shadow-[0_8px_20px_-8px_rgba(10,58,107,0.45)] dark:bg-[#F5B800] dark:text-[#031018]'
                        : 'text-[#355666] hover:bg-[#EAF1FB] hover:text-[#0A3A6B] dark:text-[#B4CCD5] dark:hover:bg-[#0D2B3D] dark:hover:text-white'
                    }`}
                  >
                    <Icon strokeWidth={1.8} className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* ── ACTIVE SUB-VIEW ── */}
      <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
        <AnimatePresence mode="wait">
          {activeTab === 'enquire' && (
            <motion.div
              key="enquire"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="space-y-12"
            >
              {/* SEBI Client Onboarding */}
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
                  <span className="inline-flex items-center rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649] dark:max-sm:bg-transparent">
                    SEBI Client Onboarding
                  </span>
                </div>

                {/* Mobile Clean Borderless Numbered Stepper (< md) */}
                <ol className="divide-y divide-[#E2ECF4] border-y border-[#E2ECF4] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]">
                  {ONBOARDING.map((item) => (
                    <li key={item.step} className="flex items-start gap-4 py-4">
                      <span className="mt-0.5 w-6 shrink-0 font-mono text-xs font-bold text-[#9A7200] tabular-nums dark:text-[#F5B800]">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-heading text-[15px] font-bold text-[#0A3A6B] dark:text-[#F4F9FA]">
                          {item.title}
                        </h2>
                        <p className="mt-1 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Desktop / Tablet Five Onboarding Cards (md+) */}
                <div className="hidden items-stretch gap-4 md:grid md:grid-cols-2 lg:grid-cols-5">
                  {ONBOARDING.map((item, idx) => (
                    <ScrollReveal key={item.step} delay={idx * 0.05} className="h-full">
                      <SpotlightCard className="arham-glass flex h-full flex-col rounded-2xl border border-[#D4E2EE] p-5 sm:p-6 dark:border-[#1B495C]">
                        <h2 className="font-heading text-base font-bold text-[#0A3A6B] dark:text-[#F4F9FA]">
                          {item.title}
                        </h2>
                        <p className="mt-2 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                          {item.text}
                        </p>
                      </SpotlightCard>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              {/* Enquiry Form + Contact Sidebar */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-3xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:p-9 lg:col-span-7 dark:border-[#1B495C] dark:bg-[#071D2B]/95 dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.72)]">
                  <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                    Direct Research Desk
                  </span>
                  <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-white">
                    Private Research Enquiry
                  </h2>
                  <p className="mt-2 font-prose text-sm leading-relaxed text-[#557585] dark:text-[#9BB8C4]">
                    Request product documentation, fee structure, or an analyst consultation.
                  </p>

                  {receipt ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 rounded-2xl border border-[#3E9B45]/35 bg-[#EAF6E8]/85 p-6 dark:border-[#7CD649]/35 dark:bg-[#0D281B]/85"
                    >
                      <div className="flex items-center gap-2.5 text-[#2B7A34] dark:text-[#7CD649]">
                        <CheckCircle2 strokeWidth={1.8} className="h-5 w-5 shrink-0" />
                        <h3 className="font-heading text-lg font-bold text-[#0D2236] dark:text-white">
                          Reference Generated · {receipt.refId}
                        </h3>
                      </div>
                      <pre className="mt-4 overflow-x-auto rounded-xl border border-[#D4E2EE] bg-white p-4 font-mono text-xs leading-relaxed text-[#0D2236] dark:border-[#1B495C] dark:bg-[#04141F] dark:text-[#D5E6EC]">
                        {receipt.summary}
                      </pre>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <NovaButton
                          label={copiedSummary ? 'Copied' : 'Copy Summary'}
                          variant="primary"
                          size="sm"
                          icon={
                            copiedSummary ? (
                              <Check strokeWidth={1.8} className="h-3.5 w-3.5" />
                            ) : (
                              <Copy strokeWidth={1.8} className="h-3.5 w-3.5" />
                            )
                          }
                          onClick={() => {
                            navigator.clipboard?.writeText(receipt.summary).catch(() => {});
                            setCopiedSummary(true);
                            window.setTimeout(() => setCopiedSummary(false), 1800);
                          }}
                        />
                        <a
                          href={`mailto:${FIRM.email}?subject=${encodeURIComponent(
                            `ARHAM QUANT Enquiry (${receipt.refId}) - ${mandate}`,
                          )}&body=${encodeURIComponent(receipt.summary)}`}
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#C6D8E6] bg-white px-4 font-sans text-xs font-semibold text-[#0A3A6B] transition-colors hover:border-[#0A3A6B] dark:border-[#1E4F63] dark:bg-[#061A26] dark:text-[#F4F9FA] dark:hover:border-[#F5B800]"
                        >
                          <Mail strokeWidth={1.8} className="h-4 w-4" />
                          Open Email Client
                        </a>
                        <button
                          type="button"
                          onClick={() => setReceipt(null)}
                          className="cursor-pointer font-sans text-xs font-semibold text-[#557585] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white"
                        >
                          Submit Another
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="desk-name"
                            className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="desk-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Siddharth Mehta"
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="desk-email"
                            className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                          >
                            Email Address *
                          </label>
                          <input
                            id="desk-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="desk-phone"
                            className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                          >
                            Phone
                          </label>
                          <input
                            id="desk-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="desk-mandate"
                            className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                          >
                            Product
                          </label>
                          <select
                            id="desk-mandate"
                            value={mandate}
                            onChange={(e) => setMandate(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="SANKALP">SANKALP (Stock-SIP)</option>
                            <option value="EDGE">EDGE (Growth)</option>
                            <option value="SHIFT">SHIFT (ETF Rotation)</option>
                            <option value="General Consultation">General Consultation</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="desk-horizon"
                            className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                          >
                            Horizon
                          </label>
                          <select
                            id="desk-horizon"
                            value={horizon}
                            onChange={(e) => setHorizon(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="1–3 Years">1–3 Years</option>
                            <option value="3–5 Years">3–5 Years</option>
                            <option value="5+ Years">5+ Years</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="desk-msg"
                          className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                        >
                          Notes / Questions
                        </label>
                        <textarea
                          id="desk-msg"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your research questions or fee schedule request..."
                          className={`${INPUT_CLASS} resize-y`}
                        />
                      </div>

                      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#557585] dark:text-[#9BB8C4]">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded accent-[#2B7A34]"
                        />
                        <span>
                          I acknowledge that ARHAM QUANT provides independent SEBI-registered
                          research with zero fund custody and no guaranteed returns.
                        </span>
                      </label>

                      {error && (
                        <p className="text-xs font-semibold text-[#CF4339] dark:text-[#F87171]">
                          {error}
                        </p>
                      )}

                      <NovaButton
                        type="submit"
                        label="Generate Enquiry Reference"
                        variant="primary"
                        size="md"
                        icon={<Send strokeWidth={1.8} className="h-4 w-4" />}
                        className="w-full sm:w-auto"
                      />
                    </form>
                  )}
                </div>

                {/* Direct Desk Sidebar */}
                <aside className="space-y-6 lg:col-span-5">
                  <div className="rounded-3xl border border-[#0A3A6B]/20 bg-[#072C4C] p-7 text-white shadow-[0_22px_50px_-24px_rgba(4,47,71,0.5)] sm:p-8 dark:border-[#1E4F66]">
                    <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#F5C533] uppercase">
                      Direct Desk Contact
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-extrabold text-white">
                      {FIRM.brand} Research Desk
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-[#A9CF38]">
                      SEBI RA: {FIRM.sebiReg}
                    </p>
                    <div className="mt-6 space-y-4 text-sm text-[#D4E4EF]">
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <Mail strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <a
                          href={`mailto:${FIRM.email}`}
                          className="pt-1.5 break-all transition-colors hover:text-white hover:underline"
                        >
                          {FIRM.email}
                        </a>
                      </p>
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <Phone strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <span className="pt-1.5">
                          <a
                            href={`tel:${FIRM.phone.replace(/\s+/g, '')}`}
                            className="transition-colors hover:text-white hover:underline"
                          >
                            {FIRM.phone}
                          </a>{' '}
                          · {FIRM.hours}
                        </span>
                      </p>
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <MapPin strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <span className="pt-1 leading-relaxed">
                          <strong className="block font-semibold text-white">
                            {FIRM.registeredName}
                          </strong>
                          {FIRM.office}
                          <span className="mt-1 block font-mono text-[11px] text-[#9EC0D6]">
                            CIN: {FIRM.cin}
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 sm:p-7 dark:border-[#1B495C]">
                    <span className="inline-flex items-center rounded-full border border-[#F5CACA] bg-[#FEF2F2] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#B91C1C] uppercase dark:border-[#5C242B] dark:bg-[#2A1216] dark:text-[#FCA5A5]">
                      Regulatory Boundaries
                    </span>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#2A3D4F] dark:text-[#C3D8E0]">
                      {EXPECT.cannot.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <XCircle
                            strokeWidth={1.8}
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#CF4339] dark:text-[#F87171]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>

              {/* Complete Expectations Comparison */}
              <ScrollReveal>
                <div className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:p-0 max-sm:shadow-none sm:p-9 dark:border-[#1B495C]">
                  <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800] dark:max-sm:bg-transparent">
                    Transparent Research Boundaries
                  </span>
                  <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-white">
                    What you can expect — and what we never offer
                  </h2>

                  {/* Mobile Focused 2-Tab Toggle (< md) */}
                  <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#D4E2EE] bg-white p-1 md:hidden dark:border-[#1B495C] dark:bg-[#071D2B]">
                    <button
                      type="button"
                      onClick={() => setMobileExpectTab('can')}
                      className={`min-h-[42px] cursor-pointer rounded-xl px-2 py-2 font-sans text-xs font-bold transition-colors ${
                        mobileExpectTab === 'can'
                          ? 'bg-[#2B7A34] text-white dark:bg-[#7CD649] dark:text-[#031018]'
                          : 'text-[#466275] dark:text-[#9BB8C4]'
                      }`}
                    >
                      What You Expect
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileExpectTab('cannot')}
                      className={`min-h-[42px] cursor-pointer rounded-xl px-2 py-2 font-sans text-xs font-bold transition-colors ${
                        mobileExpectTab === 'cannot'
                          ? 'bg-[#B91C1C] text-white dark:bg-[#F87171] dark:text-[#031018]'
                          : 'text-[#466275] dark:text-[#9BB8C4]'
                      }`}
                    >
                      Never Offered
                    </button>
                  </div>

                  <div className="mt-5 grid gap-6 md:mt-7 lg:grid-cols-2">
                    <div
                      className={`rounded-2xl border border-[#C4E1C1] bg-[#EAF6E8]/75 p-6 sm:p-7 dark:border-[#1E4A32] dark:bg-[#0C2419]/80 ${
                        mobileExpectTab === 'can' ? 'block' : 'hidden md:block'
                      }`}
                    >
                      <p className="font-mono text-xs font-bold tracking-[0.1em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                        What You Can Expect
                      </p>
                      <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#2A3D4F] dark:text-[#D5E6EC]">
                        {EXPECT.can.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2
                              strokeWidth={1.8}
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7A34] dark:text-[#7CD649]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`rounded-2xl border border-[#F3CACA] bg-[#FEF2F2]/80 p-6 sm:p-7 dark:border-[#5C242B] dark:bg-[#261115]/80 ${
                        mobileExpectTab === 'cannot' ? 'block' : 'hidden md:block'
                      }`}
                    >
                      <p className="font-mono text-xs font-bold tracking-[0.1em] text-[#B91C1C] uppercase dark:text-[#FCA5A5]">
                        What We Do Not Offer
                      </p>
                      <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#2A3D4F] dark:text-[#D5E6EC]">
                        {EXPECT.cannot.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <XCircle
                              strokeWidth={1.8}
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#CF4339] dark:text-[#F87171]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </motion.div>
          )}

          {activeTab === 'charter' && (
            <motion.div
              key="charter"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="space-y-8"
            >
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="arham-glass space-y-6 rounded-3xl border border-[#D4E2EE] p-6 sm:p-9 lg:col-span-7 dark:border-[#1B495C]">
                  <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                    SEBI Annexure-A · Investor Charter
                  </span>
                  <h2 className="font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-white">
                    Vision: {INVESTOR_CHARTER.vision}
                  </h2>
                  <p className="editorial-body">{INVESTOR_CHARTER.mission}</p>

                  <div className="border-t border-[#DCE6F0] pt-6 dark:border-[#173D4F]">
                    <h3 className="font-heading text-base font-bold text-[#0A3A6B] dark:text-white">
                      Business Transacted by the Research Analyst
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#2A3D4F] dark:text-[#C3D8E0]">
                      {INVESTOR_CHARTER.businessTransacted.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            strokeWidth={1.8}
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7A34] dark:text-[#7CD649]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile Toggle for Investor Do's / Don'ts (< sm) */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#D4E2EE] bg-[#F7FAFD] p-1 sm:hidden dark:border-[#173D4F] dark:bg-[#051622]">
                    <button
                      type="button"
                      onClick={() => setMobileCharterTab('dos')}
                      className={`min-h-[40px] cursor-pointer rounded-lg px-2 py-1.5 font-sans text-xs font-bold transition-colors ${
                        mobileCharterTab === 'dos'
                          ? 'bg-[#2B7A34] text-white dark:bg-[#7CD649] dark:text-[#031018]'
                          : 'text-[#466275] dark:text-[#9BB8C4]'
                      }`}
                    >
                      Investor Do&apos;s
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileCharterTab('donts')}
                      className={`min-h-[40px] cursor-pointer rounded-lg px-2 py-1.5 font-sans text-xs font-bold transition-colors ${
                        mobileCharterTab === 'donts'
                          ? 'bg-[#B91C1C] text-white dark:bg-[#F87171] dark:text-[#031018]'
                          : 'text-[#466275] dark:text-[#9BB8C4]'
                      }`}
                    >
                      Investor Don&apos;ts
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div
                      className={`rounded-2xl border border-[#C4E1C1] bg-[#EAF6E8]/75 p-5 dark:border-[#1E4A32] dark:bg-[#0C2419]/80 ${
                        mobileCharterTab === 'dos' ? 'block' : 'hidden sm:block'
                      }`}
                    >
                      <h4 className="font-mono text-xs font-bold tracking-[0.08em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                        Investor Do&apos;s
                      </h4>
                      <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#2A3D4F] dark:text-[#D5E6EC]">
                        {INVESTOR_CHARTER.dos.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2
                              strokeWidth={1.8}
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2B7A34] dark:text-[#7CD649]"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`rounded-2xl border border-[#F3CACA] bg-[#FEF2F2]/80 p-5 dark:border-[#5C242B] dark:bg-[#261115]/80 ${
                        mobileCharterTab === 'donts' ? 'block' : 'hidden sm:block'
                      }`}
                    >
                      <h4 className="font-mono text-xs font-bold tracking-[0.08em] text-[#B91C1C] uppercase dark:text-[#FCA5A5]">
                        Investor Don&apos;ts
                      </h4>
                      <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#2A3D4F] dark:text-[#D5E6EC]">
                        {INVESTOR_CHARTER.donts.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <XCircle
                              strokeWidth={1.8}
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CF4339] dark:text-[#F87171]"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D4E2EE] bg-white/95 p-5 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:rounded-3xl sm:p-8 lg:col-span-5 dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                  <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                    Statutory Identification
                  </span>
                  <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] dark:text-white">
                    Copyable Regulatory Ledger
                  </h2>
                  <dl className="mt-6 divide-y divide-[#E2ECF4] dark:divide-[#173D4F]">
                    {REG_LEDGER.map((item) => {
                      const copied = copiedLedgerKey === item.label;
                      return (
                        <div
                          key={item.label}
                          className="flex items-start justify-between gap-3 py-3.5"
                        >
                          <div className="min-w-0">
                            <dt className="font-mono text-[11px] font-semibold text-[#62748A] dark:text-[#8EAAB7]">
                              {item.label}
                            </dt>
                            <dd className="mt-0.5 break-words font-sans text-[13.5px] font-bold leading-snug text-[#0D2236] sm:text-sm dark:text-[#F4F9FA]">
                              {item.value}
                            </dd>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyLedger(item.label, item.value)}
                            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#C6D8E6] bg-[#F7FAFD] px-3 font-sans text-xs font-semibold text-[#355666] transition-colors hover:border-[#2B7A34] hover:text-[#2B7A34] dark:border-[#1E4F63] dark:bg-[#04141F] dark:text-[#B4CCD5] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]"
                          >
                            {copied ? (
                              <>
                                <Check
                                  strokeWidth={1.8}
                                  className="h-3.5 w-3.5 text-[#2B7A34] dark:text-[#7CD649]"
                                />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy strokeWidth={1.8} className="h-3.5 w-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              {/* ── MOST IMPORTANT TERMS & CONDITIONS (MITC) ACCORDION CARD ── */}
              <div className="rounded-3xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:p-9 dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                <div className="flex flex-col gap-4 border-b border-[#E2ECF4] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-[#173D4F]">
                  <div className="max-w-[46rem]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649]">
                      <FileText strokeWidth={1.8} className="h-3.5 w-3.5" />
                      SEBI Mandatory Client Terms · MITC
                    </span>
                    <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-white">
                      Most Important Terms &amp; Conditions (MITC)
                    </h2>
                    <p className="mt-2 font-prose text-sm leading-relaxed text-[#557585] dark:text-[#9BB8C4]">
                      Mandatory terms governing independent Research Analyst services, statutory
                      fee compliance, market risk acknowledgement, and KYC onboarding.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenMitcIds(allMitcOpen ? [] : MITC_CLAUSES.map((clause) => clause.id))
                    }
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#C6D8E6] bg-[#F7FAFD] px-4 font-sans text-xs font-semibold text-[#0A3A6B] transition-colors hover:border-[#0A3A6B] sm:self-auto dark:border-[#1E4F63] dark:bg-[#04141F] dark:text-[#D5E6EC] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]"
                  >
                    {allMitcOpen ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {MITC_CLAUSES.map((clause) => {
                    const isOpen = openMitcIds.includes(clause.id);
                    return (
                      <div
                        key={clause.id}
                        className="rounded-2xl border border-[#DCE6F0] bg-[#F7FAFD]/80 transition-colors dark:border-[#173D4F] dark:bg-[#051622]/80"
                      >
                        <button
                          type="button"
                          onClick={() => toggleMitcClause(clause.id)}
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left"
                        >
                          <div className="min-w-0">
                            <h3 className="font-heading text-base font-extrabold text-[#0A3A6B] sm:text-[1.05rem] dark:text-white">
                              {clause.title}
                            </h3>
                            <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#557585] dark:text-[#9BB8C4]">
                              {clause.summary}
                            </p>
                          </div>
                          <ChevronDown
                            strokeWidth={1.8}
                            className={`mt-1 h-4 w-4 shrink-0 text-[#557585] transition-transform duration-200 dark:text-[#9BB8C4] ${
                              isOpen ? 'rotate-180 text-[#0A3A6B] dark:text-[#F5B800]' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: STUDIO_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-[#E2ECF4] px-5 pt-3.5 pb-5 dark:border-[#163B4D]">
                                <p className="font-prose text-[13.5px] leading-[1.75] text-[#2A3D4F] dark:text-[#C7DCE5]">
                                  {clause.detail}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'disclosures' && (
            <motion.div
              key="disclosures"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="space-y-8"
            >
              {/* ── AI & QUANTITATIVE TOOL USAGE + STANDARD CONFLICT OF INTEREST DISCLOSURES ── */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* AI & Quantitative Tool Usage Disclosure */}
                <div className="rounded-3xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:p-8 dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                    <Cpu strokeWidth={1.8} className="h-3.5 w-3.5" />
                    SEBI RA · Technology &amp; Tool Disclosure
                  </span>
                  <h2 className="mt-3.5 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    AI &amp; Quantitative Tool Usage Disclosure
                  </h2>

                  <div className="mt-5 space-y-5 sm:space-y-4">
                    <div className="rounded-2xl border border-[#D4E3F3] bg-[#F4F8FD] p-5 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 dark:border-[#173E56] dark:bg-[#0B2233]/85 dark:max-sm:bg-transparent">
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                        Proprietary Quantitative Research Models &amp; Human Validation
                      </p>
                      <p className="mt-2 font-prose text-[13.5px] leading-[1.75] text-[#2A3D4F] dark:text-[#C7DCE5]">
                        ARHAM QUANT utilizes proprietary quantitative research models and
                        data-processing tools to evaluate and rank equities and ETFs across
                        fundamental, valuation, risk, and market-signal parameters, paired with
                        structured human analyst validation.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#DCEAD9] bg-[#F5FAF4] p-5 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 dark:border-[#19402B] dark:bg-[#0B231A]/85 dark:max-sm:bg-transparent">
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                        Scope, Oversight &amp; Data Confidentiality
                      </p>
                      <p className="mt-2 font-prose text-[13.5px] leading-[1.75] text-[#2A3D4F] dark:text-[#C7DCE5]">
                        Automated and AI-assisted tools are used strictly for data aggregation and
                        quantitative scoring. All final research views and recommendations remain
                        subject to market risk and dedicated human analyst oversight, with full
                        client and research data confidentiality maintained at all times.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Standard Conflict of Interest Disclosure */}
                <div className="rounded-3xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:p-8 dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                    <ShieldCheck strokeWidth={1.8} className="h-3.5 w-3.5" />
                    SEBI RA · Standard Disclosures
                  </span>
                  <h2 className="mt-3.5 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Standard Conflict of Interest Disclosure
                  </h2>

                  <div className="mt-5 space-y-5 sm:space-y-4">
                    <div className="rounded-2xl border border-[#E7D49A] bg-[#FFF6DC]/65 p-5 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 dark:border-[#4A3B14] dark:bg-[#241E0E]/80 dark:max-sm:bg-transparent">
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                        Ownership &amp; Holdings
                      </p>
                      <p className="mt-2 font-prose text-[13.5px] leading-[1.75] text-[#2A3D4F] dark:text-[#C7DCE5]">
                        The Research Analyst, registered entity, or its associates may or may not
                        hold financial interests or positions in covered securities. Specific
                        report-level ownership and financial-interest disclosures are stated
                        prominently in every published research report in accordance with SEBI RA
                        regulations.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D4E2EE] bg-[#F7FAFD] p-5 max-sm:rounded-none max-sm:border-0 max-sm:border-t max-sm:bg-transparent max-sm:px-0 max-sm:pt-4 max-sm:pb-0 dark:border-[#173D4F] dark:bg-[#051622]/85 dark:max-sm:bg-transparent">
                      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                        Compensation &amp; Editorial Independence
                      </p>
                      <p className="mt-2 font-prose text-[13.5px] leading-[1.75] text-[#2A3D4F] dark:text-[#C7DCE5]">
                        ARHAM QUANT confirms that it has received no compensation from any subject
                        company covered in its research over the past 12 months, maintains no
                        investment banking, merchant banking, or brokerage distribution
                        relationship with subject companies, and operates with complete editorial
                        independence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Disclosure Table */}
              <div className="overflow-hidden rounded-3xl border border-[#D4E2EE] bg-white/95 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                <div className="border-b border-[#E2ECF4] p-5 sm:p-8 dark:border-[#173D4F]">
                  <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                    SEBI Annexure-B · Monthly Disclosure
                  </span>
                  <h2 className="mt-3 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Monthly Investor Complaint Status [EDIT Month/Year]
                  </h2>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#62748A] md:hidden dark:text-[#8EAAB7]">
                    Swipe horizontally to view all columns →
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE6F0] bg-[#EAF1FB]/75 font-mono text-[11px] font-bold text-[#466275] uppercase dark:border-[#173D4F] dark:bg-[#0A2538] dark:text-[#9BB8C4]">
                        <th className="px-6 py-4">Received From</th>
                        <th className="px-4 py-4 text-right">Pending Start</th>
                        <th className="px-4 py-4 text-right">Received</th>
                        <th className="px-4 py-4 text-right">Resolved</th>
                        <th className="px-4 py-4 text-right">Pending</th>
                        <th className="px-4 py-4 text-right">&gt;3 Months</th>
                        <th className="px-6 py-4 text-right">Avg Days</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECF4] font-mono tabular-nums dark:divide-[#163B4D]">
                      {COMPLAINT_MONTHLY.map((row) => (
                        <tr
                          key={row.source}
                          className={
                            row.source === 'Grand Total'
                              ? 'bg-[#EAF1FB]/55 font-bold dark:bg-[#0B273A]/70'
                              : 'hover:bg-[#F7FAFD] dark:hover:bg-[#092333]/60'
                          }
                        >
                          <td className="px-6 py-4 font-sans font-semibold text-[#0D2236] dark:text-white">
                            {row.source}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.pendingStart}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.received}
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-[#2B7A34] dark:text-[#7CD649]">
                            {row.resolved}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.totalPending}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.pendingOver3Months}
                          </td>
                          <td className="px-6 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.avgResolutionDays}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Annual Disposal Table */}
              <div className="arham-glass overflow-hidden rounded-3xl border border-[#D4E2EE] dark:border-[#1B495C]">
                <div className="border-b border-[#E2ECF4] p-5 sm:p-8 dark:border-[#173D4F]">
                  <h2 className="font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Annual Disposal of Investor Complaints
                  </h2>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#62748A] md:hidden dark:text-[#8EAAB7]">
                    Swipe horizontally to view all columns →
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE6F0] bg-[#EAF1FB]/75 font-mono text-[11px] font-bold text-[#466275] uppercase dark:border-[#173D4F] dark:bg-[#0A2538] dark:text-[#9BB8C4]">
                        <th className="px-6 py-4">Financial Year</th>
                        <th className="px-4 py-4 text-right">Carried Forward</th>
                        <th className="px-4 py-4 text-right">Received</th>
                        <th className="px-4 py-4 text-right">Resolved</th>
                        <th className="px-6 py-4 text-right">Pending</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECF4] font-mono tabular-nums dark:divide-[#163B4D]">
                      {COMPLAINT_ANNUAL.map((row) => (
                        <tr
                          key={row.year}
                          className="hover:bg-[#F7FAFD] dark:hover:bg-[#092333]/60"
                        >
                          <td className="px-6 py-4 font-sans font-semibold text-[#0D2236] dark:text-white">
                            {row.year}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.carriedForward}
                          </td>
                          <td className="px-4 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.received}
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-[#2B7A34] dark:text-[#7CD649]">
                            {row.resolved}
                          </td>
                          <td className="px-6 py-4 text-right text-[#355666] dark:text-[#C3D8E0]">
                            {row.pending}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ── 3-TIER ESCALATION MATRIX & REDRESSAL DETAILS (SCORES 2.0 & SMARTODR) ── */}
              <div className="space-y-6">
                <div className="max-w-[46rem]">
                  <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                    Grievance Redressal · Escalation Matrix
                  </span>
                  <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-[1.85rem] dark:text-white">
                    Escalation Matrix &amp; Redressal Details (SCORES 2.0 &amp; SmartODR)
                  </h2>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {/* Level 1 — Internal Grievance / Compliance Officer */}
                  <SpotlightCard className="arham-glass flex flex-col justify-between rounded-3xl border border-[#D4E2EE] p-7 dark:border-[#1B495C]">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#2B7A34] uppercase dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649]">
                        Internal Redressal
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-extrabold text-[#0A3A6B] dark:text-white">
                        Internal Grievance / Compliance Officer
                      </h3>
                      <p className="mt-2 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                        Submit your grievance directly to our designated Compliance &amp; Grievance
                        Officer for tracked internal review.
                      </p>

                      <dl className="mt-4 space-y-2.5 rounded-2xl border border-[#DCE6F0] bg-[#F7FAFD] p-4 text-xs dark:border-[#173D4F] dark:bg-[#051622]/85">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                          <dt className="font-mono text-[10.5px] font-semibold text-[#62748A] sm:text-xs dark:text-[#8EAAB7]">
                            Officer
                          </dt>
                          <dd className="font-sans font-bold text-[#0D2236] sm:text-right dark:text-[#F4F9FA]">
                            [Compliance Officer Name]
                          </dd>
                        </div>
                        <div className="flex flex-col gap-0.5 border-t border-[#E6EFF5] pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 dark:border-[#143748]">
                          <dt className="font-mono text-[10.5px] font-semibold text-[#62748A] sm:text-xs dark:text-[#8EAAB7]">
                            Compliance Email
                          </dt>
                          <dd className="font-mono font-semibold text-[#0A3A6B] sm:text-right dark:text-[#8CC4FF]">
                            <a
                              href={`mailto:${FIRM.complianceEmail}`}
                              className="break-all hover:underline"
                            >
                              {FIRM.complianceEmail}
                            </a>
                          </dd>
                        </div>
                        <div className="flex flex-col gap-0.5 border-t border-[#E6EFF5] pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 dark:border-[#143748]">
                          <dt className="font-mono text-[10.5px] font-semibold text-[#62748A] sm:text-xs dark:text-[#8EAAB7]">
                            Principal Officer
                          </dt>
                          <dd className="font-mono font-semibold text-[#0A3A6B] sm:text-right dark:text-[#8CC4FF]">
                            <a
                              href={`mailto:${FIRM.principalOfficerEmail}`}
                              className="break-all hover:underline"
                            >
                              {FIRM.principalOfficerEmail}
                            </a>
                          </dd>
                        </div>
                        <div className="flex flex-col gap-0.5 border-t border-[#E6EFF5] pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 dark:border-[#143748]">
                          <dt className="font-mono text-[10.5px] font-semibold text-[#62748A] sm:text-xs dark:text-[#8EAAB7]">
                            Phone
                          </dt>
                          <dd className="font-mono font-semibold text-[#0D2236] sm:text-right dark:text-[#F4F9FA]">
                            <a
                              href={`tel:${FIRM.phone.replace(/\s+/g, '')}`}
                              className="hover:underline"
                            >
                              {FIRM.phone}
                            </a>
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-[#CBE3C8] bg-[#EAF6E8]/75 px-3.5 py-2 font-mono text-[11px] font-bold text-[#2B7A34] dark:border-[#214D34] dark:bg-[#102B1D]/80 dark:text-[#7CD649]">
                        <Clock strokeWidth={1.8} className="h-3.5 w-3.5 shrink-0" />
                        Standard resolution timeline: 21 calendar days
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E2ECF4] pt-4 dark:border-[#173D4F]">
                      <button
                        type="button"
                        onClick={() => onChangeTab('enquire')}
                        className="cursor-pointer font-sans text-sm font-bold text-[#2B7A34] hover:underline dark:text-[#F5B800]"
                      >
                        Open Enquiry Desk →
                      </button>
                    </div>
                  </SpotlightCard>

                  {/* Level 2 — SEBI SCORES 2.0 Portal */}
                  <SpotlightCard className="arham-glass flex flex-col justify-between rounded-3xl border border-[#D4E2EE] p-7 dark:border-[#1B495C]">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                        SEBI SCORES 2.0
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-extrabold text-[#0A3A6B] dark:text-white">
                        SEBI SCORES 2.0 Portal
                      </h3>
                      <p className="mt-2.5 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                        If your concern remains unresolved after internal review, you may lodge a
                        formal complaint on SEBI&apos;s centralized web-based grievance redressal
                        system (SCORES 2.0).
                      </p>

                      <div className="mt-4 rounded-2xl border border-[#D4E3F3] bg-[#F4F8FD] p-4 dark:border-[#173E56] dark:bg-[#0B2233]/85">
                        <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                          SEBI Toll-Free Helpline
                        </p>
                        <p className="mt-1 font-mono text-sm font-bold text-[#0D2236] tabular-nums dark:text-white">
                          1800 22 7575 / 1800 266 7575
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E2ECF4] pt-4 dark:border-[#173D4F]">
                      <a
                        href="https://scores.sebi.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#8CC4FF] dark:hover:text-[#F5B800]"
                      >
                        scores.sebi.gov.in
                        <ExternalLink strokeWidth={1.8} className="h-4 w-4" />
                      </a>
                    </div>
                  </SpotlightCard>

                  {/* Level 3 — Online Dispute Resolution (SmartODR) */}
                  <SpotlightCard className="arham-glass flex flex-col justify-between rounded-3xl border border-[#D4E2EE] p-7 dark:border-[#1B495C]">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                        SmartODR
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-extrabold text-[#0A3A6B] dark:text-white">
                        Online Dispute Resolution (SmartODR)
                      </h3>
                      <p className="mt-2.5 font-prose text-[13.5px] leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                        If still unsatisfied after SEBI SCORES review, investors can initiate
                        online conciliation and arbitration transparently through the SEBI-mandated
                        SmartODR portal.
                      </p>

                      <div className="mt-4 rounded-2xl border border-[#E7D49A] bg-[#FFF6DC]/65 p-4 dark:border-[#4A3B14] dark:bg-[#241E0E]/80">
                        <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                          Dispute Mechanism
                        </p>
                        <p className="mt-1 font-prose text-xs leading-relaxed text-[#2A3D4F] dark:text-[#D5E6EC]">
                          Independent online conciliation followed by binding arbitration under
                          SEBI ODR guidelines.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E2ECF4] pt-4 dark:border-[#173D4F]">
                      <a
                        href="https://smartodr.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#8CC4FF] dark:hover:text-[#F5B800]"
                      >
                        smartodr.in
                        <ExternalLink strokeWidth={1.8} className="h-4 w-4" />
                      </a>
                    </div>
                  </SpotlightCard>
                </div>

                {/* Subtle SEBI Regional / Local Office Reference Footnote */}
                <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6F0] bg-[#F7FAFD]/85 px-5 py-4 dark:border-[#173D4F] dark:bg-[#051622]/85">
                  <Building2
                    strokeWidth={1.8}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#557585] dark:text-[#8EAAB7]"
                  />
                  <p className="font-prose text-xs leading-relaxed text-[#557585] dark:text-[#9BB8C4]">
                    <strong className="font-sans font-semibold text-[#0A3A6B] dark:text-[#D5E6EC]">
                      SEBI Regional / Local Office Reference:
                    </strong>{' '}
                    Investors may also write to the SEBI Western Regional / Local Office — SEBI
                    Bhavan, Plot No. C4-A, &lsquo;G&rsquo; Block, Bandra-Kurla Complex, Bandra
                    (East), Mumbai – 400051 / Ahmedabad Local Office.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'faqs' && (
            <motion.div
              key="faqs"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="arham-glass rounded-2xl border border-[#D4E2EE] p-5 sm:rounded-3xl sm:p-9 dark:border-[#1B495C]"
            >
              <div className="flex flex-col gap-3.5 border-b border-[#E2ECF4] pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-6 dark:border-[#173D4F]">
                <div className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[#D4E2EE] bg-[#F7FAFD] p-1 sm:inline-flex sm:w-auto sm:flex-wrap dark:border-[#1B495C] dark:bg-[#04141F]">
                  {(['All', 'SEBI & Compliance', 'Products', 'Process'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFaqCat(cat)}
                      className={`h-9 shrink-0 cursor-pointer rounded-full px-3.5 font-sans text-xs font-semibold whitespace-nowrap transition-all sm:px-4 ${
                        faqCat === cat
                          ? 'bg-[#2B7A34] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                          : 'text-[#557585] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search
                    strokeWidth={1.8}
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62748A] dark:text-[#8EAAB7]"
                  />
                  <input
                    type="search"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Search FAQs..."
                    className={`${INPUT_CLASS} !rounded-full !py-2.5 !pl-10`}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#E2ECF4] dark:divide-[#173D4F]">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaq === faq.q;
                  return (
                    <div key={faq.q} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.q)}
                        aria-expanded={isOpen}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#2B7A34] uppercase dark:text-[#7CD649]">
                            {faq.category}
                          </span>
                          <h3 className="mt-1 font-heading text-base font-bold text-[#0D2236] sm:text-lg dark:text-white">
                            {faq.q}
                          </h3>
                        </div>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-[#2B7A34] bg-[#2B7A34] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                              : 'border-[#D4E2EE] bg-[#F7FAFD] text-[#557585] dark:border-[#1B495C] dark:bg-[#04141F] dark:text-[#9BB8C4]'
                          }`}
                        >
                          <ChevronDown
                            strokeWidth={1.8}
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: STUDIO_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[68ch] pt-3.5 font-prose text-sm leading-relaxed text-[#466275] sm:text-[15px] dark:text-[#B4CCD5]">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sub-Category Continuation Portal Across All Governance Tabs */}
      {activeTab === 'enquire' && (
        <NextPageTransition
          key="desk-enquire-to-charter"
          nextSectionLabel="Up Next · Governance"
          nextPageTitle="SEBI Charter & Ledger"
          nextPageSubtitle="Inspect the SEBI Annexure-A Investor Charter, copy verified registration identifiers, and review the Most Important Terms & Conditions (MITC)."
          primaryCtaLabel="Open SEBI Charter & Ledger"
          onNext={() => goToDeskTab('charter')}
          previewItems={[
            {
              title: 'SEBI Investor Charter',
              subtitle: 'Vision, mission, research scope, and Investor Do’s & Don’ts.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => goToDeskTab('charter'),
            },
            {
              title: 'Copyable Regulatory Ledger',
              subtitle: 'SEBI registration, BSE enlistment, office address, and compliance desk.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => goToDeskTab('charter'),
            },
            {
              title: 'Most Important Terms & Conditions (MITC)',
              subtitle: 'Scope of service, fee rules, market risk clause, and mandatory KYC.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => goToDeskTab('charter'),
            },
          ]}
        />
      )}

      {activeTab === 'charter' && (
        <NextPageTransition
          key="desk-charter-to-disclosures"
          nextSectionLabel="Up Next · Governance"
          nextPageTitle="Disclosures & Grievances"
          nextPageSubtitle="Review AI & quantitative tool disclosures, conflict-of-interest standards, Annexure-B complaint status tables, and SCORES 2.0 / SmartODR escalation channels."
          primaryCtaLabel="Open Disclosures & Grievances"
          onNext={() => goToDeskTab('disclosures')}
          previewItems={[
            {
              title: 'AI & Quantitative Tool Usage',
              subtitle: 'Proprietary quantitative models, human oversight, and confidentiality.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => goToDeskTab('disclosures'),
            },
            {
              title: 'Conflict of Interest & Complaint Tables',
              subtitle: 'Editorial independence plus monthly and annual Annexure-B ledgers.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => goToDeskTab('disclosures'),
            },
            {
              title: 'Escalation Matrix (SCORES 2.0 & SmartODR)',
              subtitle: 'Internal redressal timeline, SEBI helpline, and online dispute resolution.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => goToDeskTab('disclosures'),
            },
          ]}
        />
      )}

      {activeTab === 'disclosures' && (
        <NextPageTransition
          key="desk-disclosures-to-faqs"
          nextSectionLabel="Up Next · Governance"
          nextPageTitle="Research FAQs"
          nextPageSubtitle="Find concise, searchable answers covering SEBI registration, SANKALP, EDGE & SHIFT comparisons, the FORT framework, and grievance redressal."
          primaryCtaLabel="Explore Research FAQs"
          onNext={() => goToDeskTab('faqs')}
          previewItems={[
            {
              title: 'SEBI & Compliance Answers',
              subtitle: 'Registration scope, zero fund custody, and risk disclosures.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => goToDeskTab('faqs'),
            },
            {
              title: 'Products & Strategy Comparisons',
              subtitle: 'How SANKALP, EDGE, and SHIFT differ across portfolio roles.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => goToDeskTab('faqs'),
            },
            {
              title: 'FORT Methodology & Delivery',
              subtitle: 'How our research framework operates and how reports are delivered.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => goToDeskTab('faqs'),
            },
          ]}
        />
      )}

      {activeTab === 'faqs' && (
        <NextPageTransition
          key="desk-faqs-to-products"
          nextSectionLabel="Continue Exploring"
          nextPageTitle="Research Products & Home"
          nextPageSubtitle="Ready to explore our research strategies or start a conversation with the ARHAM QUANT research desk? Jump directly to any section."
          primaryCtaLabel="Explore Strategies"
          onNext={() => onNavigate('mandates', { mandatesTab: 'services' })}
          previewItems={[
            {
              title: 'SANKALP, EDGE & SHIFT',
              subtitle: 'Compare all three research products and client deliverables.',
              dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
              onClick: () => onNavigate('mandates', { mandatesTab: 'services' }),
            },
            {
              title: 'Product Matcher Quiz',
              subtitle: 'Identify which research product aligns with your investing preferences.',
              dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
              onClick: () => onNavigate('mandates', { mandatesTab: 'matcher' }),
            },
            {
              title: 'Private Research Enquiry',
              subtitle: 'Request fee schedules, product documentation, or an analyst call.',
              dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
              onClick: () => goToDeskTab('enquire'),
            },
            {
              title: 'Back to Home',
              subtitle: 'Return to our Research Approach, Research Process, and FORT framework.',
              dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
              onClick: () => onNavigate('home'),
            },
          ]}
        />
      )}
    </div>
  );
}
