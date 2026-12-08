import { ArrowRight, CheckCircle2, Compass, Table2 } from 'lucide-react';
import { DELIVERABLES, SERVICES } from '../data/researchData';
import { NavigateFn, ProductPageId } from '../types/navigation';
import {
  DrawRule,
  HeroEntrance,
  NovaButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './MotionPrimitives';
import NextPageTransition, { NextPagePreviewItem } from './NextPageTransition';

interface ProductDetailPageProps {
  productId: ProductPageId;
  onNavigate: NavigateFn;
}

const PRODUCT_THEME: Record<
  ProductPageId,
  {
    accentTop: string;
    eyebrowText: string;
    taglineText: string;
    stepNumText: string;
    checkIconText: string;
    dotClass: string;
  }
> = {
  sankalp: {
    accentTop: 'border-t-[#3E9B45] dark:border-t-[#7CD649]',
    eyebrowText: 'text-[#2E7412] dark:text-[#63B631]',
    taglineText: 'text-[#2E7412] dark:text-[#63B631]',
    stepNumText: 'text-[#2B7A34] dark:text-[#7CD649]',
    checkIconText: 'text-[#3F8A1E] dark:text-[#63B631]',
    dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
  },
  edge: {
    accentTop: 'border-t-[#0A3A6B] dark:border-t-[#8CC4FF]',
    eyebrowText: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    taglineText: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    stepNumText: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    checkIconText: 'text-[#0A3A6B] dark:text-[#8CC4FF]',
    dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
  },
  shift: {
    accentTop: 'border-t-[#D39B12] dark:border-t-[#F5B800]',
    eyebrowText: 'text-[#9A7200] dark:text-[#F5B800]',
    taglineText: 'text-[#9A7200] dark:text-[#F5B800]',
    stepNumText: 'text-[#9A7200] dark:text-[#F5B800]',
    checkIconText: 'text-[#B98A00] dark:text-[#F5B800]',
    dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
  },
};

export default function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const svc = SERVICES.find((item) => item.id === productId) ?? SERVICES[0];
  const theme = PRODUCT_THEME[svc.id];
  const paragraphs = svc.paragraphs ?? [svc.text];

  const nextPortal = (() => {
    if (svc.id === 'sankalp') {
      const previewItems: NextPagePreviewItem[] = [
        {
          title: 'EDGE · Fundamentum Growth',
          subtitle: 'Up to 15 stocks combining fundamental strength with price momentum.',
          dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
          onClick: () => onNavigate('edge'),
        },
        {
          title: 'SHIFT · Value & Contrarian',
          subtitle: 'Data-driven value and contrarian sector allocation through liquid ETFs.',
          dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
          onClick: () => onNavigate('shift'),
        },
        {
          title: 'Product Comparison Matrix',
          subtitle: 'Compare SANKALP, EDGE, and SHIFT side by side across all parameters.',
          dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
          onClick: () => onNavigate('matrix'),
        },
        {
          title: 'Product Matcher Quiz',
          subtitle: '3-step alignment across objective, style, and portfolio usage.',
          dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
          onClick: () => onNavigate('matcher'),
        },
      ];
      return {
        key: 'sankalp-to-edge',
        nextSectionLabel: 'Up Next · Research Product 02',
        nextPageTitle: 'EDGE',
        nextPageSubtitle:
          'Fundamental strength paired with price momentum to build a focused equity model portfolio of up to 15 stocks.',
        primaryCtaLabel: 'Explore EDGE',
        onNext: () => onNavigate('edge'),
        previewItems,
      };
    }

    if (svc.id === 'edge') {
      const previewItems: NextPagePreviewItem[] = [
        {
          title: 'SHIFT · Value & Contrarian',
          subtitle: 'Data-driven value and contrarian sector allocation through liquid ETFs.',
          dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
          onClick: () => onNavigate('shift'),
        },
        {
          title: 'Product Comparison Matrix',
          subtitle: 'Compare SANKALP, EDGE, and SHIFT side by side across all parameters.',
          dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
          onClick: () => onNavigate('matrix'),
        },
        {
          title: 'Product Matcher Quiz',
          subtitle: '3-step alignment across objective, style, and portfolio usage.',
          dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
          onClick: () => onNavigate('matcher'),
        },
        {
          title: 'SANKALP · Monthly Compounders',
          subtitle: 'One fundamentally researched stock each month for long-term wealth compounding.',
          dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
          onClick: () => onNavigate('sankalp'),
        },
      ];
      return {
        key: 'edge-to-shift',
        nextSectionLabel: 'Up Next · Research Product 03',
        nextPageTitle: 'SHIFT',
        nextPageSubtitle:
          'Data-driven value and contrarian sector allocation expressed through liquid Exchange Traded Funds.',
        primaryCtaLabel: 'Explore SHIFT',
        onNext: () => onNavigate('shift'),
        previewItems,
      };
    }

    const previewItems: NextPagePreviewItem[] = [
      {
        title: 'Product Comparison Matrix',
        subtitle: 'Compare SANKALP, EDGE, and SHIFT side by side across all parameters.',
        dotClass: 'bg-[#0A3A6B] dark:bg-[#8CC4FF]',
        onClick: () => onNavigate('matrix'),
      },
      {
        title: 'Product Matcher Quiz',
        subtitle: '3-step alignment across objective, style, and portfolio usage.',
        dotClass: 'bg-[#0F766E] dark:bg-[#5EEAD4]',
        onClick: () => onNavigate('matcher'),
      },
      {
        title: 'SANKALP · Monthly Compounders',
        subtitle: 'One fundamentally researched stock each month for long-term wealth compounding.',
        dotClass: 'bg-[#2B7A34] dark:bg-[#7CD649]',
        onClick: () => onNavigate('sankalp'),
      },
      {
        title: 'EDGE · Fundamentum Growth',
        subtitle: 'Up to 15 stocks combining fundamental strength with price momentum.',
        dotClass: 'bg-[#D39B12] dark:bg-[#F5B800]',
        onClick: () => onNavigate('edge'),
      },
    ];
    return {
      key: 'shift-to-matrix',
      nextSectionLabel: 'Up Next · Side-by-Side Overview',
      nextPageTitle: 'Product Comparison Matrix',
      nextPageSubtitle:
        'Review SANKALP, EDGE, and SHIFT side by side across product type, investment approach, risk considerations, and portfolio role.',
      primaryCtaLabel: 'Open Comparison Matrix',
      onNext: () => onNavigate('matrix'),
      previewItems,
    };
  })();

  return (
    <div className="min-h-[84vh] bg-transparent text-[#052436] dark:text-[#F4F9FA]">
      {/* ── SECTION 1: PRODUCT MASTHEAD ── */}
      <section className="border-b border-[#D8E5F0] bg-white dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-12">
          {/* Quick Product Switcher & Matrix Link */}
          <HeroEntrance delay={0.02}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3EDF5] pb-5 dark:border-[#153A4C]">
              <div
                role="navigation"
                aria-label="Research products"
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBE0E8] bg-[#F4F8FC] p-1 dark:border-[#173D4F] dark:bg-[#071D2B]"
              >
                {SERVICES.map((item) => {
                  const active = item.id === svc.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 font-heading text-xs font-extrabold tracking-[0.02em] whitespace-nowrap transition-colors sm:px-4 ${
                        active
                          ? 'bg-[#0A3A6B] text-white shadow-sm dark:bg-[#F5B800] dark:text-[#031018]'
                          : 'text-[#4A687A] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => onNavigate('matrix')}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap text-[#0A3A6B] transition-colors hover:text-[#2B7A34] dark:text-[#8CC4FF] dark:hover:text-[#F5B800]"
                >
                  <Table2 className="h-3.5 w-3.5 shrink-0" />
                  Comparison Matrix
                </button>
                <span className="text-[#CBDCE8] dark:text-[#1D485C]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('matcher')}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap text-[#557585] transition-colors hover:text-[#0A3A6B] dark:text-[#8EAAB7] dark:hover:text-white"
                >
                  <Compass className="h-3.5 w-3.5 shrink-0" />
                  Matcher Quiz
                </button>
              </div>
            </div>
          </HeroEntrance>

          {/* 2-Column Institutional Hero Split */}
          <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Identity, Tagline & CTAs */}
            <div className="lg:col-span-7">
              <HeroEntrance delay={0.06}>
                <p
                  className={`font-mono text-[11px] font-bold tracking-[0.14em] uppercase ${theme.eyebrowText}`}
                >
                  ARHAM QUANT · Research Product {svc.number}
                  {svc.subHeading ? ` · ${svc.subHeading}` : ''}
                </p>
              </HeroEntrance>

              <TextReveal immediate delay={0.1} className="mt-3">
                <h1 className="font-heading text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                  {svc.name}
                </h1>
              </TextReveal>

              <HeroEntrance delay={0.16}>
                <p
                  className={`mt-3 font-prose text-base font-semibold italic leading-relaxed sm:text-lg ${theme.taglineText}`}
                >
                  {svc.shortSummary}
                </p>
                <p className="editorial-lead mt-4 max-w-[40rem]">{svc.subtitle}</p>
              </HeroEntrance>

              <HeroEntrance delay={0.22}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <NovaButton
                    label={`Enquire About ${svc.name}`}
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" />}
                    onClick={() =>
                      onNavigate('desk', {
                        deskTab: 'enquire',
                        preselectMandate: svc.name,
                      })
                    }
                    className="w-full sm:w-auto"
                  />
                  <NovaButton
                    label="Compare in Matrix"
                    variant="outline"
                    size="lg"
                    icon={<Table2 className="h-4 w-4" />}
                    onClick={() => onNavigate('matrix')}
                    className="w-full sm:w-auto"
                  />
                </div>
              </HeroEntrance>
            </div>

            {/* Right: Institutional Specification Ledger */}
            <HeroEntrance delay={0.18} className="lg:col-span-5">
              <div
                className={`arham-glass rounded-3xl border border-[#D4E2EE] border-t-4 p-6 sm:p-7 dark:border-[#1B495C] ${theme.accentTop}`}
              >
                <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#557585] uppercase dark:text-[#8EAAB7]">
                  Product Profile
                </p>

                <dl className="mt-4 divide-y divide-[#DCE7F0] border-t border-[#DCE7F0] dark:divide-[#153A4C] dark:border-[#153A4C]">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                      Risk Profile
                    </dt>
                    <dd className="text-right font-sans text-xs font-semibold text-[#052436] sm:text-[13px] dark:text-[#F4F9FA]">
                      {svc.riskLevel}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                      Approach
                    </dt>
                    <dd className="text-right font-sans text-xs font-medium text-[#253C4D] sm:text-[13px] dark:text-[#D1E3EC]">
                      {svc.deployment}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                      Horizon
                    </dt>
                    <dd className="text-right font-sans text-xs font-medium text-[#253C4D] sm:text-[13px] dark:text-[#D1E3EC]">
                      {svc.horizon}
                    </dd>
                  </div>
                  {svc.stats.map((st) => (
                    <div
                      key={`${svc.id}-${st.k}`}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="shrink-0 font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                        {st.k}
                      </dt>
                      <dd className="text-right font-sans text-xs font-medium text-[#253C4D] sm:text-[13px] dark:text-[#D1E3EC]">
                        {st.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: OVERVIEW, INTENDED ROLE & HIGHLIGHTS ── */}
      <section className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Thesis & Intended Role */}
          <ScrollReveal y={18} className="lg:col-span-7">
            <p className={`font-mono text-[11px] font-semibold tracking-[0.12em] uppercase ${theme.eyebrowText}`}>
              Product Overview
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
              {svc.tag}
            </h2>

            <div className="mt-5 max-w-[65ch] space-y-4">
              {paragraphs.map((para) => (
                <p key={para} className="editorial-body">
                  {para}
                </p>
              ))}
            </div>

            <DrawRule className="my-7 bg-[#DCE7F0] dark:bg-[#153A4C]" />

            <div className="rounded-2xl border border-[#CBE0E8] bg-white p-5 sm:p-6 dark:border-[#184154] dark:bg-[#071D2B]">
              <p className="font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                {svc.intendedRoleLabel ?? 'Intended Role'}
              </p>
              <p className="mt-2 font-prose text-sm leading-[1.75] text-[#355666] dark:text-[#C2D8E0]">
                {svc.intendedRole}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Key Highlights / Our Approach */}
          <ScrollReveal delay={0.08} y={18} className="lg:col-span-5">
            <div className="arham-glass rounded-3xl border border-[#D4E2EE] p-6 sm:p-8 dark:border-[#173D4F]">
              <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#0A3A6B] uppercase dark:text-[#8CC4FF]">
                {svc.featuresLabel ?? 'Key Highlights'}
              </p>

              <ul className="mt-5 divide-y divide-[#E2ECF4] border-t border-[#E2ECF4] font-prose text-[14px] leading-[1.72] text-[#355666] dark:divide-[#153A4C] dark:border-[#153A4C] dark:text-[#C2D8E0]">
                {svc.features.map((pt) => {
                  const dashIdx = pt.indexOf(' — ');
                  const hasLead = dashIdx > -1;
                  const lead = hasLead ? pt.slice(0, dashIdx) : '';
                  const rest = hasLead ? pt.slice(dashIdx + 3) : pt;

                  return (
                    <li key={pt} className="flex items-start gap-3 py-4 first:pt-4 last:pb-0">
                      <CheckCircle2 className={`mt-1 h-4 w-4 shrink-0 ${theme.checkIconText}`} />
                      <span>
                        {hasLead ? (
                          <>
                            <strong className="font-semibold text-[#052436] dark:text-white">
                              {lead}
                            </strong>{' '}
                            — {rest}
                          </>
                        ) : (
                          pt
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 3: HOW THIS PRODUCT WORKS (4-STEP WORKFLOW) ── */}
      <section className="border-t border-[#DCE6F0] bg-white py-12 sm:py-16 lg:py-20 dark:border-[#143748] dark:bg-[#04131E]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal y={18}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p
                  className={`font-mono text-[11px] font-semibold tracking-[0.12em] uppercase ${theme.eyebrowText}`}
                >
                  Research Sequence
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                  How {svc.name} Is Constructed &amp; Reviewed
                </h2>
              </div>
              <p className="font-mono text-[11px] text-[#557585] dark:text-[#8EAAB7]">
                {svc.coverage.join(' · ')}
              </p>
            </div>
          </ScrollReveal>

          {/* Mobile Borderless Hairline List (< md) */}
          <div className="mt-6 divide-y divide-[#DCE6F0] border-y border-[#DCE6F0] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]">
            {svc.process.map((step, idx) => (
              <div key={step.t} className="py-4">
                <div className="flex items-baseline gap-2.5">
                  <span className={`font-mono text-xs font-bold tabular-nums ${theme.stepNumText}`}>
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-[15px] font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                    {step.t}
                  </h3>
                </div>
                <p className="editorial-note mt-1.5">{step.d}</p>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet 4-Step Grid (md+) */}
          <div className="mt-8 hidden items-stretch gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
            {svc.process.map((step, idx) => (
              <ScrollReveal key={step.t} delay={idx * 0.06} y={16} className="h-full">
                <SpotlightCard className="arham-glass flex h-full flex-col rounded-2xl border border-[#C6DCE5] p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-[#173D4F]">
                  <span
                    className={`font-mono text-xs font-bold tracking-[0.08em] tabular-nums ${theme.stepNumText}`}
                  >
                    Step 0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                    {step.t}
                  </h3>
                  <p className="editorial-note mt-2.5">{step.d}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: SUBSCRIBER RESEARCH DELIVERY ── */}
      <section className="border-t border-[#DCE6F0] py-12 sm:py-16 lg:py-20 dark:border-[#143748]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal y={18}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2E7412] uppercase dark:text-[#63B631]">
                  Subscriber Research Delivery
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#0A3A6B] sm:text-3xl dark:text-[#F4F9FA]">
                  What Every {svc.name} Subscription Includes
                </h2>
              </div>
              <p className="max-w-md font-prose text-xs font-normal leading-relaxed text-[#557585] sm:text-sm dark:text-[#8EAAB7]">
                Published research, periodic updates, and view notices are delivered strictly
                through verified official channels.
              </p>
            </div>
          </ScrollReveal>

          {/* Mobile Clean Borderless Deliverables List (< md) */}
          <div className="mt-6 divide-y divide-[#DCE6F0] border-y border-[#DCE6F0] md:hidden dark:divide-[#153A4C] dark:border-[#153A4C]">
            {DELIVERABLES.map((item) => (
              <div key={item.number} className="py-4">
                <h3 className="font-heading text-[15px] font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                  {item.title}
                </h3>
                <p className="editorial-note mt-1.5">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Five Deliverables Cards (md+) */}
          <div className="mt-8 hidden items-stretch gap-5 md:grid md:grid-cols-2 lg:grid-cols-5">
            {DELIVERABLES.map((item, idx) => (
              <ScrollReveal key={item.number} delay={idx * 0.05} y={16} className="h-full">
                <SpotlightCard className="arham-glass flex h-full flex-col justify-between rounded-2xl border border-[#C6DCE5] p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-[#173D4F]">
                  <div>
                    <h3 className="font-heading text-base font-bold tracking-[-0.02em] text-[#052436] dark:text-[#F4F9FA]">
                      {item.title}
                    </h3>
                    <p className="editorial-note mt-2.5 sm:mt-3">{item.text}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: NEXT-PAGE TRANSITION ── */}
      <NextPageTransition
        key={nextPortal.key}
        nextSectionLabel={nextPortal.nextSectionLabel}
        nextPageTitle={nextPortal.nextPageTitle}
        nextPageSubtitle={nextPortal.nextPageSubtitle}
        primaryCtaLabel={nextPortal.primaryCtaLabel}
        onNext={nextPortal.onNext}
        previewItems={nextPortal.previewItems}
      />
    </div>
  );
}
