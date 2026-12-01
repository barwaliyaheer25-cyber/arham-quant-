import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  FileCheck2,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  Scale,
  Search,
  Send,
  XCircle,
} from 'lucide-react';
import {
  COMPLAINT_ANNUAL,
  COMPLAINT_MONTHLY,
  EXPECT,
  FAQS,
  FIRM,
  GRIEVANCE_TIERS,
  INVESTOR_CHARTER,
  ONBOARDING,
} from '../data/researchData';
import { DeskTab } from '../types/navigation';
import {
  DrawRule,
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';

interface GovernanceDeskPageProps {
  activeTab: DeskTab;
  onChangeTab: (tab: DeskTab) => void;
  preselectedMandate?: string;
  prefilledNotes?: string;
}

const REG_LEDGER = [
  { label: 'Brand / Trade Name', value: FIRM.brand },
  { label: 'Registered Entity Name', value: FIRM.registeredName },
  { label: 'SEBI Registration No.', value: FIRM.sebiReg },
  { label: 'BSE Enlistment No.', value: FIRM.bseEnlistment },
  { label: 'Registered Office', value: FIRM.office },
  { label: 'Research Desk Email', value: FIRM.email },
  { label: 'Telephone / Desk Hours', value: `${FIRM.phone} · ${FIRM.hours}` },
  { label: 'Compliance Officer', value: FIRM.complianceOfficer },
  { label: 'Grievance Redressal Desk', value: FIRM.grievance },
];

export default function GovernanceDeskPage({
  activeTab,
  onChangeTab,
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
  const [faqCat, setFaqCat] = useState<'All' | 'SEBI & Compliance' | 'Strategies' | 'Process'>(
    'All',
  );
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.q ?? null);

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
    const summary = `Ref: ${refId}\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim() || 'Not provided'}\nStrategy: ${mandate}\nHorizon: ${horizon}\nNotes: ${message.trim() || 'None'}`;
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

  const inputClass =
    'mt-1.5 w-full rounded-sm border border-[#B9D2DC] bg-white/80 px-4 py-3 text-sm text-[#052436] placeholder-[#6B8896] focus:border-[#529E26] focus:outline-none dark:border-[#1B475A] dark:bg-[#051824]/80 dark:text-[#F4F9FA] dark:placeholder-[#5F808F] dark:focus:border-[#63B631]';

  return (
    <div className="min-h-[84vh] bg-transparent pb-20 text-[#052436] sm:pb-24 dark:text-[#F4F9FA]">
      {/* Masthead */}
      <section className="bg-arham-hero-glow border-b border-[#CBE0E8]/80 dark:border-[#143748]/80">
        <div className="mx-auto max-w-[1360px] px-4 pt-10 pb-8 sm:px-10 sm:pt-18 sm:pb-10">
          <HeroEntrance delay={0.04}>
            <p className="editorial-kicker">Client Desk &amp; Statutory Governance</p>
          </HeroEntrance>

          <TextReveal immediate delay={0.08} className="mt-3.5">
            <h1 className="font-heading text-[clamp(2rem,4.4vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#052436] dark:text-[#F4F9FA]">
              Onboarding, SEBI Charter &amp; Disclosures
            </h1>
          </TextReveal>

          <HeroEntrance delay={0.18}>
            <p className="editorial-lead mt-4 max-w-[42rem] sm:mt-5">
              Initiate a private research enquiry, verify SEBI &amp; BSE registrations, inspect
              Annexure-B complaint tables, or search institutional FAQs.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.24} className="mt-7 sm:mt-8">
            <div
              className="no-scrollbar -mx-4 flex overflow-x-auto border-b border-[#CBE0E8] px-4 sm:mx-0 sm:inline-flex sm:flex-wrap sm:overflow-visible sm:px-0 dark:border-[#173D4F]"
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
                    className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-[13px] ${
                      active
                        ? 'text-[#052436] dark:text-white'
                        : 'text-[#557585] hover:text-[#052436] dark:text-[#8EAAB7] dark:hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        active ? 'text-[#B57E00] dark:text-[#F5B800]' : 'text-[#6B8C9A]'
                      }`}
                    />
                    <span>{t.label}</span>
                    {active && (
                      <motion.span
                        layoutId="desk-tab-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute right-0 -bottom-px left-0 h-[2.5px] bg-[#D49800] dark:bg-[#F5B800]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-10 sm:pt-12">
        <AnimatePresence mode="wait">
          {activeTab === 'enquire' && (
            <motion.div
              key="enquire"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 sm:space-y-10"
            >
              {/* 5-Step SEBI Client Onboarding Architectural Strip */}
              <div className="arham-glass border border-[#C6DCE5] dark:border-[#173D4F]">
                <div className="arham-glass-sub border-b border-[#CBE0E8] px-5 py-4 sm:px-9 sm:py-5 dark:border-[#173D4F]">
                  <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                    5-Step SEBI Client Onboarding
                  </p>
                </div>
                <div className="grid divide-y divide-[#DCEAF0] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0 dark:divide-[#153A4C]">
                  {ONBOARDING.map((item, idx) => (
                    <ScrollReveal key={item.step} delay={idx * 0.06} y={20}>
                      <SpotlightCard className="h-full p-5 transition-colors hover:bg-white/45 sm:p-6 dark:hover:bg-[#092434]/45">
                        <span className="font-mono text-xs font-semibold text-[#2E7412] dark:text-[#63B631]">
                          {item.step}
                        </span>
                        <h2 className="mt-3 font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                          {item.title}
                        </h2>
                        <p className="editorial-note mt-2">{item.text}</p>
                      </SpotlightCard>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
                <div className="arham-glass border border-[#C6DCE5] p-5 sm:p-10 lg:col-span-7 dark:border-[#173D4F]">
                  <h2 className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                    Private Research Enquiry
                  </h2>
                  <p className="editorial-note mt-2">
                    Request mandate documentation, fee structure, or an analyst consultation.
                  </p>

                  {receipt ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="arham-glass-sub mt-6 border border-[#529E26]/45 p-5 sm:p-6 dark:border-[#63B631]/45"
                    >
                      <div className="flex items-center gap-2 text-[#2E7412] dark:text-[#63B631]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <h3 className="font-heading text-lg font-bold text-[#052436] sm:text-xl dark:text-[#F4F9FA]">
                          Reference Generated · {receipt.refId}
                        </h3>
                      </div>
                      <pre className="mt-4 overflow-x-auto border border-[#CBE0E8] bg-white/80 p-4 font-mono text-xs text-[#052436] dark:border-[#173D4F] dark:bg-[#04131D]/80 dark:text-[#D8E7EC]">
                        {receipt.summary}
                      </pre>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <NovaButton
                          label={copiedSummary ? 'Copied' : 'Copy Summary'}
                          variant="primary"
                          size="sm"
                          icon={
                            copiedSummary ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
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
                          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#B9D2DC] bg-white/80 px-5 text-xs font-medium text-[#052436] transition-colors hover:border-[#529E26] hover:text-[#2E7412] dark:border-[#2A586B] dark:bg-[#082130]/75 dark:text-[#F4F9FA] dark:hover:border-[#63B631] dark:hover:text-[#63B631]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open Email Client
                        </a>
                        <button
                          type="button"
                          onClick={() => setReceipt(null)}
                          className="text-xs font-medium text-[#557585] hover:text-[#052436] dark:text-[#8EAAB7] dark:hover:text-white"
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
                            className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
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
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="desk-email"
                            className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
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
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="desk-phone"
                            className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                          >
                            Phone
                          </label>
                          <input
                            id="desk-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="desk-mandate"
                            className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                          >
                            Strategy
                          </label>
                          <select
                            id="desk-mandate"
                            value={mandate}
                            onChange={(e) => setMandate(e.target.value)}
                            className={inputClass}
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
                            className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                          >
                            Horizon
                          </label>
                          <select
                            id="desk-horizon"
                            value={horizon}
                            onChange={(e) => setHorizon(e.target.value)}
                            className={inputClass}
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
                          className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                        >
                          Notes / Questions
                        </label>
                        <textarea
                          id="desk-msg"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your research questions or fee schedule request..."
                          className={inputClass}
                        />
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-[#456676] dark:text-[#9BB8C4]">
                        <input
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#63B631]"
                        />
                        <span>
                          I acknowledge that ARHAM QUANT provides independent SEBI-registered
                          research with zero fund custody and no guaranteed returns.
                        </span>
                      </label>

                      {error && (
                        <p className="text-xs font-medium text-rose-600 dark:text-red-400">
                          {error}
                        </p>
                      )}

                      <NovaButton
                        type="submit"
                        label="Generate Enquiry Reference"
                        variant="primary"
                        size="md"
                        icon={<Send className="h-3.5 w-3.5" />}
                        className="w-full sm:w-auto"
                      />
                    </form>
                  )}
                </div>

                <aside className="space-y-6 lg:col-span-5">
                  <div className="bg-arham-petrol border border-[#B9D2DC] p-6 text-[#052436] sm:p-9 dark:border-[#1E4F61] dark:text-white">
                    <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                      Direct Desk Contact
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-white">
                      {FIRM.brand} Research Desk
                    </h3>
                    <div className="mt-6 space-y-4 font-prose text-sm font-normal text-[#2C4C5B] dark:text-[#D8E7EC]">
                      <p className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                        <span className="break-all">{FIRM.email}</span>
                      </p>
                      <p className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                        <span>
                          {FIRM.phone} · {FIRM.hours}
                        </span>
                      </p>
                      <p className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                        <span>{FIRM.office}</span>
                      </p>
                    </div>
                  </div>

                  <div className="arham-glass border border-[#C6DCE5] p-6 text-xs text-[#355666] sm:p-7 dark:border-[#173D4F] dark:text-[#B4CCD5]">
                    <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                      Clear Regulatory Boundaries
                    </p>
                    <ul className="mt-4 space-y-2.5 font-prose text-[13px] font-normal leading-[1.72]">
                      {EXPECT.cannot.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <XCircle className="mt-1 h-4 w-4 shrink-0 text-rose-600 dark:text-red-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>

              {/* Complete Expectations Ledger */}
              <ScrollReveal y={22}>
                <div className="arham-glass border border-[#C6DCE5] dark:border-[#173D4F]">
                  <div className="arham-glass-sub border-b border-[#CBE0E8] px-5 py-5 sm:px-9 sm:py-6 dark:border-[#173D4F]">
                    <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                      Transparent Research Boundaries
                    </p>
                    <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                      What You Can Expect — And What We Never Offer
                    </h3>
                  </div>

                  <div className="grid divide-y divide-[#CBE0E8] lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-[#173D4F]">
                    <div className="p-6 sm:p-9">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2E7412] uppercase dark:text-[#63B631]">
                        What You Can Expect
                      </p>
                      <ul className="mt-5 space-y-3.5 font-prose text-[13.5px] font-normal leading-[1.75] text-[#2C4C5B] sm:text-[14px] dark:text-[#C8DCE3]">
                        {EXPECT.can.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="arham-glass-sub p-6 sm:p-9">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-rose-600 uppercase dark:text-red-400">
                        What We Do Not Offer
                      </p>
                      <ul className="mt-5 space-y-3.5 font-prose text-[13.5px] font-normal leading-[1.75] text-[#456676] sm:text-[14px] dark:text-[#A8C4CE]">
                        {EXPECT.cannot.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <XCircle className="mt-1 h-4 w-4 shrink-0 text-rose-600 dark:text-red-400" />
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
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 sm:gap-8 lg:grid-cols-12"
            >
              <div className="arham-glass space-y-6 border border-[#C6DCE5] p-5 sm:p-10 lg:col-span-7 dark:border-[#173D4F]">
                <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                  SEBI Annexure-A · Investor Charter
                </p>
                <h2 className="font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                  Vision: {INVESTOR_CHARTER.vision}
                </h2>
                <p className="editorial-body">{INVESTOR_CHARTER.mission}</p>

                <DrawRule className="bg-[#CBE0E8] dark:bg-[#173D4F]" />

                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#052436] dark:text-[#F4F9FA]">
                    Business Transacted by the Research Analyst
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#355666] dark:text-[#B4CCD5]">
                    {INVESTOR_CHARTER.businessTransacted.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid divide-y divide-[#CBE0E8] border border-[#CBE0E8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-[#173D4F] dark:border-[#173D4F]">
                  <div className="arham-glass-sub p-5">
                    <h4 className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                      Investor Do&apos;s
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#355666] dark:text-[#B4CCD5]">
                      {INVESTOR_CHARTER.dos.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="arham-glass-sub p-5">
                    <h4 className="font-mono text-[11px] font-medium text-rose-600 dark:text-red-400">
                      Investor Don&apos;ts
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#355666] dark:text-[#B4CCD5]">
                      {INVESTOR_CHARTER.donts.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-red-400" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="arham-glass border border-[#C6DCE5] p-5 sm:p-9 lg:col-span-5 dark:border-[#173D4F]">
                <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                  Statutory Identification
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                  Copyable Regulatory Ledger
                </h2>
                <dl className="mt-6 divide-y divide-[#DCEAF0] border-y border-[#CBE0E8] dark:divide-[#153A4C] dark:border-[#173D4F]">
                  {REG_LEDGER.map((item) => {
                    const copied = copiedLedgerKey === item.label;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 py-3.5 text-xs"
                      >
                        <div className="min-w-0">
                          <dt className="font-mono text-[10px] text-[#557585] dark:text-[#7E9FAD]">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 truncate font-medium text-[#052436] dark:text-[#F4F9FA]">
                            {item.value}
                          </dd>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyLedger(item.label, item.value)}
                          className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-sm border border-[#C4DBE4] bg-white/75 px-3 py-1 font-mono text-[10px] font-medium text-[#355666] transition-colors hover:border-[#529E26] hover:text-[#052436] dark:border-[#1E4B5E] dark:bg-[#051824]/75 dark:text-[#B4CCD5] dark:hover:border-[#63B631] dark:hover:text-white"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3 text-[#3F8A1E] dark:text-[#63B631]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </motion.div>
          )}

          {activeTab === 'disclosures' && (
            <motion.div
              key="disclosures"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="arham-glass border border-[#C6DCE5] dark:border-[#173D4F]">
                <div className="arham-glass-sub border-b border-[#CBE0E8] p-5 sm:p-8 dark:border-[#173D4F]">
                  <p className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                    SEBI Annexure-B · Monthly Disclosure
                  </p>
                  <h2 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                    Monthly Investor Complaint Status [EDIT Month/Year]
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="arham-glass-sub border-b border-[#CBE0E8] font-mono text-[10px] text-[#557585] dark:border-[#173D4F] dark:text-[#8EAAB7]">
                        <th className="px-5 py-4 font-medium sm:px-6">Received From</th>
                        <th className="px-4 py-4 text-right font-medium">Pending Start</th>
                        <th className="px-4 py-4 text-right font-medium">Received</th>
                        <th className="px-4 py-4 text-right font-medium">Resolved</th>
                        <th className="px-4 py-4 text-right font-medium">Pending</th>
                        <th className="px-4 py-4 text-right font-medium">&gt;3 Months</th>
                        <th className="px-5 py-4 text-right font-medium sm:px-6">Avg Days</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCEAF0] font-mono text-[#2C4C5B] tabular-nums dark:divide-[#153A4C] dark:text-[#D8E7EC]">
                      {COMPLAINT_MONTHLY.map((row) => (
                        <tr
                          key={row.source}
                          className={
                            row.source === 'Grand Total'
                              ? 'bg-[#E6F1F6]/70 font-semibold dark:bg-[#0C2F41]/60'
                              : 'hover:bg-white/45 dark:hover:bg-[#0B2A3C]/45'
                          }
                        >
                          <td className="px-5 py-4 font-sans font-medium text-[#052436] sm:px-6 dark:text-[#F4F9FA]">
                            {row.source}
                          </td>
                          <td className="px-4 py-4 text-right">{row.pendingStart}</td>
                          <td className="px-4 py-4 text-right">{row.received}</td>
                          <td className="px-4 py-4 text-right font-semibold text-[#2E7412] dark:text-[#63B631]">
                            {row.resolved}
                          </td>
                          <td className="px-4 py-4 text-right">{row.totalPending}</td>
                          <td className="px-4 py-4 text-right">{row.pendingOver3Months}</td>
                          <td className="px-5 py-4 text-right sm:px-6">{row.avgResolutionDays}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="arham-glass border border-[#C6DCE5] dark:border-[#173D4F]">
                <div className="arham-glass-sub border-b border-[#CBE0E8] p-5 sm:p-8 dark:border-[#173D4F]">
                  <h2 className="font-heading text-xl font-bold tracking-[-0.025em] text-[#052436] sm:text-3xl dark:text-[#F4F9FA]">
                    Annual Disposal of Investor Complaints
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="arham-glass-sub border-b border-[#CBE0E8] font-mono text-[10px] text-[#557585] dark:border-[#173D4F] dark:text-[#8EAAB7]">
                        <th className="px-5 py-4 font-medium sm:px-6">Financial Year</th>
                        <th className="px-4 py-4 text-right font-medium">Carried Forward</th>
                        <th className="px-4 py-4 text-right font-medium">Received</th>
                        <th className="px-4 py-4 text-right font-medium">Resolved</th>
                        <th className="px-5 py-4 text-right font-medium sm:px-6">Pending</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCEAF0] font-mono text-[#2C4C5B] tabular-nums dark:divide-[#153A4C] dark:text-[#D8E7EC]">
                      {COMPLAINT_ANNUAL.map((row) => (
                        <tr
                          key={row.year}
                          className="hover:bg-white/45 dark:hover:bg-[#0B2A3C]/45"
                        >
                          <td className="px-5 py-4 font-sans font-medium text-[#052436] sm:px-6 dark:text-[#F4F9FA]">
                            {row.year}
                          </td>
                          <td className="px-4 py-4 text-right">{row.carriedForward}</td>
                          <td className="px-4 py-4 text-right">{row.received}</td>
                          <td className="px-4 py-4 text-right font-semibold text-[#2E7412] dark:text-[#63B631]">
                            {row.resolved}
                          </td>
                          <td className="px-5 py-4 text-right sm:px-6">{row.pending}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="arham-glass grid divide-y divide-[#CBE0E8] border border-[#C6DCE5] lg:grid-cols-3 lg:divide-x lg:divide-y-0 dark:divide-[#173D4F] dark:border-[#173D4F]">
                {GRIEVANCE_TIERS.map((g) => (
                  <div key={g.tier} className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[#2E7412] dark:text-[#63B631]">
                        {g.tier}
                      </span>
                      <h3 className="mt-3 font-heading text-xl font-bold tracking-[-0.02em] text-[#052436] sm:text-2xl dark:text-[#F4F9FA]">
                        {g.title}
                      </h3>
                      <p className="editorial-note mt-2.5">{g.text}</p>
                    </div>
                    <div className="mt-6 border-t border-[#D5E6ED] pt-4 dark:border-[#153A4C]">
                      {g.external ? (
                        <a
                          href={g.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-[#052436] hover:text-[#2E7412] dark:text-[#F4F9FA] dark:hover:text-[#63B631]"
                        >
                          {g.cta}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onChangeTab('enquire')}
                          className="min-h-[36px] font-mono text-xs font-medium text-[#2E7412] hover:underline dark:text-[#63B631]"
                        >
                          Open Enquiry Desk →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'faqs' && (
            <motion.div
              key="faqs"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="arham-glass border border-[#C6DCE5] p-5 sm:p-10 dark:border-[#173D4F]"
            >
              <div className="flex flex-col gap-4 border-b border-[#D5E6ED] pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#173D4F]">
                <div className="arham-glass-sub inline-flex flex-wrap gap-1 border border-[#CBE0E8] p-1 dark:border-[#173D4F]">
                  {(['All', 'SEBI & Compliance', 'Strategies', 'Process'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFaqCat(cat)}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 ${
                        faqCat === cat
                          ? 'bg-[#529E26] text-white dark:bg-[#63B631] dark:text-[#04131D]'
                          : 'text-[#456676] hover:text-[#052436] dark:text-[#9BB8C4] dark:hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B8C9A]" />
                  <input
                    type="search"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Search FAQs..."
                    className="w-full rounded-sm border border-[#B9D2DC] bg-white/80 py-2.5 pr-4 pl-10 text-xs text-[#052436] placeholder-[#6B8896] focus:border-[#529E26] focus:outline-none dark:border-[#1B475A] dark:bg-[#051824]/80 dark:text-[#F4F9FA] dark:placeholder-[#5F808F] dark:focus:border-[#63B631]"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#DCEAF0] dark:divide-[#153A4C]">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaq === faq.q;
                  return (
                    <div key={faq.q} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.q)}
                        aria-expanded={isOpen}
                        className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="font-mono text-[10px] font-medium text-[#2E7412] dark:text-[#63B631]">
                            {faq.category}
                          </span>
                          <h3 className="mt-1 font-heading text-sm font-bold tracking-[-0.015em] text-[#052436] sm:text-base dark:text-[#F4F9FA]">
                            {faq.q}
                          </h3>
                        </div>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                            isOpen
                              ? 'border-[#529E26] bg-[#529E26] text-white dark:border-[#63B631] dark:bg-[#63B631] dark:text-[#04131D]'
                              : 'border-[#C4DBE4] bg-white/75 text-[#456676] dark:border-[#1E4B5E] dark:bg-[#051824]/75 dark:text-[#9BB8C4]'
                          }`}
                        >
                          <ChevronDown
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
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="editorial-body max-w-[68ch] pt-4">{faq.a}</p>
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
    </div>
  );
}
