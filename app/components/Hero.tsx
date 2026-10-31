'use client';

import Image from 'next/image';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '../lib/i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 bg-cream">
      {/* subtle dotted-grid backdrop, replacing the old painterly artwork.
          Opacity is dialed further down in dark mode via .dark .dotted-grid
          in globals.css, so it reads as a faint up-close texture rather
          than a visible pattern. */}
      <div aria-hidden className="dotted-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--color-cream)_0%,transparent_70%)]"
      />

      {/* ---- Dark-mode-only "editorial luxury" background layer ----
          Everything below is invisible in light mode (hidden dark:block /
          dark:opacity-*) and purely decorative: large low-opacity S/Y
          monograms bleeding off the outer edges, a couple of wide soft
          burgundy light forms, a few thin orbital arcs, two minimal floral
          accents tucked into the corners, and a faint grain layer. Nothing
          here sits in the centre column where the heading/photo live. */}
      <div aria-hidden className="hidden dark:block pointer-events-none absolute inset-0 overflow-hidden">
        {/* wide, soft burgundy light forms, biased to the corners */}
        <div className="absolute -left-40 top-[8%] h-[460px] w-[620px] rounded-full bg-burgundy/[0.10] blur-[110px]" />
        <div className="absolute -right-32 bottom-[-10%] h-[420px] w-[560px] rounded-full bg-burgundy/[0.07] blur-[120px]" />

        {/* large decorative monograms, bleeding off the left/right edges —
            felt rather than read, never competing with the real heading */}
        <span
          className="absolute left-[-3.5rem] top-1/2 -translate-y-1/2 select-none font-serif italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,138,153,0.14)] text-[16rem] sm:text-[20rem] lg:text-[24rem]"
        >
          S
        </span>
        <span
          className="absolute right-[-3rem] top-1/2 -translate-y-1/2 select-none font-serif italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,138,153,0.11)] text-[16rem] sm:text-[20rem] lg:text-[24rem]"
        >
          Y
        </span>

        {/* thin orbital / curved lines, muted beige and burgundy tones */}
        <svg
          aria-hidden
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
        >
          <ellipse cx="150" cy="160" rx="420" ry="420" fill="none" stroke="var(--color-burgundy-light)" strokeWidth="1" />
          <ellipse cx="1320" cy="640" rx="480" ry="480" fill="none" stroke="var(--color-stone)" strokeWidth="1" />
          <path
            d="M -100,500 C 250,420 500,560 780,470 C 1050,385 1250,470 1540,380"
            fill="none"
            stroke="var(--color-burgundy-light)"
            strokeWidth="1"
          />
        </svg>

        {/* two minimal floral accents, tucked near the corners / orbital lines */}
        <svg aria-hidden viewBox="0 0 60 60" className="absolute left-[6%] top-[14%] h-16 w-16 opacity-[0.12]">
          <g fill="var(--color-burgundy-light)">
            <circle cx="30" cy="14" r="8" />
            <circle cx="18" cy="30" r="8" />
            <circle cx="42" cy="30" r="8" />
            <circle cx="30" cy="42" r="8" />
          </g>
          <circle cx="30" cy="30" r="5" fill="var(--color-burgundy)" />
        </svg>
        <svg aria-hidden viewBox="0 0 60 60" className="absolute right-[9%] bottom-[10%] h-12 w-12 opacity-[0.10]">
          <g fill="var(--color-burgundy-light)">
            <circle cx="30" cy="14" r="8" />
            <circle cx="18" cy="30" r="8" />
            <circle cx="42" cy="30" r="8" />
            <circle cx="30" cy="42" r="8" />
          </g>
          <circle cx="30" cy="30" r="5" fill="var(--color-burgundy)" />
        </svg>

        {/* very faint procedural grain, never obvious */}
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
          <filter id="heroGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>
      </div>

      {/* editorial spine label along the right edge */}
      <div
        aria-hidden
        className="hidden lg:flex absolute z-10 right-6 top-1/2 -translate-y-1/2 items-center gap-3 [writing-mode:vertical-rl] text-stone-dark"
      >
        <span className="caption tracking-[0.3em]">{t.hero.spineLabel}</span>
        <span className="h-10 w-px bg-stone-dark/40" />
      </div>

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <div className="relative">
          <Reveal>
            <span className="eyebrow text-stone-dark flex items-center gap-3">
              {t.hero.eyebrow}
              <span className="h-px w-10 bg-burgundy inline-block" />
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="heading-1 text-ink mt-5 mb-5">
              <span className="block">{t.hero.firstName}</span>
              <span className="block text-burgundy">{t.hero.lastName}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="body-text text-ink/80 max-w-md mb-8">{t.hero.description}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Magnetic as="a" href="#projects" strength={0.3} maxOffset={10} className="button-primary">
                {t.hero.viewWork}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Magnetic>
              <Magnetic as="a" href="/Selin_Yilmaz_CV.pdf" download strength={0.3} maxOffset={10} className="button-secondary">
                {t.hero.downloadCV}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                </svg>
              </Magnetic>

              {/* Theme + language controls, kept right next to Download CV */}
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <LanguageToggle />
              </div>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="flex items-center gap-6">
              <Magnetic as="a" href="https://github.com/selinyilmazz" strength={0.4} maxOffset={9} className="link" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </Magnetic>
              <Magnetic as="a" href="https://www.linkedin.com/in/selin-yilmaz-589461209/" strength={0.4} maxOffset={9} className="link" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </Magnetic>
              <Magnetic as="a" href="mailto:sselinyilmazz01@gmail.com" strength={0.25} maxOffset={8} className="link flex items-center gap-2 text-sm" aria-label="Email">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline text-ink/70">sselinyilmazz01@gmail.com</span>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[740/941] w-full max-w-sm mx-auto lg:max-w-md">
            {/* soft ambient glow behind the card — surrounds the photo without
                lighting the photo itself; noticeably richer in dark mode */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-burgundy/5 blur-2xl dark:bg-burgundy/[0.16] dark:blur-[70px] dark:-inset-10"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-stone/60 bg-cream-soft shadow-[0_30px_60px_-20px_rgba(27,22,17,0.25)] photo-reveal">
              <Image
                src="/images/selin-headshot.jpg"
                alt="Selin Yılmaz"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={420}>
        <div className="hidden md:flex flex-col items-center gap-3 mt-14 mx-auto w-fit text-ink/50">
          <span className="caption">{t.hero.scrollExplore}</span>
          <span className="h-8 w-px bg-ink/20 relative overflow-hidden">
            <span className="absolute top-0 left-0 h-2 w-px bg-burgundy-light scroll-dot" />
          </span>
        </div>
      </Reveal>
    </section>
  );
}
