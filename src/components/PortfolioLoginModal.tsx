import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Gauge,
  Lock,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import ArhamLogo from './ArhamLogo';
import { NovaButton, STUDIO_EASE } from './MotionPrimitives';

export interface PortalUser {
  name: string;
  email: string;
  until: number;
}

const STORAGE_KEY = 'arham-quant-portal-user';
const AUTH_EVENT = 'arham-quant-auth-change';

export function getPortalUser(): PortalUser | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PortalUser;
    if (parsed && parsed.email && parsed.until > Date.now()) {
      return parsed;
    }
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function signInPortalUser(email: string, name: string): PortalUser {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name.trim() || cleanEmail.split('@')[0];
  const user: PortalUser = {
    name: cleanName,
    email: cleanEmail,
    until: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage write errors
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
  return user;
}

export function signOutPortalUser(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage clear errors
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function usePortalUser(): PortalUser | null {
  const [user, setUser] = useState<PortalUser | null>(() => getPortalUser());

  useEffect(() => {
    const sync = () => setUser(getPortalUser());
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return user;
}

interface PortfolioLoginModalProps {
  open: boolean;
  onClose: () => void;
  onSignedIn: (user: PortalUser) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MODAL_INPUT_CLASS =
  'w-full rounded-xl border border-[#C7D9E6] bg-[#F7FAFD] py-3 pr-4 pl-11 font-sans text-sm text-[#0D2236] placeholder:text-[#7A8FA3] transition-colors focus:border-[#0A3A6B] focus:bg-white focus:outline-none dark:border-[#1D4B5E] dark:bg-[#04141F] dark:text-[#F4F9FA] dark:placeholder:text-[#6D8D9B] dark:focus:border-[#F5B800] dark:focus:bg-[#061A26]';

export default function PortfolioLoginModal({
  open,
  onClose,
  onSignedIn,
}: PortfolioLoginModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'register' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Please enter a password of at least 6 characters.');
      return;
    }
    setError(null);
    const user = signInPortalUser(email, name);
    setPassword('');
    onSignedIn(user);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-login-title"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#042F47]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#D4E2EE] bg-white shadow-[0_28px_64px_-24px_rgba(4,47,71,0.45)] dark:border-[#1B495C] dark:bg-[#071D2B]"
          >
            {/* Top Header */}
            <div className="relative border-b border-[#DCE6F0] bg-[#EAF1FB]/75 px-6 pt-6 pb-5 sm:px-7 dark:border-[#173D4F] dark:bg-[#0A2436]">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close login modal"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6D8E6] bg-white text-[#557585] transition-colors hover:border-[#0A3A6B] hover:text-[#0A3A6B] dark:border-[#1E4F63] dark:bg-[#061A26] dark:text-[#9BB8C4] dark:hover:border-[#F5B800] dark:hover:text-white"
              >
                <X strokeWidth={1.8} className="h-4 w-4" />
              </button>

              <ArhamLogo size="sm" surface="auto" />

              <div className="mt-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF6DC] text-[#9A7200] dark:bg-[#2B2410] dark:text-[#F5B800]">
                  <Gauge strokeWidth={1.8} className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#9A7200] uppercase dark:text-[#F5B800]">
                  Member Access Required
                </span>
              </div>

              <h2
                id="portfolio-login-title"
                className="mt-2.5 font-heading text-xl font-extrabold text-[#0A3A6B] dark:text-white"
              >
                Sign in for Portfolio Rating
              </h2>
              <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#466275] sm:text-sm dark:text-[#A5C0CC]">
                Log in to your ARHAM QUANT account to assess your asset mix, concentration risks,
                and portfolio hygiene score.
              </p>
            </div>

            {/* Login / Create Account Form */}
            <div className="bg-white px-6 py-5 sm:px-7 sm:py-6 dark:bg-[#071D2B]">
              <div className="grid grid-cols-2 rounded-full border border-[#D4E2EE] bg-[#F7FAFD] p-1 dark:border-[#1B495C] dark:bg-[#04141F]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`h-9 cursor-pointer rounded-full font-sans text-xs font-semibold transition-colors ${
                    mode === 'login'
                      ? 'bg-[#0A3A6B] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'text-[#557585] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`h-9 cursor-pointer rounded-full font-sans text-xs font-semibold transition-colors ${
                    mode === 'register'
                      ? 'bg-[#0A3A6B] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'text-[#557585] hover:text-[#0A3A6B] dark:text-[#9BB8C4] dark:hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="portal-name"
                      className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        strokeWidth={1.8}
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62748A] dark:text-[#8EAAB7]"
                      />
                      <input
                        id="portal-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={MODAL_INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="portal-email"
                    className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      strokeWidth={1.8}
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62748A] dark:text-[#8EAAB7]"
                    />
                    <input
                      id="portal-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={MODAL_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="portal-password"
                    className="mb-1.5 block font-sans text-xs font-semibold text-[#0D2236] dark:text-[#D5E6EC]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      strokeWidth={1.8}
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62748A] dark:text-[#8EAAB7]"
                    />
                    <input
                      id="portal-password"
                      type="password"
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={MODAL_INPUT_CLASS}
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#CF4339] dark:text-[#F87171]">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <NovaButton
                    type="submit"
                    label={
                      mode === 'login'
                        ? 'Log In & Open Portfolio Rating'
                        : 'Create Account & Continue'
                    }
                    variant="primary"
                    size="md"
                    icon={<ArrowRight strokeWidth={1.8} className="h-4 w-4" />}
                    className="w-full"
                  />
                </div>
              </form>

              <p className="mt-4 flex items-start gap-2 border-t border-[#E2ECF4] pt-3.5 text-xs leading-relaxed text-[#557585] dark:border-[#173D4F] dark:text-[#8EAAB7]">
                <ShieldCheck
                  strokeWidth={1.8}
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7A34] dark:text-[#7CD649]"
                />
                <span>
                  ARHAM QUANT never requests broker credentials, demat logins, or fund custody.
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
