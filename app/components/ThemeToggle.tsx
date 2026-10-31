'use client';

import { useSyncExternalStore } from 'react';
import { useLanguage } from '../lib/i18n/LanguageContext';

const STORAGE_KEY = 'theme';
const listeners = new Set<() => void>();

function getSnapshot() {
  return document.documentElement.classList.contains('dark');
}

// The inline bootstrap script in layout.tsx applies the real theme before
// paint; this server snapshot only has to match the pre-hydration default
// so useSyncExternalStore can reconcile without a hydration mismatch.
function getServerSnapshot() {
  return false;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Light/dark theme toggle. The actual class flip happens as early as
 * possible via the inline bootstrap script in layout.tsx (so there's no
 * flash of the wrong theme); this component just reflects and updates
 * that state.
 */
export default function ThemeToggle() {
  const { t } = useLanguage();
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // best-effort persistence only
    }
    listeners.forEach((callback) => callback());
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t.hero.themeToLight : t.hero.themeToDark}
      title={isDark ? t.hero.themeToLight : t.hero.themeToDark}
      className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-stone text-ink transition-all duration-300 hover:border-burgundy hover:text-burgundy active:scale-95"
    >
      {isDark ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5M12 19.5V21M4.22 4.22l1.06 1.06M18.72 18.72l1.06 1.06M3 12h1.5M19.5 12H21M4.22 19.78l1.06-1.06M18.72 5.28l1.06-1.06" />
          <circle cx="12" cy="12" r="4.5" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );
}
