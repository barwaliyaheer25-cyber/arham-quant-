import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Gauge, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavigateFn, PageId, RouteOptions } from '../types/navigation';
import ArhamLogo from './ArhamLogo';
import { NovaButton, ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: NavigateFn;
  onOpenPortfolioRating?: () => void;
  isPortalSignedIn?: boolean;
}

interface NavSubItem {
  label: string;
  desc: string;
  page: PageId;
  options?: RouteOptions;
}

interface NavGroup {
  id: PageId;
  matchPages?: PageId[];
  label: string;
  items?: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  { id: 'home', label: 'Home' },
  {
    id: 'matrix',
    matchPages: ['sankalp', 'edge', 'shift', 'matrix', 'matcher', 'mandates'],
    label: 'Products',
    items: [
      {
        label: 'SANKALP',
        desc: 'Monthly stock recommendation focused on long-term compounding',
        page: 'sankalp',
      },
      {
        label: 'EDGE',
        desc: 'Fundamental strength paired with price momentum across up to 15 stocks',
        page: 'edge',
      },
      {
        label: 'SHIFT',
        desc: 'Value & contrarian sector allocation through liquid ETFs',
        page: 'shift',
      },
      {
        label: 'Product Comparison Matrix',
        desc: 'Compare SANKALP, EDGE, and SHIFT side by side across all parameters',
        page: 'matrix',
      },
      {
        label: 'Product Matcher Quiz',
        desc: '3-step alignment across objective, style, and portfolio usage',
        page: 'matcher',
      },
    ],
  },
  {
    id: 'desk',
    label: 'Governance',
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
        desc: 'Searchable answers on SEBI compliance, products, and FORT methodology',
        page: 'desk',
        options: { deskTab: 'faqs' },
      },
    ],
  },
];

export default function Navbar({
  currentPage,
  onNavigate,
  onOpenPortfolioRating,
  isPortalSignedIn = false,
}: NavbarProps) {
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

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const go = (page: PageId, options?: RouteOptions) => {
    onNavigate(page, options);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b transition-shadow duration-300 ${
        scrolled
          ? 'border-[#D5E3F0] bg-white shadow-[0_12px_32px_-22px_rgba(10,58,107,0.2)] dark:border-[#1A4356] dark:bg-[#031018] dark:shadow-[0_14px_38px_-20px_rgba(0,0,0,0.75)]'
          : 'border-[#E6ECF3] bg-white dark:border-[#143748] dark:bg-[#031018]'
      }`}
    >
      {/* Primary Top Bar */}
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-5 sm:h-[72px] sm:gap-6 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex min-w-0 shrink cursor-pointer items-center rounded-xl py-1 focus-visible:outline-none"
          aria-label="ARHAM QUANT Home"
        >
          <ArhamLogo size="sm" surface="auto" />
        </button>

        {/* Zone 2: Desktop Navigation (lg+) */}
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {NAV_GROUPS.map((group) => {
            const isActive = group.matchPages
              ? group.matchPages.includes(currentPage)
              : currentPage === group.id;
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
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-sans text-[13.5px] font-semibold tracking-[0.005em] whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-[#EAF1FB] text-[#0A3A6B] dark:bg-[#0D2A3D] dark:text-white'
                      : 'text-[#446372] hover:bg-[#EAF1FB]/65 hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:bg-[#0B2435]/70 dark:hover:text-white'
                  }`}
                >
                  <span>{group.label}</span>
                  {hasSub && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 text-[#0A3A6B] dark:text-[#F5B800]'
                          : 'text-[#6A8896] dark:text-[#7E9FAD]'
                      }`}
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="arham-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute right-4 -bottom-0.5 left-4 h-[2.5px] rounded-full bg-[#D49800] dark:bg-[#F5B800]"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {hasSub && isOpen && group.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full left-0 z-50 w-[360px] pt-3"
                    >
                      <div className="space-y-1 rounded-2xl border border-[#D4E2EE] bg-white/98 p-2 shadow-[0_24px_60px_-18px_rgba(4,47,71,0.24)] backdrop-blur-xl dark:border-[#1E4F63] dark:bg-[#051824]/98 dark:shadow-[0_28px_64px_-20px_rgba(0,0,0,0.88)]">
                        {group.items.map((sub) => {
                          const isSubActive = !sub.options && currentPage === sub.page;
                          return (
                            <button
                              key={sub.label}
                              type="button"
                              onClick={() => go(sub.page, sub.options)}
                              className={`group flex w-full cursor-pointer flex-col rounded-xl px-4 py-2.5 text-left transition-colors ${
                                isSubActive
                                  ? 'bg-[#EAF1FB] dark:bg-[#0A2C3E]'
                                  : 'hover:bg-[#EAF1FB]/75 dark:hover:bg-[#0A2C3E]'
                              }`}
                            >
                              <span
                                className={`flex items-center justify-between text-[13px] font-semibold ${
                                  isSubActive
                                    ? 'text-[#2B7A34] dark:text-[#F5B800]'
                                    : 'text-[#0A3A6B] group-hover:text-[#2B7A34] dark:text-[#F4F9FA] dark:group-hover:text-[#F5B800]'
                                }`}
                              >
                                {sub.label}
                                <ArrowRight
                                  className={`h-3.5 w-3.5 text-[#2B7A34] transition-all duration-200 dark:text-[#F5B800] ${
                                    isSubActive
                                      ? 'translate-x-0 opacity-100'
                                      : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                                  }`}
                                />
                              </span>
                              <span className="mt-0.5 font-prose text-xs font-normal leading-relaxed text-[#577483] dark:text-[#8EAAB7]">
                                {sub.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Desktop Primary Action + Clean Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CBDCE4] bg-white/95 text-[#0A3A6B] shadow-[0_2px_8px_-4px_rgba(10,58,107,0.18)] transition-all hover:border-[#D49800] hover:text-[#A87600] sm:h-10 sm:w-10 dark:border-[#245A70] dark:bg-[#082231]/95 dark:text-[#F5B800] dark:hover:border-[#F5B800] dark:hover:bg-[#0B2D40]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="inline-flex"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <div className="hidden lg:block">
            <NovaButton
              label="Make an Enquiry"
              variant="primary"
              size="sm"
              onClick={() => go('desk', { deskTab: 'enquire' })}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border font-sans text-xs font-semibold transition-colors sm:h-10 sm:w-auto sm:px-3.5 lg:hidden ${
              mobileOpen
                ? 'border-[#0A3A6B] bg-[#0A3A6B] text-white dark:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018]'
                : 'border-[#B9D0DE] bg-white/95 text-[#0A3A6B] dark:border-[#245A70] dark:bg-[#082231]/95 dark:text-[#F4F9FA]'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="hidden sm:inline">{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Live Scroll Reading Progress Hairline */}
      <ScrollProgressBar />

      {/* Clean Mobile Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto border-t border-[#DCE7EC] bg-[#F7F9FC]/98 px-5 py-6 shadow-2xl backdrop-blur-xl sm:top-[72px] sm:px-6 lg:hidden dark:border-[#173E50] dark:bg-[#031018]/98"
          >
            <div className="mx-auto max-w-lg space-y-3.5 pb-[max(4rem,env(safe-area-inset-bottom))]">
              {NAV_GROUPS.map((group) => {
                const isGroupActive = group.matchPages
                  ? group.matchPages.includes(currentPage)
                  : currentPage === group.id;

                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-[#D8E5EE] bg-white/90 p-4 shadow-[0_6px_20px_-14px_rgba(10,58,107,0.14)] dark:border-[#173E50] dark:bg-[#071E2C]/90"
                  >
                    <button
                      type="button"
                      onClick={() => go(group.id)}
                      className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between font-heading text-base font-bold ${
                        isGroupActive
                          ? 'text-[#0A3A6B] dark:text-[#F5B800]'
                          : 'text-[#0D2236] dark:text-[#E8F2F5]'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#2B7A34] dark:text-[#F5B800]" />
                    </button>
                    {group.items && (
                      <div className="mt-2 grid gap-1.5 border-t border-[#E6EFF3] pt-2.5 dark:border-[#153A4C]">
                        {group.items.map((sub) => {
                          const isSubActive = !sub.options && currentPage === sub.page;
                          return (
                            <button
                              key={sub.label}
                              type="button"
                              onClick={() => go(sub.page, sub.options)}
                              className={`flex cursor-pointer flex-col rounded-xl px-3 py-2 text-left transition-colors ${
                                isSubActive
                                  ? 'bg-[#EAF1FB] dark:bg-[#0A293A]'
                                  : 'hover:bg-[#EAF1FB]/75 dark:hover:bg-[#0A293A]'
                              }`}
                            >
                              <span
                                className={`font-sans text-[13px] font-semibold ${
                                  isSubActive
                                    ? 'text-[#2B7A34] dark:text-[#F5B800]'
                                    : 'text-[#0A3A6B] dark:text-[#F4F9FA]'
                                }`}
                              >
                                {sub.label}
                              </span>
                              <span className="mt-0.5 font-prose text-[11.5px] leading-snug text-[#53707E] dark:text-[#8EAAB7]">
                                {sub.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="space-y-3 pt-2">
                {onOpenPortfolioRating && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenPortfolioRating();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#D8E5EE] bg-white px-4 py-3.5 text-left shadow-[0_6px_20px_-14px_rgba(10,58,107,0.14)] transition-colors hover:border-[#D49800] dark:border-[#173E50] dark:bg-[#071E2C] dark:hover:border-[#F5B800]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] dark:border-[#F5B800]/45 dark:bg-[#0A2B3D] dark:text-[#F5B800]">
                        <Gauge className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] font-semibold tracking-[0.12em] text-[#A87600] uppercase dark:text-[#F5B800]">
                          {isPortalSignedIn ? 'Signed In' : 'Member Login'}
                        </span>
                        <span className="block font-sans text-sm font-bold text-[#0A3A6B] dark:text-[#F4F9FA]">
                          Portfolio Rating
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#5A7B8A] dark:text-[#88A8B6]" />
                  </button>
                )}

                <NovaButton
                  label="Make an Enquiry"
                  variant="primary"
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
