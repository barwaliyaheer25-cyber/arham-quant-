import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';

export const STUDIO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Masked editorial headline reveal: slides lines upward out of an overflow mask
 * on mount or scroll, delivering crisp typographic choreography.
 */
export function TextReveal({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 'some' });

  if (immediate) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ y: '108%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: STUDIO_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.82, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural hairline divider that physically draws from left to right on scroll.
 */
export function DrawRule({
  className = 'bg-[#CBE0E8] dark:bg-[#173E50]',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: STUDIO_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full ${className}`}
    />
  );
}

/**
 * Crisp upward scroll reveal with subtle scale settling and safe `amount: 'some'` trigger.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Immediate hero entrance item for above-the-fold choreography.
 */
export function HeroEntrance({
  children,
  delay = 0,
  y = 22,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.78, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cursor-reactive surface that tracks pointer coordinates via CSS custom properties
 * for subtle golden/green specular depth.
 */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

/**
 * Continuous reading progress hairline mounted along the bottom edge of the sticky navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[#2B7A34] dark:bg-[#F5B800]"
      aria-hidden="true"
    />
  );
}

interface NovaButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'gold' | 'petrol-light' | 'outline' | 'green' | 'ghost-dark';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/**
 * Signature rolling-text action button with smooth pill corners (non-boxy) and original dual-theme palette.
 */
export function NovaButton({
  label,
  onClick,
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  type = 'button',
  disabled = false,
}: NovaButtonProps) {
  const variantClasses: Record<NonNullable<NovaButtonProps['variant']>, string> = {
    gold:
      'bg-[#F5B800] text-[#031018] border border-[#F5B800] hover:bg-[#FACC15] hover:border-[#FACC15] shadow-[0_12px_32px_-12px_rgba(245,184,0,0.55)]',
    'petrol-light':
      'bg-[#052436] text-white border border-[#052436] hover:bg-[#F5B800] hover:text-[#031018] hover:border-[#F5B800] dark:bg-[#F5B800] dark:text-[#031018] dark:border-[#F5B800] dark:hover:bg-[#FACC15] shadow-[0_10px_26px_-12px_rgba(5,36,54,0.38)]',
    primary:
      'bg-[#529E26] text-white border border-[#529E26] hover:bg-[#44861E] dark:bg-[#63B631] dark:text-[#031018] dark:border-[#63B631] dark:hover:bg-[#7CD649] shadow-[0_10px_30px_-12px_rgba(99,182,49,0.45)]',
    outline:
      'border border-[#B6CFD9] bg-white/75 text-[#052436] backdrop-blur-sm hover:border-[#D49800] hover:text-[#966800] hover:bg-white dark:border-[#265468] dark:bg-[#071D2B]/65 dark:text-[#F4F9FA] dark:hover:border-[#F5B800] dark:hover:text-[#F5B800] dark:hover:bg-[#0B2A3C]/85',
    green:
      'bg-[#529E26] text-white border border-[#529E26] hover:bg-[#F5B800] hover:text-[#031018] hover:border-[#F5B800] dark:bg-[#63B631] dark:text-[#031018] dark:border-[#63B631]',
    'ghost-dark':
      'border border-[#052436]/25 bg-white/55 text-[#052436] backdrop-blur-sm hover:border-[#D49800] hover:text-[#966800] dark:border-white/25 dark:bg-white/[0.06] dark:text-white dark:hover:border-[#F5B800] dark:hover:text-[#F5B800]',
  };

  const sizeClasses: Record<NonNullable<NovaButtonProps['size']>, string> = {
    sm: 'h-10 px-5 text-xs',
    md: 'h-11 px-6 text-[13px]',
    lg: 'h-[48px] sm:h-[50px] px-7 text-sm',
  };

  const hasHiddenDisplay = /\bhidden\b/.test(className);

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -1.5 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      className={`group ${hasHiddenDisplay ? '' : 'inline-flex'} cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-semibold tracking-[-0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <span className="nova-btn-text-wrap">
        <span className="nova-btn-text-default">{label}</span>
        <span className="nova-btn-text-hover" aria-hidden="true">
          {label}
        </span>
      </span>
      {icon && (
        <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </motion.button>
  );
}

/**
 * Viewport-triggered tabular counter that visibly counts up when scrolled into view.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1050,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
