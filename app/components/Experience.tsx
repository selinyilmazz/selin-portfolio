'use client';

import Reveal from './Reveal';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative section bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 h-20 overflow-visible bg-gradient-to-b from-cream-soft to-transparent blur-xl sm:-top-14 sm:h-28"
      />
      <div className="container relative z-10">
        <Reveal>
          <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
            {t.experience.eyebrow}
            <span className="h-px w-10 bg-burgundy inline-block" />
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="heading-2 text-ink mb-12">{t.experience.heading}</h2>
        </Reveal>

        <div className="relative max-w-3xl">
          <span className="hidden sm:block absolute left-[5px] top-2 bottom-2 w-px bg-stone" />
          {t.experience.items.map((item, i) => (
            <Reveal key={item.role} delay={100 + i * 120}>
              <div className="relative sm:pl-12 pb-12 last:pb-0">
                <span className="hidden sm:block absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-burgundy ring-4 ring-cream" />
                <span className="caption text-burgundy block mb-3">{item.period}</span>
                <div className="flex flex-wrap items-baseline gap-x-3 mb-3">
                  <h3 className="heading-3 text-ink text-xl">{item.role}</h3>
                  <span className="text-sm text-stone-dark">— {item.org}</span>
                </div>
                <p className="body-text text-ink/75 mb-4 max-w-xl">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_TAGS[i].map((tag) => (
                    <span key={tag} className="tag-pill text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tag stacks are tech/proper nouns — identical in both languages, so they
// stay outside the translation dictionary and are matched up by index.
const EXPERIENCE_TAGS: string[][] = [
  ['Unity', 'C#', 'Playable Ads', 'AI', 'Linux', 'Proxmox', 'GitHub Actions'],
  ['Unity', 'C#'],
];
