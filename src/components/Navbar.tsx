import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavigateFn, PageId, RouteOptions } from '../types/navigation';
import ArhamLogo from './ArhamLogo';
import { NovaButton, ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: NavigateFn;
}

interface NavSubItem {
  label: string;
  desc: string;
  page: PageId;
  options?: RouteOptions;
}

interface NavGroup {
  id: PageId;
  label: string;
  mobileLabel: string;
  items?: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home' },
  { id: 'process', label: 'How We Research', mobileLabel: 'Research' },
  {
    id: 'mandates',
    label: 'Strategies',
    mobileLabel: 'Strategies',
    items: [
      {
        label: 'SANKALP, EDGE & SHIFT',
        desc: 'Stock-SIP, growth-based, and ETF-focused strategies compared side by side',
        page: 'mandates',
        options: { mandatesTab: 'services' },
      },
      {
        label: 'Strategy Matcher Quiz',
        desc: '3-step alignment across role, volatility tolerance, and capital cadence',
        page: 'mandates',
        options: { mandatesTab: 'matcher' },
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Research Tools',
    mobileLabel: 'Tools',
    items: [
      {
        label: 'NSE Stock Score',
        desc: '5-factor quantitative screen (0–100) across 42 NSE companies in FORT view',
        page: 'analytics',
        options: { analyticsTab: 'scorecard' },
      },
      {
        label: 'Sample Research Report',
        desc: 'Inspect hypothetical company reports with entry zones, risk, and exit rules',
        page: 'analytics',
        options: { analyticsTab: 'report' },
      },
      {
        label: 'SANKALP Predictor',
        desc: 'See how SANKALP works and simulate potential monthly stock-SIP outcomes & XIRR',
        page: 'analytics',
        options: { analyticsTab: 'predictor' },
      },
    ],
  },
  {
    id: 'desk',
    label: 'Governance',
    mobileLabel: 'Enquire',
    items: [
      {
        label: 'Onboarding & Enquiry',
        desc: '5-step SEBI onboarding sequence and private research enquiry desk',
        page: 'desk',
        options: { deskTab: 'enquire' },
      },
      {
        label: 'SEBI Investor Charter',
        desc: 'Investor rights, obligations, and copyable regulatory identification ledger',
        page: 'desk',
        options: { deskTab: 'charter' },
      },
      {
        label: 'Disclosures & Grievances',
        desc: 'Annexure-B complaint tables and SCORES / SMART ODR escalation',
        page: 'desk',
        options: { deskTab: 'disclosures' },
      },
      {
        label: 'Research FAQs',
        desc: 'Searchable answers on SEBI compliance, strategies, and FORT methodology',
        page: 'desk',
        options: { deskTab: 'faqs' },
      },
    ],
  },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState<PageId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const go = (page: PageId, options?: RouteOptions) => {
    onNavigate(page, options);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-[#DCE6F0] bg-[#F7F9FC]/90 shadow-[0_12px_36px_-20px_rgba(10,58,107,0.18)] dark:border-[#1A4356] dark:bg-[#031018]/88 dark:shadow-[0_12px_36px_-20px_rgba(0,0,0,0.68)]'
          : 'border-[#E6ECF3] bg-[#F7F9FC]/80 dark:border-[#143748]/80 dark:bg-[#031018]/78'
      }`}
    >
      {/* Primary Top Bar */}
      <div
        className={`mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 transition-all duration-300 sm:gap-8 sm:px-10 ${
          scrolled ? 'h-[56px] sm:h-[66px]' : 'h-[58px] sm:h-[74px]'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex min-w-0 shrink items-center focus-visible:outline-none"
          aria-label="ARHAM QUANT Home"
        >
          <ArhamLogo size="sm" surface="auto" />
        </button>

        {/* Zone 2: Desktop Navigation (lg+) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_GROUPS.map((group) => {
            const isActive = currentPage === group.id;
            const isOpen = openMenu === group.id;
            const hasSub = Boolean(group.items?.length);

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => hasSub && setOpenMenu(group.id)}
                onMouseLeave={() => hasSub && setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!hasSub) {
                      go(group.id);
                    } else if (isOpen) {
                      go(group.id);
                    } else {
                      setOpenMenu(group.id);
                    }
                  }}
                  aria-expanded={hasSub ? isOpen : undefined}
                  className={`relative inline-flex items-center gap-1.5 py-2 font-sans text-[13px] font-semibold tracking-[0.005em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#052436] dark:text-white'
                      : 'text-[#446372] hover:text-[#052436] dark:text-[#9BB8C4] dark:hover:text-white'
                  }`}
                >
                  <span>{group.label}</span>
                  {hasSub && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 text-[#052436] dark:text-[#F5B800]'
                          : 'text-[#6A8896] dark:text-[#7E9FAD]'
                      }`}
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="arham-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] bg-[#D49800] dark:bg-[#F5B800]"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {hasSub && isOpen && group.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full left-0 z-50 w-[340px] pt-3"
                    >
                      <div className="divide-y divide-[#E6EFF3] border border-[#CFE0E8] bg-white/96 shadow-[0_24px_60px_-20px_rgba(3,16,24,0.28)] backdrop-blur-md dark:divide-[#153A4C] dark:border-[#1E4F63] dark:bg-[#051824]/96 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                        {group.items.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => go(sub.page, sub.options)}
                            className="group flex w-full flex-col px-5 py-3.5 text-left transition-colors hover:bg-[#F3F8FA] dark:hover:bg-[#0A2C3E]"
                          >
                            <span className="flex items-center justify-between text-[13px] font-semibold text-[#062535] group-hover:text-[#0A4E55] dark:text-[#F4F9FA] dark:group-hover:text-[#F5B800]">
                              {sub.label}
                              <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-[#D49800] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:text-[#F5B800]" />
                            </span>
                            <span className="mt-1 font-prose text-xs font-normal leading-relaxed text-[#577483] dark:text-[#8EAAB7]">
                              {sub.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#CBDCE4] bg-white/90 text-[#052436] transition-colors hover:border-[#D49800] hover:text-[#A87600] sm:h-10 sm:w-10 dark:border-[#245A70] dark:bg-[#082231]/90 dark:text-[#F4F9FA] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <NovaButton
            label="Make an Enquiry"
            variant="petrol-light"
            size="sm"
            onClick={() => go('desk', { deskTab: 'enquire' })}
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 font-sans text-xs font-semibold transition-colors lg:hidden ${
              mobileOpen
                ? 'border-[#0A3A6B] bg-[#0A3A6B] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                : 'border-[#B9D0DE] bg-white/95 text-[#052436] dark:border-[#245A70] dark:bg-[#082231]/95 dark:text-[#F4F9FA]'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Always-Visible Mobile Quick-Navigation Strip (< lg) so all 5 pages are 1-tap visible on phones */}
      <nav
        aria-label="Mobile quick navigation"
        className="border-t border-[#DCE6F0]/90 bg-[#F7F9FC]/92 lg:hidden dark:border-[#153A4C]/90 dark:bg-[#031018]/92"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1360px] items-center justify-between gap-1 overflow-x-auto px-2 sm:justify-start sm:gap-2 sm:px-6">
          {NAV_GROUPS.map((group) => {
            const isActive = currentPage === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() =>
                  group.id === 'desk'
                    ? go('desk', { deskTab: 'enquire' })
                    : go(group.id)
                }
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[40px] shrink-0 items-center px-2.5 py-2 font-sans text-[12px] font-semibold whitespace-nowrap transition-colors sm:px-3.5 ${
                  isActive
                    ? 'text-[#0A3A6B] dark:text-[#F5B800]'
                    : 'text-[#4B6A7A] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white'
                }`}
              >
                {group.mobileLabel}
                {isActive && (
                  <span className="absolute right-1.5 bottom-0 left-1.5 h-[2.5px] bg-[#D49800] dark:bg-[#F5B800]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Live Scroll Reading Progress Hairline */}
      <ScrollProgressBar />

      {/* Full Mobile Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[99px] bottom-0 z-[60] overflow-y-auto border-t border-[#DCE7EC] bg-[#F7F9FC]/98 px-5 py-6 shadow-2xl backdrop-blur-xl lg:hidden dark:border-[#173E50] dark:bg-[#031018]/98"
          >
            <div className="mx-auto max-w-lg space-y-5 pb-12">
              {NAV_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="border-b border-[#DCE7EC] pb-4 last:border-b-0 dark:border-[#153A4C]"
                >
                  <button
                    type="button"
                    onClick={() => go(group.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between py-1 font-heading text-base font-bold ${
                      currentPage === group.id
                        ? 'text-[#0A3A6B] dark:text-[#F5B800]'
                        : 'text-[#0D2236] dark:text-[#E8F2F5]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#D49800] dark:text-[#F5B800]" />
                  </button>
                  {group.items && (
                    <div className="mt-1.5 grid gap-1 pl-3">
                      {group.items.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => go(sub.page, sub.options)}
                          className="flex flex-col rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-white/80 dark:hover:bg-[#0A293A]/80"
                        >
                          <span className="font-sans text-[13px] font-semibold text-[#0D2236] dark:text-[#F4F9FA]">
                            {sub.label}
                          </span>
                          <span className="mt-0.5 font-prose text-[11.5px] leading-snug text-[#53707E] dark:text-[#8EAAB7]">
                            {sub.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-2">
                <NovaButton
                  label="Make an Enquiry"
                  variant="gold"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => go('desk', { deskTab: 'enquire' })}
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
