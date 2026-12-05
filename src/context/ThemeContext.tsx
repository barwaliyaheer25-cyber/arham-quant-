import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const OVERRIDE_KEY = 'arham-quant-theme-override';
const LEGACY_KEY = 'arham-quant-theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ThemeMode {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getManualOverride(): ThemeMode | null {
  if (typeof window === 'undefined') return null;
  try {
    window.localStorage.removeItem(LEGACY_KEY);
    const saved = window.localStorage.getItem(OVERRIDE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage restrictions
  }
  return null;
}

function getInitialTheme(): ThemeMode {
  return getManualOverride() ?? getSystemTheme();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  // Sync DOM attributes and browser theme-color whenever theme updates
  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#031018' : '#F7F9FC');
    }
  }, [theme]);

  // Live-track device/OS theme changes whenever no manual override is active
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (getManualOverride() === null) {
        setThemeState(event.matches ? 'dark' : 'light');
      }
    };

    media.addEventListener('change', handleSystemChange);
    return () => media.removeEventListener('change', handleSystemChange);
  }, []);

  const persistChoice = useCallback((next: ThemeMode) => {
    try {
      const systemNow = getSystemTheme();
      if (next === systemNow) {
        // Returning to the device theme re-enables automatic device sync
        window.localStorage.removeItem(OVERRIDE_KEY);
      } else {
        window.localStorage.setItem(OVERRIDE_KEY, next);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      persistChoice(next);
      setThemeState(next);
    },
    [persistChoice],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      persistChoice(next);
      return next;
    });
  }, [persistChoice]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
