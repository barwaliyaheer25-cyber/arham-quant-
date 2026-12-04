import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gauge, Lock, LogOut } from 'lucide-react';
import { FIRM } from './data/researchData';
import {
  DeskTab,
  MandatesTab,
  NavigateFn,
  PageId,
  RouteOptions,
} from './types/navigation';
import ArhamLogo from './components/ArhamLogo';
import GovernanceDeskPage from './components/GovernanceDeskPage';
import HomePage from './components/HomePage';
import MandatesPage from './components/MandatesPage';
import Navbar from './components/Navbar';
import PortfolioLoginModal, {
  signOutPortalUser,
  usePortalUser,
} from './components/PortfolioLoginModal';
import PortfolioReviewTool from './components/PortfolioReviewTool';
import { HeroEntrance, NovaButton, TextReveal } from './components/MotionPrimitives';

const VALID_PAGES: PageId[] = ['home', 'mandates', 'desk', 'portfolio'];

function parseInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const user = usePortalUser();
  const [page, setPage] = useState<PageId>(parseInitialPage);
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
    const safePage: PageId =
      nextPage === 'analytics' || nextPage === 'process' || nextPage === 'about'
        ? 'home'
        : nextPage;
    if (options?.mandatesTab) setMandatesTab(options.mandatesTab);
    if (options?.deskTab) setDeskTab(options.deskTab);
    if (options?.preselectMandate) setPreselectedMandate(options.preselectMandate);
    if (options?.prefillNotes !== undefined) setPrefilledNotes(options.prefillNotes);

    setPage(safePage);
    if (window.location.hash !== `#${safePage}`) {
      window.history.pushState(null, '', `#${safePage}`);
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
    <div className="relative flex min-h-screen flex-col bg-[#F7F9FC] text-[#052436] transition-colors duration-300 dark:bg-[#031018] dark:text-[#F4F9FA]">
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
                onNavigate={navigate}
                preselectedMandate={preselectedMandate}
                prefilledNotes={prefilledNotes}
              />
            )}

            {page === 'portfolio' && (
              <div className="min-h-[84vh] bg-transparent pb-20 text-[#052436] sm:pb-24 dark:text-[#F4F9FA]">
                <section className="border-b border-[#D8E5F0] bg-white dark:border-[#143748] dark:bg-[#04131E]">
                  <div className="mx-auto max-w-[1360px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <HeroEntrance delay={0.04}>
                          <span className="inline-flex items-center rounded-full border border-[#E6D08A]/75 bg-[#FFF6DC] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A7200] uppercase dark:border-[#F5B800]/30 dark:bg-[#2B2410] dark:text-[#F5B800]">
                            ARHAM QUANT · Member Portfolio Rating
                          </span>
                        </HeroEntrance>
                        <TextReveal immediate delay={0.08} className="mt-4">
                          <h1 className="font-heading text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A3A6B] dark:text-[#F4F9FA]">
                            Portfolio Rating
                          </h1>
                        </TextReveal>
                      </div>

                      {user && (
                        <div className="arham-glass flex items-center gap-3 self-start rounded-full border border-[#CBE0E8] px-5 py-2.5 sm:self-auto dark:border-[#1E4F63]">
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
                            className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#C4DBE4] bg-white/80 px-3.5 py-1 font-mono text-[11px] font-medium text-[#355666] transition-colors hover:border-rose-500 hover:text-rose-600 dark:border-[#1E4F63] dark:bg-[#051824]/80 dark:text-[#B4CCD5] dark:hover:border-rose-400 dark:hover:text-rose-300"
                          >
                            <LogOut className="h-3.5 w-3.5" />
                            Sign Out
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                <div className="mx-auto max-w-[1360px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12">
                  {user ? (
                    <PortfolioReviewTool onNavigate={navigate} />
                  ) : (
                    <div className="arham-glass mx-auto max-w-xl rounded-3xl border border-[#C6DCE5] p-8 text-center sm:p-10 dark:border-[#1E4F63]">
                      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] dark:border-[#F5B800]/45 dark:bg-[#F5B800]/15 dark:text-[#F5B800]">
                        <Lock className="h-5 w-5" />
                      </span>
                      <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#052436] dark:text-white">
                        Sign in to access Portfolio Rating
                      </h2>
                      <p className="editorial-note mx-auto mt-2.5 max-w-[44ch]">
                        Log in to your ARHAM QUANT account to evaluate your portfolio allocation,
                        concentration risks, and product alignment.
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

      {/* Floating Rounded Pill Portfolio Rating Quick Action */}
      <AnimatePresence>
        {showFloatingRatingCta && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-7 sm:bottom-7"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePortfolioRatingClick}
              aria-haspopup={user ? undefined : 'dialog'}
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-[#C6D8E6] bg-white/95 py-2 pr-4 pl-2.5 text-left shadow-[0_16px_38px_-12px_rgba(4,47,71,0.32)] backdrop-blur-xl transition-colors hover:border-[#D49800] sm:gap-3 sm:py-2.5 sm:pr-5 sm:pl-3 dark:border-[#245A70] dark:bg-[#071E2C]/95 dark:shadow-[0_18px_48px_-14px_rgba(0,0,0,0.88),0_0_24px_-8px_rgba(245,184,0,0.28)] dark:hover:border-[#F5B800]"
              aria-label={user ? 'Open Portfolio Rating' : 'Sign in for Portfolio Rating'}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] transition-colors group-hover:bg-[#F5B800] group-hover:text-[#031018] dark:border-[#F5B800]/45 dark:bg-[#0A2B3D]/80 dark:text-[#F5B800]">
                <Gauge className="h-4 w-4" />
              </span>
              <span className="pr-0.5">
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

      {/* Institutional Navy Footer */}
      <footer className="relative z-10 rounded-t-[28px] border-t border-white/10 bg-[#062845] text-white shadow-[0_-18px_48px_-28px_rgba(4,47,71,0.4)] sm:rounded-t-[36px]">
        <div className="mx-auto max-w-[1360px] px-5 pt-14 pb-24 sm:px-8 sm:pt-18 sm:pb-20 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ArhamLogo size="md" surface="dark" />
              <p className="mt-3.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#F5C533] uppercase">
                {FIRM.tagline}
              </p>
              <p className="mt-3 max-w-sm font-prose text-[13.5px] font-normal leading-[1.8] text-[#C6DAE8]">
                Independent SEBI-registered equity and ETF research combining quantitative research
                and models with analyst-led qualitative validation. Research only—no fund custody or
                trade execution.
              </p>
              <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#A9CF38]">
                SEBI RA: {FIRM.sebiReg} · BSE: {FIRM.bseEnlistment}
              </p>
              <div className="mt-4 space-y-1 font-prose text-[12px] leading-relaxed text-[#A8C4D8]">
                <p className="font-semibold text-[#E4EFF7]">{FIRM.registeredName}</p>
                <p>{FIRM.office}</p>
                <p className="font-mono text-[10.5px] text-[#8FAEC4]">CIN: {FIRM.cin}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#F5C533] uppercase">
                  Research
                </p>
                <ul className="mt-4 space-y-2.5 text-[#D2E2EE]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('home')}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('home');
                        window.setTimeout(() => {
                          document
                            .getElementById('how-we-research')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 120);
                      }}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Research Approach
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('home');
                        window.setTimeout(() => {
                          document
                            .getElementById('fort-framework')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 120);
                      }}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      FORT Framework
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#F5C533] uppercase">
                  Products
                </p>
                <ul className="mt-4 space-y-2.5 text-[#D2E2EE]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('mandates', { mandatesTab: 'services' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      SANKALP · EDGE · SHIFT
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('mandates', { mandatesTab: 'matcher' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Product Matcher Quiz
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#F5C533] uppercase">
                  Governance &amp; Desk
                </p>
                <ul className="mt-4 space-y-2.5 text-[#D2E2EE]">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'enquire' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Onboarding &amp; Enquiry
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'charter' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      SEBI Investor Charter
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'disclosures' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Disclosures &amp; Grievances
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate('desk', { deskTab: 'faqs' })}
                      className="cursor-pointer transition-colors hover:text-[#F5C533]"
                    >
                      Research FAQs
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 font-prose text-xs font-normal leading-[1.8] text-[#B9D0E0] sm:mt-12 sm:p-6">
            <p>
              <strong className="font-sans text-[11px] font-bold tracking-[0.06em] text-[#F5C533] uppercase">
                Standard SEBI Statutory Warning:
              </strong>{' '}
              Investment in securities market are subject to market risks. Read all the related
              documents carefully before investing. Registration granted by SEBI and certification
              from NISM in no way guarantee performance of the intermediary or provide any
              assurance of returns to investors. All illustrative views and ratings on this website
              are educational tools only.
            </p>
            <p className="mt-3 font-sans text-[11px] text-[#8FAEC4]">
              © {new Date().getFullYear()} {FIRM.brand} ({FIRM.registeredName}). All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
