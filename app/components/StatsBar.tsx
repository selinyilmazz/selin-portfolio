'use client';

import Reveal from './Reveal';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function StatsBar() {
  const { t } = useLanguage();

  return (
    <div className="relative bg-band text-band-text">
      {/* Decorative wave bleeding up into the plain cream Hero above, easing
          the transition from the light section into this dark band. Top
          stop tracks --color-cream so it always matches Hero's current
          background (including in dark mode); bottom stop tracks the
          fixed --color-band tone so it blends into this section. Purely
          illustrative background art — never overlaps or obscures content. */}
      <svg
        aria-hidden
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-12 h-16 w-full overflow-visible blur-2xl sm:-top-20 sm:h-24 md:-top-28 md:h-32"
      >
        <defs>
          <linearGradient id="statsWaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--color-cream)' }} />
            <stop offset="32%" style={{ stopColor: 'var(--color-burgundy)', stopOpacity: 0.32 }} />
            <stop offset="68%" style={{ stopColor: 'var(--color-band-soft)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-band)' }} />
          </linearGradient>
        </defs>
        <path
          d="M0,110 C120,60 200,20 320,50 C420,75 480,150 620,165 C760,180 820,90 980,70 C1100,50 1180,140 1300,150 C1360,155 1400,140 1440,130 L1440,220 L0,220 Z"
          fill="url(#statsWaveFill)"
        />
        <path
          d="M0,150 C200,60 350,140 550,150 C700,158 780,60 950,50 C1080,42 1150,110 1250,60 C1330,25 1390,15 1440,10"
          fill="none"
          style={{ stroke: 'var(--color-burgundy-light)' }}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="640" cy="145" r="4" style={{ fill: 'var(--color-burgundy)' }} />
        <circle cx="1260" cy="55" r="4" style={{ fill: 'var(--color-burgundy)' }} />
      </svg>

      <div className="container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 py-9">
          {t.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90}>
              <div
                className={`text-center md:text-left px-4 md:px-6 first:pl-0 ${
                  i > 0 ? 'md:border-l md:border-band-text/10' : ''
                }`}
              >
                <p className="font-serif text-2xl md:text-3xl text-band-text mb-1.5">{stat.value}</p>
                <p className="text-xs uppercase tracking-wider text-band-text/50">{stat.label}</p>
                <span className="mt-2 block h-px w-6 bg-burgundy/70 mx-auto md:mx-0" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
