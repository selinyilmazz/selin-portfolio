'use client';

import { useLanguage } from '../lib/i18n/LanguageContext';

/**
 * Language switcher, styled as a small pill matching the site's cream /
 * burgundy palette. Shows the language you're currently on; clicking
 * toggles between English and Turkish and persists the choice.
 */
export default function LanguageToggle() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.hero.languageSwitch}
      title={t.hero.languageSwitch}
      className="inline-flex h-[52px] shrink-0 items-center gap-2 rounded-full border border-stone px-4 text-sm text-ink transition-all duration-300 hover:border-burgundy hover:text-burgundy active:scale-95"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.6 3.8 5.8 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.8-3.8-9S9.5 5.6 12 3z" />
      </svg>
      <span className="font-medium tracking-wide">{locale.toUpperCase()}</span>
    </button>
  );
}
