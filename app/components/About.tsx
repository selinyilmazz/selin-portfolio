'use client';

import Image from 'next/image';
import Reveal from './Reveal';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative section bg-cream">
      <svg
        aria-hidden
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-12 h-16 w-full overflow-visible blur-xl sm:-top-20 sm:h-24 md:-top-28 md:h-32"
      >
        <defs>
          <linearGradient id="aboutWaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--color-band)' }} />
            <stop offset="45%" stopColor="#3a1620" />
            <stop offset="100%" style={{ stopColor: 'var(--color-cream)' }} />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,70 C1350,90 1280,40 1150,55 C980,75 900,140 700,130 C520,122 460,60 300,75 C180,85 90,110 0,90 Z"
          fill="url(#aboutWaveFill)"
        />
        <path
          d="M0,60 C220,110 380,40 600,60 C820,80 960,20 1200,45 C1300,55 1380,65 1440,60"
          fill="none"
          style={{ stroke: 'var(--color-burgundy-light)' }}
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <circle cx="980" cy="34" r="4" style={{ fill: 'var(--color-burgundy)' }} />
      </svg>

      <div className="container relative z-10">
        <Reveal>
          <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
            {t.about.eyebrow}
            <span className="h-px w-10 bg-burgundy inline-block" />
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
          <Reveal delay={80} className="relative mx-auto lg:mx-0 w-full max-w-xs">
            <div className="relative aspect-[611/941] w-full">
              <div className="relative h-full w-full photo-reveal">
                <Image
                  src="/images/selin-fullbody-blend.webp"
                  alt="Selin Yılmaz portrait"
                  fill
                  sizes="(min-width: 1024px) 340px, 70vw"
                  className="object-contain hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={140}>
              <h2 className="heading-2 text-ink mb-8">{t.about.heading}</h2>
            </Reveal>

            {t.about.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={200 + i * 60}>
                <p className={`body-text text-ink/80 max-w-xl ${i === t.about.paragraphs.length - 1 ? 'mb-10' : 'mb-4'}`}>
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={380}>
              <div className="mb-8">
                <h3 className="heading-3 text-ink mb-5 text-xl">{t.about.focusTitle}</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {t.about.focusAreas.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-burgundy rounded-full shrink-0" />
                      <span className="body-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={440}>
              <blockquote className="border-l-2 border-burgundy pl-6 py-1">
                <p className="quote-text text-xl text-ink">&ldquo;{t.about.quote}&rdquo;</p>
                <span className="caption mt-3 block">{t.about.quoteAttribution}</span>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
