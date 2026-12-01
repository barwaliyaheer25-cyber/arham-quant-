const LIGHT_LOGO_PATH = '/assets/aistudio/arham-quant-logo_eb03ae10.png';
const DARK_LOGO_PATH = '/assets/aistudio/arham-quant-logo-white_f6397c31.png';

interface ArhamLogoProps {
  size?: 'sm' | 'md' | 'lg';
  surface?: 'light' | 'dark' | 'auto';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-6 max-w-[144px] sm:h-8 sm:max-w-none w-auto',
  md: 'h-8 max-w-[180px] sm:h-10 sm:max-w-none w-auto',
  lg: 'h-10 sm:h-12 w-auto',
};

/**
 * Renders the official transparent-PNG ARHAM QUANT wordmark & woven mark.
 * - `surface="auto"` automatically adapts to Light and Dark theme modes.
 * - `surface="light"` forces the deep-petrol wordmark.
 * - `surface="dark"` forces the crisp-white wordmark.
 */
export default function ArhamLogo({
  size = 'md',
  surface = 'auto',
  className = '',
}: ArhamLogoProps) {
  const heightCls = SIZE_CLASSES[size];

  if (surface === 'auto') {
    return (
      <span className={`inline-flex min-w-0 shrink items-center select-none ${className}`}>
        <img
          src={LIGHT_LOGO_PATH}
          alt="ARHAM QUANT — Research. Clarity. Conviction."
          referrerPolicy="no-referrer"
          className={`pointer-events-none block object-contain dark:hidden ${heightCls}`}
        />
        <img
          src={DARK_LOGO_PATH}
          alt="ARHAM QUANT — Research. Clarity. Conviction."
          referrerPolicy="no-referrer"
          className={`pointer-events-none hidden object-contain dark:block ${heightCls}`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex min-w-0 shrink items-center select-none ${className}`}>
      <img
        src={surface === 'dark' ? DARK_LOGO_PATH : LIGHT_LOGO_PATH}
        alt="ARHAM QUANT — Research. Clarity. Conviction."
        referrerPolicy="no-referrer"
        className={`pointer-events-none block object-contain ${heightCls}`}
      />
    </span>
  );
}
