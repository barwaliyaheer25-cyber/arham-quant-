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

  const inputClass =
    'w-full rounded-sm border border-[#B9D2DC] bg-white/85 py-2.5 pr-3.5 pl-10 text-sm text-[#052436] placeholder-[#6B8896] transition-colors focus:border-[#0A3A6B] focus:outline-none dark:border-[#1E4F63] dark:bg-[#04131D]/85 dark:text-[#F4F9FA] dark:placeholder-[#6B8D9B] dark:focus:border-[#F5B800]';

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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#031018]/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: STUDIO_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#C6DCE5] bg-white/95 shadow-[0_32px_90px_-20px_rgba(3,16,24,0.55)] backdrop-blur-xl dark:border-[#225469] dark:bg-[#051824]/96 dark:shadow-[0_36px_96px_-20px_rgba(0,0,0,0.92)]"
          >
            {/* Top Branded Header */}
            <div className="bg-arham-petrol relative border-b border-[#CBE0E8] px-6 pt-6 pb-5 sm:px-7 dark:border-[#184356]">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close login modal"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-[#B9D2DC] bg-white/75 text-[#355666] transition-colors hover:border-[#0A3A6B] hover:text-[#052436] dark:border-[#1E4F63] dark:bg-[#061C29]/80 dark:text-[#9BB8C4] dark:hover:border-[#F5B800] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <ArhamLogo size="sm" surface="auto" />

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#D49800]/45 bg-[#FFF6D6] text-[#A87600] dark:border-[#F5B800]/45 dark:bg-[#F5B800]/15 dark:text-[#F5B800]">
                  <Gauge className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#A87600] uppercase dark:text-[#F5B800]">
                  Member Access Required
                </span>
              </div>

              <h2
                id="portfolio-login-title"
                className="mt-2 font-heading text-xl font-extrabold tracking-[-0.025em] text-[#052436] sm:text-2xl dark:text-white"
              >
                Sign in for Portfolio Rating
              </h2>
              <p className="mt-1.5 font-prose text-xs leading-relaxed text-[#456676] dark:text-[#A8C4CE]">
                Log in to your ARHAM QUANT account to assess your asset mix, concentration risks,
                and portfolio hygiene score.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#CBE0E8]/80 pt-3.5 text-center dark:border-[#1B4A5D]">
                <div className="rounded-sm bg-white/60 px-2 py-1.5 dark:bg-[#04141F]/55">
                  <span className="block font-mono text-xs font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                    4 Pillars
                  </span>
                  <span className="block text-[10px] text-[#557585] dark:text-[#8EAAB7]">
                    Diagnostic score
                  </span>
                </div>
                <div className="rounded-sm bg-white/60 px-2 py-1.5 dark:bg-[#04141F]/55">
                  <span className="block font-mono text-xs font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                    Mix Check
                  </span>
                  <span className="block text-[10px] text-[#557585] dark:text-[#8EAAB7]">
                    vs. reference
                  </span>
                </div>
                <div className="rounded-sm bg-white/60 px-2 py-1.5 dark:bg-[#04141F]/55">
                  <span className="block font-mono text-xs font-bold text-[#0A3A6B] dark:text-[#F5B800]">
                    Private
                  </span>
                  <span className="block text-[10px] text-[#557585] dark:text-[#8EAAB7]">
                    Zero custody
                  </span>
                </div>
              </div>
            </div>

            {/* Login / Create Account Form */}
            <div className="px-6 py-5 sm:px-7 sm:py-6">
              <div className="grid grid-cols-2 border border-[#CBE0E8] bg-[#F4F8FB] p-1 dark:border-[#184356] dark:bg-[#04131D]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`py-2 text-xs font-semibold transition-colors ${
                    mode === 'login'
                      ? 'bg-[#0A3A6B] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'text-[#456676] hover:text-[#052436] dark:text-[#9BB8C4] dark:hover:text-white'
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
                  className={`py-2 text-xs font-semibold transition-colors ${
                    mode === 'register'
                      ? 'bg-[#0A3A6B] text-white dark:bg-[#F5B800] dark:text-[#031018]'
                      : 'text-[#456676] hover:text-[#052436] dark:text-[#9BB8C4] dark:hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
                {mode === 'register' && (
                  <div>
                    <label
                      htmlFor="portal-name"
                      className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                    >
                      Full Name
                    </label>
                    <div className="relative mt-1">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B8C9A]" />
                      <input
                        id="portal-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="portal-email"
                    className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                  >
                    Email Address
                  </label>
                  <div className="relative mt-1">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B8C9A]" />
                    <input
                      id="portal-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="portal-password"
                    className="block text-xs font-medium text-[#2A4B5C] dark:text-[#C2D8E0]"
                  >
                    Password
                  </label>
                  <div className="relative mt-1">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B8C9A]" />
                    <input
                      id="portal-password"
                      type="password"
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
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
                    variant="gold"
                    size="md"
                    icon={<ArrowRight className="h-4 w-4" />}
                    className="w-full"
                  />
                </div>
              </form>

              <p className="mt-4 flex items-start gap-2 border-t border-[#E2ECF4] pt-3.5 font-prose text-[11px] leading-relaxed text-[#557585] dark:border-[#153A4C] dark:text-[#7E9FAD]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F8A1E] dark:text-[#63B631]" />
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
