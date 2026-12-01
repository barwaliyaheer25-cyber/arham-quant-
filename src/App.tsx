import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gauge, Lock, LogOut } from 'lucide-react';
import { FIRM } from './data/researchData';
import {
  AnalyticsTab,
  DeskTab,
  MandatesTab,
  NavigateFn,
  PageId,
  RouteOptions,
} from './types/navigation';
import ArhamLogo from './components/ArhamLogo';
import GovernanceDeskPage from './components/GovernanceDeskPage';
import HeroRisingGraph from './components/HeroRisingGraph';
import HomePage from './components/HomePage';
import MandatesPage from './components/MandatesPage';
import Navbar from './components/Navbar';
import PortfolioLoginModal, {
  signOutPortalUser,
  usePortalUser,
} from './components/PortfolioLoginModal';
import PortfolioReviewTool from './components/PortfolioReviewTool';
import QuantTerminalPage from './components/QuantTerminalPage';
import ResearchProcessPage from './components/ResearchProcessPage';
import { HeroEntrance, NovaButton, TextReveal } from './components/MotionPrimitives';

const VALID_PAGES: PageId[] = ['home', 'process', 'analytics', 'mandates', 'desk', 'portfolio'];

function parseInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const user = usePortalUser();
  const [page, setPage] = useState<PageId>(parseInitialPage);
  const [analyticsTab, setAnalyticsTab] = useState<AnalyticsTab>('scorecard');
  const [mandatesTab, setMandatesTab] = useState<MandatesTab>('services');
  const [deskTab, setDeskTab] = useState<DeskTab>('enquire');
  const [preselectedMandate, setPreselectedMandate] = useState<string | undefined>(undefined);
  const [prefilledNotes, setPrefilledNotes] = useState<string | undefined>(undefined);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseInitialPage();
      setPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate: NavigateFn = useCallback((nextPage: PageId, options?: RouteOptions) => {
    if (options?.analyticsTab) setAnalyticsTab(options.analyticsTab);
    if (options?.mandatesTab) setMandatesTab(options.mandatesTab);
    if (options?.deskTab) setDeskTab(options.deskTab);
    if (options?.preselectMandate) setPreselectedMandate(options.preselectMandate);
    if (options?.prefillNotes !== undefined) setPrefilledNotes(options.prefillNotes);

    setPage(nextPage);
    if (window.location.hash !== `#${nextPage}`) {
      window.history.pushState(null, '', `#${nextPage}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePortfolioRatingClick = () => {
    if (user) {
      navigate('portfolio');
    } else {
      setLoginModalOpen(true);
    }
  };

  const handleSignOut = () => {
    signOutPortalUser();
    if (page === 'portfolio') {
      navigate('home');
    }
  };

  const showFloatingRatingCta = page !== 'portfolio';

  return (
    <div className="relative flex min-h-screen flex-col bg-transparent text-[#052436] transition-colors duration-300 dark:text-[#F4F9FA]">
      {/* Fixed full-viewport rising gold compounding graph behind all scrolling translucent content */}
      <HeroRisingGraph />

      <Navbar currentPage={page} onNavigate={navigate} />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {page === 'home' && <HomePage onNavigate={navigate} />}

            {page === 'process' && <ResearchProcessPage onNavigate={navigate} />}

            {page === 'analytics' && (
              <QuantTerminalPage
                activeTab={analyticsTab}
                onChangeTab={setAnalyticsTab}
                onNavigate={navigate}
              />
            )}

            {page === 'mandates' && (
              <MandatesPage
                activeTab={mandatesTab}
                onChangeTab={setMandatesTab}
                onNavigate={navigate}
              />
            )}

            {page === 'desk' && (
              <GovernanceDeskPage
                activeTab={deskTab}
                onChangeTab={setDeskTab}
                preselectedMandate={preselectedMandate}
                prefilledNotes={prefilledNotes}
              />
            )}

            {page === 'portfolio' && (
              <div className="min-h-[84vh] bg-transparent pb-20 text-[#052436] sm:pb-24 dark:text-[#F4F9FA]">
                <section className="bg-arham-hero-glow border-b border-[#CBE0E8]/80 dark:border-[#143748]/80">
                  <div className="mx-auto max-w-[1360px] px-4 pt-10 pb-8 sm:px-10 sm:pt-18 sm:pb-10">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <HeroEntrance delay={0.04}>
                          <p className="editorial-kicker">ARHAM QUANT · Member Portfolio Rating</p>
                        </HeroEntrance>
                        <TextReveal immediate delay={0.08} className="mt-3">
                          <h1 className="font-heading text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#052436] dark:text-[#F4F9FA]">
                            Portfolio Rating
                          </h1>
                        </TextReveal>
                      </div>

                      {user && (
                        <div className="arham-glass flex items-center gap-3 self-start rounded-sm border border-[#CBE0E8] px-4 py-2.5 sm:self-auto dark:border-[#1E4F63]">
                          <div className="min-w-0">
                            <p className="truncate font-sans text-xs font-semibold text-[#052436] dark:text-white">
                              {user.name}
                            </p>
                            <p className="truncate font-mono text-[10.5px] text-[#557585] dark:text-[#8EAAB7]">
                              {user.email}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleSignOut}
                            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-sm border border-[#C4DBE4] bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-[#355666] transition-colors hover:border-rose-500 hover:text-rose-600 dark:border-[#1E4F63] dark:bg-[#051824]/80 dark:text-[#B4CCD5] dark:hover:border-rose-400 dark:hover:text-rose-300"
                          >
                            <LogOut className="h-3.5 w-3.5" />
                            Sign Out
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                <div className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-10 sm:pt-12">
                  {user ? (
                    <PortfolioReviewTool onNavigate={navigate} />
                  ) : (
                    <div className="arham-glass mx-auto max-w-xl rounded-2xl border border-[#C6DCE5] p-8 text-center sm:p-10 dark:border-[#1E4F63]">
                      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] dark:border-[#F5B800]/45 dark:bg-[#F5B800]/15 dark:text-[#F5B800]">
                        <Lock className="h-5 w-5" />
                      </span>
                      <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#052436] dark:text-white">
                        Sign in to access Portfolio Rating
                      </h2>
                      <p className="editorial-note mx-auto mt-2.5 max-w-[44ch]">
                        Log in to your ARHAM QUANT account to evaluate your portfolio allocation,
                        concentration risks, and strategy alignment.
                      </p>
                      <div className="mt-6 flex justify-center">
                        <NovaButton
                          label="Log In to Continue"
                          variant="gold"
                          size="md"
                          icon={<ArrowRight className="h-4 w-4" />}
                          onClick={() => setLoginModalOpen(true)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Portfolio Rating Quick Action — prompts login if signed out */}
      <AnimatePresence>
        {showFloatingRatingCta && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-4 z-40 sm:right-7 sm:bottom-7"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePortfolioRatingClick}
              aria-haspopup={user ? undefined : 'dialog'}
              className="group arham-glass flex items-center gap-2.5 rounded-sm border border-[#B9D2DC] px-3.5 py-2.5 text-left shadow-[0_14px_36px_-12px_rgba(5,36,54,0.28)] transition-colors hover:border-[#D49800] sm:gap-3 sm:px-4 sm:py-3 dark:border-[#245A70] dark:shadow-[0_18px_48px_-14px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(245,184,0,0.3)] dark:hover:border-[#F5B800]"
              aria-label={user ? 'Open Portfolio Rating' : 'Sign in for Portfolio Rating'}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] transition-colors group-hover:bg-[#F5B800] group-hover:text-[#031018] dark:border-[#F5B800]/45 dark:bg-[#0A2B3D]/80 dark:text-[#F5B800]">
                <Gauge className="h-4 w-4" />
              </span>
              <span className="pr-0.5 sm:pr-1">
                <span className="block font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#A87600] uppercase sm:text-[10px] dark:text-[#F5B800]">
                  {user ? 'Signed In' : 'Member Login'}
                </span>
                <span className="flex items-center gap-1.5 font-sans text-xs font-semibold text-[#052436] dark:text-[#F4F9FA]">
                  Portfolio Rating
                  <ArrowRight className="h-3.5 w-3.5 text-[#5A7B8A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#A87600] dark:text-[#88A8B6] dark:group-hover:text-[#F5B800]" />
                </span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sign In Modal for Portfolio Rating */}
      <PortfolioLoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSignedIn={() => {
          setLoginModalOpen(false);
          navigate('portfolio');
        }}
      />

      {/* Dual-Theme Translucent Institutional Footer */}
      <footer className="bg-arham-petrol-deep relative z-10 border-t border-[#CBE0E8] text-[#052436] dark:border-[#173D4F] dark:text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-10 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ArhamLogo size="md" surface="auto" />
              <p className="mt-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0A3A6B] uppercase dark:text-[#F5B800]">
                {FIRM.tagline}
              </p>
              <p className="mt-3 max-w-sm font-prose text-[13.5px] font-normal leading-[1.8] text-[#456676] dark:text-[#9BB8C4]">
                Independent SEBI-registered equity and ETF research combining quantitative
                screening with analyst-led qualitative validation. Research only—no fund custody or
                trade execution.
              </p>
              <p className="mt-4 font-mono text-[11px] font-medium text-[#A87600] dark:text-[#F5B800]">
                SEBI RA: {FIRM.sebiReg} · BSE: {FIRM.bseEnlistment}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#A87600] dark:text-[#F5B800]">
                  Research &amp; Tools
                </p>
                <ul className="mt-4 space-y-2.5 text-[#3B5C6C] dark:text-[#B4CCD5]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('process')}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      How We Research (FORT)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('analytics', { analyticsTab: 'scorecard' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      NSE Stock Score
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('analytics', { analyticsTab: 'report' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      Sample Research Report
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('analytics', { analyticsTab: 'predictor' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      SANKALP Predictor
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold text-[#A87600] dark:text-[#F5B800]">
                  Strategies
                </p>
                <ul className="mt-4 space-y-2.5 text-[#3B5C6C] dark:text-[#B4CCD5]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('mandates', { mandatesTab: 'services' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      SANKALP · EDGE · SHIFT
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('mandates', { mandatesTab: 'matcher' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      Strategy Matcher Quiz
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] font-semibold text-[#A87600] dark:text-[#F5B800]">
                  Governance &amp; Desk
                </p>
                <ul className="mt-4 space-y-2.5 text-[#3B5C6C] dark:text-[#B4CCD5]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'enquire' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      Onboarding &amp; Enquiry
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'charter' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      SEBI Investor Charter
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'disclosures' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      Disclosures &amp; Grievances
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'faqs' })}
                      className="transition-colors hover:text-[#052436] dark:hover:text-white"
                    >
                      Research FAQs
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#CBE0E8] pt-6 font-prose text-xs font-normal leading-[1.8] text-[#507080] sm:mt-12 dark:border-[#153646] dark:text-[#84A3B0]">
            <p>
              <strong className="font-sans text-[11px] font-semibold tracking-[0.04em] text-[#052436] uppercase dark:text-[#D7E6EC]">
                Standard SEBI Statutory Warning:
              </strong>{' '}
              Investment in securities market are subject to market risks. Read all the related
              documents carefully before investing. Registration granted by SEBI and certification
              from NISM in no way guarantee performance of the intermediary or provide any
              assurance of returns to investors. All charts, sample reports, ratings, and simulation
              outputs on this website are illustrative educational tools only.
            </p>
            <p className="mt-3 font-sans text-[11px] text-[#5E7E8D] dark:text-[#638391]">
              © {new Date().getFullYear()} {FIRM.brand} ({FIRM.registeredName}). All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
