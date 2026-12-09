import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send, XCircle } from 'lucide-react';
import { EXPECT, FIRM, ONBOARDING } from '../data/researchData';
import { NavigateFn } from '../types/navigation';
import {
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition from './NextPageTransition';

interface OnboardingEnquiryPageProps {
  onNavigate: NavigateFn;
  preselectedMandate?: string;
  prefilledNotes?: string;
}

const INPUT_CLASS =
  'w-full rounded-xl border border-[#C7D9E6] bg-[#F7FAFD] px-4 py-3 font-sans text-sm text-[#0D2236] placeholder:text-[#7A8FA3] transition-colors focus:border-[#0A3A6B] focus:bg-white focus:outline-none dark:border-[#1D4B5E] dark:bg-[#04141F] dark:text-[#F4F9FA] dark:placeholder:text-[#6D8D9B] dark:focus:border-[#F5B800] dark:focus:bg-[#061A26]';

export default function OnboardingEnquiryPage({
  onNavigate,
  preselectedMandate,
  prefilledNotes,
}: OnboardingEnquiryPageProps) {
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
  const [mobileExpectTab, setMobileExpectTab] = useState<'can' | 'cannot'>('can');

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

  return (
    <div className="min-h-[82vh] overflow-x-clip bg-transparent text-[#0D2236] dark:text-[#F4F9FA]">
      {/* ── HERO MASTHEAD ── */}
      <section className="border-b border-[#D8E5F0] bg-white pt-12 pb-10 sm:pt-16 sm:pb-12 dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[50rem]">
            <HeroEntrance delay={0.04}>
              <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase max-sm:border-0 max-sm:bg-transparent max-sm:p-0 dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800] dark:max-sm:bg-transparent">
                ARHAM QUANT · Client Onboarding &amp; Desk
              </span>
            </HeroEntrance>

            <TextReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-heading text-[clamp(1.75rem,5.8vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                Onboarding &amp; Enquiry
              </h1>
            </TextReveal>

            <HeroEntrance delay={0.14}>
              <p className="editorial-lead mt-4 max-w-[44rem]">
                Review our 5-step SEBI client onboarding process, understand our research
                boundaries, and send a private enquiry directly to our research desk.
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <div className="mx-auto max-w-[1360px] space-y-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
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
                      <option value="SANKALP + EDGE">SANKALP + EDGE</option>
                      <option value="EDGE + SHIFT">EDGE + SHIFT</option>
                      <option value="SANKALP + SHIFT">SANKALP + SHIFT</option>
                      <option value="SANKALP + EDGE + SHIFT">SANKALP + EDGE + SHIFT</option>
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
                    I acknowledge that ARHAM QUANT provides independent SEBI-registered research
                    with zero fund custody and no guaranteed returns.
                  </span>
                </label>

                {error && (
                  <p className="text-xs font-semibold text-[#CF4339] dark:text-[#F87171]">{error}</p>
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
      </div>

      {/* Click-Only Next Section Card */}
      <NextPageTransition
        key="enquiry-to-desk"
        nextSectionLabel="Up Next · Investor Desk"
        nextPageTitle="SEBI Charter, Disclosures & FAQs"
        nextPageSubtitle="Inspect the SEBI Annexure-A Investor Charter, copy verified registration identifiers, review Annexure-B complaint tables, and browse Research FAQs."
        primaryCtaLabel="Open Investor Desk"
        onNext={() => onNavigate('desk', { deskTab: 'charter' })}
        previewItems={[
          {
            title: 'SEBI Charter & Ledger',
            subtitle: 'Vision, mission, copyable registration ledger, and MITC.',
            dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
            onClick: () => onNavigate('desk', { deskTab: 'charter' }),
          },
          {
            title: 'Disclosures & Grievances',
            subtitle: 'AI disclosures, Annexure-B complaint tables, and SCORES / SmartODR.',
            dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
            onClick: () => onNavigate('desk', { deskTab: 'disclosures' }),
          },
          {
            title: 'Research FAQs',
            subtitle: 'Searchable answers on SEBI compliance, products, and FORT methodology.',
            dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
            onClick: () => onNavigate('desk', { deskTab: 'faqs' }),
          },
        ]}
      />
    </div>
  );
}
