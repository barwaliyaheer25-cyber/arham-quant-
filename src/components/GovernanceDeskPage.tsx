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
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  STUDIO_EASE,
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

const INPUT_CLASS =
  'w-full rounded-xl border border-[#C7D9E6] bg-[#F7FAFD] px-4 py-3 font-sans text-sm text-[#0D2236] placeholder:text-[#7A8FA3] transition-colors focus:border-[#0A3A6B] focus:bg-white focus:outline-none dark:border-[#1D4B5E] dark:bg-[#04141F] dark:text-[#F4F9FA] dark:placeholder:text-[#6D8D9B] dark:focus:border-[#F5B800] dark:focus:bg-[#061A26]';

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
  const [faqCat, setFaqCat] = useState<'All' | 'SEBI & Compliance' | 'Products' | 'Process'>(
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

  return (
    <div className="min-h-[82vh] overflow-x-clip bg-transparent pb-20 text-[#0D2236] sm:pb-24 dark:text-[#F4F9FA]">
      {/* ── HERO MASTHEAD ── */}
      <section className="bg-arham-hero-glow border-b border-[#DCE6F0]/80 pt-10 pb-10 sm:pt-18 sm:pb-12 dark:border-[#143748]/80">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-10">
          <div className="max-w-[50rem]">
            <HeroEntrance delay={0.04}>
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                Client Desk &amp; Statutory Governance
              </span>
            </HeroEntrance>

            <TextReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-heading text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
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

          {/* Clean Pill Tab Bar */}
          <HeroEntrance delay={0.2} className="mt-8">
            <div
              className="arham-glass inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-[#D4E2EE] p-1.5 sm:rounded-full dark:border-[#1B495C]"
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
                    className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 font-sans text-[13px] font-semibold whitespace-nowrap transition-all duration-200 sm:px-5 ${
                      active
                        ? 'bg-[#0A3A6B] text-white shadow-[0_8px_20px_-8px_rgba(10,58,107,0.45)] dark:bg-[#F5B800] dark:text-[#031018]'
                        : 'text-[#355666] hover:bg-[#EAF1FB] hover:text-[#0A3A6B] dark:text-[#B4CCD5] dark:hover:bg-[#0D2B3D] dark:hover:text-white'
                    }`}
                  >
                    <Icon strokeWidth={1.8} className="h-4 w-4 shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* ── ACTIVE SUB-VIEW ── */}
      <div className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-10 sm:pt-12">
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
              {/* 5-Step SEBI Client Onboarding */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#CBE3C8] bg-[#EAF6E8] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#2B7A34] uppercase dark:border-[#214D34] dark:bg-[#102B1D] dark:text-[#7CD649]">
                    5-Step SEBI Client Onboarding
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {ONBOARDING.map((item, idx) => (
                    <ScrollReveal key={item.step} delay={idx * 0.05}>
                      <SpotlightCard className="arham-glass flex h-full flex-col rounded-2xl border border-[#D4E2EE] p-5 sm:p-6 dark:border-[#1B495C]">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6E8] font-mono text-xs font-bold text-[#2B7A34] tabular-nums dark:bg-[#102B1D] dark:text-[#7CD649]">
                          {item.step}
                        </span>
                        <h2 className="mt-4 font-heading text-base font-bold text-[#0A3A6B] dark:text-[#F4F9FA]">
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
                  <div className="rounded-3xl border border-[#0A3A6B]/20 bg-gradient-to-br from-[#0A3A6B] via-[#063154] to-[#042F47] p-7 text-white shadow-[0_22px_50px_-24px_rgba(4,47,71,0.5)] sm:p-8 dark:border-[#1E4F66]">
                    <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#F5C533] uppercase">
                      Direct Desk Contact
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-extrabold text-white">
                      {FIRM.brand} Research Desk
                    </h3>
                    <div className="mt-6 space-y-4 text-sm text-[#D4E4EF]">
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <Mail strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <span className="pt-1.5 break-all">{FIRM.email}</span>
                      </p>
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <Phone strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <span className="pt-1.5">
                          {FIRM.phone} · {FIRM.hours}
                        </span>
                      </p>
                      <p className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#A9CF38]">
                          <MapPin strokeWidth={1.8} className="h-4 w-4" />
                        </span>
                        <span className="pt-1.5">{FIRM.office}</span>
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
                <div className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 sm:p-9 dark:border-[#1B495C]">
                  <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                    Transparent Research Boundaries
                  </span>
                  <h2 className="mt-3.5 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-white">
                    What you can expect — and what we never offer
                  </h2>

                  <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-[#C4E1C1] bg-[#EAF6E8]/75 p-6 sm:p-7 dark:border-[#1E4A32] dark:bg-[#0C2419]/80">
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

                    <div className="rounded-2xl border border-[#F3CACA] bg-[#FEF2F2]/80 p-6 sm:p-7 dark:border-[#5C242B] dark:bg-[#261115]/80">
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
              className="grid gap-6 lg:grid-cols-12"
            >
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#C4E1C1] bg-[#EAF6E8]/75 p-5 dark:border-[#1E4A32] dark:bg-[#0C2419]/80">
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

                  <div className="rounded-2xl border border-[#F3CACA] bg-[#FEF2F2]/80 p-5 dark:border-[#5C242B] dark:bg-[#261115]/80">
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

              <div className="rounded-3xl border border-[#D4E2EE] bg-white/95 p-6 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] sm:p-8 lg:col-span-5 dark:border-[#1B495C] dark:bg-[#071D2B]/95">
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
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <dt className="font-mono text-[11px] font-semibold text-[#62748A] dark:text-[#8EAAB7]">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 truncate font-sans text-sm font-bold text-[#0D2236] dark:text-[#F4F9FA]">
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
              {/* Monthly Disclosure Table */}
              <div className="overflow-hidden rounded-3xl border border-[#D4E2EE] bg-white/95 shadow-[0_18px_42px_-24px_rgba(10,58,107,0.16)] dark:border-[#1B495C] dark:bg-[#071D2B]/95">
                <div className="border-b border-[#E2ECF4] p-6 sm:p-8 dark:border-[#173D4F]">
                  <span className="inline-flex items-center rounded-full border border-[#BBD4F0] bg-[#EAF1FB] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0A3A6B] uppercase dark:border-[#1F4B6E] dark:bg-[#0E2840] dark:text-[#8CC4FF]">
                    SEBI Annexure-B · Monthly Disclosure
                  </span>
                  <h2 className="mt-3 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Monthly Investor Complaint Status [EDIT Month/Year]
                  </h2>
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
                <div className="border-b border-[#E2ECF4] p-6 sm:p-8 dark:border-[#173D4F]">
                  <h2 className="font-heading text-xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-2xl dark:text-white">
                    Annual Disposal of Investor Complaints
                  </h2>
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

              {/* 3-Tier Grievance Escalation Cards */}
              <div className="grid gap-6 lg:grid-cols-3">
                {GRIEVANCE_TIERS.map((g) => (
                  <SpotlightCard
                    key={g.tier}
                    className="arham-glass flex flex-col justify-between rounded-3xl border border-[#D4E2EE] p-7 dark:border-[#1B495C]"
                  >
                    <div>
                      <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                        {g.tier}
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0A3A6B] dark:text-white">
                        {g.title}
                      </h3>
                      <p className="mt-2.5 font-prose text-sm leading-relaxed text-[#466275] dark:text-[#A5C0CC]">
                        {g.text}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E2ECF4] pt-4 dark:border-[#173D4F]">
                      {g.external ? (
                        <a
                          href={g.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#8CC4FF] dark:hover:text-[#F5B800]"
                        >
                          {g.cta}
                          <ExternalLink strokeWidth={1.8} className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onChangeTab('enquire')}
                          className="cursor-pointer font-sans text-sm font-bold text-[#2B7A34] hover:underline dark:text-[#F5B800]"
                        >
                          Open Enquiry Desk →
                        </button>
                      )}
                    </div>
                  </SpotlightCard>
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
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 sm:p-9 dark:border-[#1B495C]"
            >
              <div className="flex flex-col gap-4 border-b border-[#E2ECF4] pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#173D4F]">
                <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#D4E2EE] bg-[#F7FAFD] p-1 sm:rounded-full dark:border-[#1B495C] dark:bg-[#04141F]">
                  {(['All', 'SEBI & Compliance', 'Products', 'Process'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFaqCat(cat)}
                      className={`h-9 cursor-pointer rounded-full px-4 font-sans text-xs font-semibold transition-all ${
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
    </div>
  );
}
