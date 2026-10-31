'use client';

import Reveal from './Reveal';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function Certifications() {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="relative section-tight bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 h-20 overflow-visible bg-gradient-to-b from-cream-soft to-transparent blur-xl sm:-top-14 sm:h-28"
      />
      <div className="container relative z-10">
        <Reveal>
          <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
            {t.certifications.eyebrow}
            <span className="h-px w-10 bg-burgundy inline-block" />
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="heading-2 text-ink mb-12">{t.certifications.heading}</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.certifications.items.map((cert, i) => (
            <Reveal key={cert.title} delay={100 + i * 90}>
              <div className="hover-lift relative h-full p-7 rounded-sm border border-stone bg-cream-soft/60 overflow-hidden">
                <span className="ghost-text absolute -right-2 -bottom-4 text-[6rem] leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="caption text-burgundy mb-4 block relative">{cert.date}</span>
                <h3 className="heading-3 text-ink mb-2 text-lg leading-snug relative">{cert.title}</h3>
                <p className="text-sm leading-relaxed text-ink/60 relative">{cert.org}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
