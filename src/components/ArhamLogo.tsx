const LIGHT_LOGO_PATH = '/assets/aistudio/arham-quant-logo-new-light.png';
const DARK_LOGO_PATH = '/assets/aistudio/arham-quant-logo-new-dark.png';

interface ArhamLogoProps {
  size?: 'sm' | 'md' | 'lg';
  surface?: 'light' | 'dark' | 'auto';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-7 max-w-[172px] object-left sm:h-9 sm:max-w-none w-auto',
  md: 'h-9 max-w-[195px] object-left sm:h-11 sm:max-w-none w-auto',
  lg: 'h-11 sm:h-13 w-auto',
};

/**
 * Renders the new official transparent-PNG ARHAM Quant woven mark & wordmark.
 * - `surface="auto"` switches seamlessly between light and dark theme modes.
 * - `surface="light"` forces the dark-navy wordmark.
 * - `surface="dark"` forces the crisp-white wordmark (used in the navy footer).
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
          alt="ARHAM Quant — Research • Clarity • Conviction"
          referrerPolicy="no-referrer"
          className={`pointer-events-none block object-contain dark:hidden ${heightCls}`}
        />
        <img
          src={DARK_LOGO_PATH}
          alt="ARHAM Quant — Research • Clarity • Conviction"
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
        alt="ARHAM Quant — Research • Clarity • Conviction"
        referrerPolicy="no-referrer"
        className={`pointer-events-none block object-contain ${heightCls}`}
      />
    </span>
  );
}
