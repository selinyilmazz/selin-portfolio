'use client';

import Reveal from './Reveal';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="relative section-tight bg-cream-soft">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 h-20 overflow-visible bg-gradient-to-b from-cream to-transparent blur-xl sm:-top-14 sm:h-28"
      />
      <div className="container relative z-10">
        <Reveal>
          <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
            {t.education.eyebrow}
            <span className="h-px w-10 bg-burgundy inline-block" />
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="heading-2 text-ink mb-12">{t.education.heading}</h2>
        </Reveal>

        <div className="relative max-w-3xl">
          <span className="hidden sm:block absolute left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-burgundy ring-4 ring-cream-soft" />
          <Reveal delay={120}>
            <div className="sm:pl-12 pb-10">
              <span className="caption text-burgundy block mb-3">{t.education.degree.period}</span>
              <h3 className="heading-3 text-ink mb-3 text-xl">{t.education.degree.title}</h3>
              <p className="body-text text-ink/75 mb-4 max-w-xl">{t.education.degree.description}</p>
              <div className="flex flex-wrap gap-2">
                {t.education.degree.tags.map((tag) => (
                  <span key={tag} className="tag-pill text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="caption text-stone-dark sm:pl-12 mb-5">{t.education.additionalTitle}</h3>
          </Reveal>

          <div className="sm:pl-12 divide-y divide-stone/70">
            {t.education.additional.map((item, i) => (
              <Reveal key={item.title} delay={240 + i * 90}>
                <div className="py-5 first:pt-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                    <h4 className="font-serif text-lg text-ink">{item.title}</h4>
                    <span className="text-xs uppercase tracking-wider text-stone-dark">{item.period}</span>
                  </div>
                  <p className="text-sm text-ink/60 mb-1">{item.org}</p>
                  <p className="text-sm text-ink/60">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
