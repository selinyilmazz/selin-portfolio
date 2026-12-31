'use client';

import type { ReactNode } from 'react';
import Reveal from './Reveal';
import TechIcon from './TechIcon';
import { useLanguage } from '../lib/i18n/LanguageContext';

type SkillItem = { name: string; icon: ReactNode };

/** Generic (non-brand) pictograms for concepts that don't have a company logo. */
function DatabaseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 shrink-0 text-ink/40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path strokeLinecap="round" d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path strokeLinecap="round" d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 shrink-0 text-ink/40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <circle cx="5" cy="6" r="1.5" />
      <circle cx="5" cy="18" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="6" r="1.5" />
      <circle cx="19" cy="18" r="1.5" />
      <path strokeLinecap="round" d="M6.3 7L10.8 11M6.3 17L10.8 13M13.2 11L17.7 7M13.2 13L17.7 17" />
    </svg>
  );
}

export default function Skills() {
  const { t } = useLanguage();

  const SKILL_GROUPS: { title: string; items: SkillItem[] }[] = [
    {
      title: t.skills.groups.languages,
      items: [
        { name: 'Python', icon: <TechIcon slug="python" /> },
        { name: 'TypeScript / JavaScript', icon: <TechIcon slug="typescript" /> },
        { name: 'C#', icon: <TechIcon slug="csharp" /> },
        { name: 'Dart', icon: <TechIcon slug="dart" /> },
        { name: 'SQL', icon: <DatabaseIcon /> },
      ],
    },
    {
      title: t.skills.groups.web,
      items: [
        { name: 'Next.js', icon: <TechIcon slug="nextdotjs" /> },
        { name: 'React', icon: <TechIcon slug="react" /> },
        { name: 'React Native / Expo', icon: <TechIcon slug="expo" /> },
        { name: 'Flutter', icon: <TechIcon slug="flutter" /> },
        { name: 'Node.js', icon: <TechIcon slug="nodedotjs" /> },
        { name: 'FastAPI', icon: <TechIcon slug="fastapi" /> },
        { name: 'PostgreSQL', icon: <TechIcon slug="postgresql" /> },
        { name: 'Supabase', icon: <TechIcon slug="supabase" /> },
        { name: 'Tailwind CSS', icon: <TechIcon slug="tailwindcss" /> },
      ],
    },
    {
      title: t.skills.groups.ai,
      items: [
        { name: 'Machine Learning', icon: <BrainIcon /> },
        { name: 'Pandas', icon: <TechIcon slug="pandas" /> },
        { name: 'NumPy', icon: <TechIcon slug="numpy" /> },
        { name: 'Scikit-learn', icon: <TechIcon slug="scikitlearn" /> },
        { name: 'Keras', icon: <TechIcon slug="keras" /> },
        { name: 'Apache Airflow', icon: <TechIcon slug="apacheairflow" /> },
        { name: 'Apache Kafka', icon: <TechIcon slug="apachekafka" /> },
      ],
    },
    {
      title: t.skills.groups.tools,
      items: [
        { name: 'Docker', icon: <TechIcon slug="docker" /> },
        { name: 'Git', icon: <TechIcon slug="git" /> },
        { name: 'GitHub Actions', icon: <TechIcon slug="githubactions" /> },
        { name: 'Linux', icon: <TechIcon slug="linux" /> },
        { name: 'Proxmox VE', icon: <TechIcon slug="proxmox" /> },
        { name: 'Microsoft Azure', icon: <TechIcon slug="microsoftazure" /> },
        { name: 'Vercel', icon: <TechIcon slug="vercel" /> },
        { name: 'Figma', icon: <TechIcon slug="figma" /> },
        { name: 'Unity', icon: <TechIcon slug="unity" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="relative section bg-cream-soft">
      <svg
        aria-hidden
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-12 h-16 w-full overflow-visible blur-xl sm:-top-20 sm:h-24 md:-top-28 md:h-32"
      >
        <defs>
          <linearGradient id="skillsWaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--color-band)' }} />
            <stop offset="45%" stopColor="#3a1620" />
            <stop offset="100%" style={{ stopColor: 'var(--color-cream-soft)' }} />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,55 C1300,80 1220,110 1040,95 C860,80 780,30 600,50 C440,68 340,120 160,100 C90,92 30,75 0,80 Z"
          fill="url(#skillsWaveFill)"
        />
        <path
          d="M0,55 C240,95 380,20 580,45 C800,72 900,15 1120,40 C1250,55 1350,45 1440,35"
          fill="none"
          style={{ stroke: 'var(--color-burgundy-light)' }}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>

      <div className="container relative z-10">
        <Reveal>
          <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
            {t.skills.eyebrow}
            <span className="h-px w-10 bg-burgundy inline-block" />
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="heading-2 text-ink mb-14">{t.skills.heading}</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.title} delay={80 + gi * 90}>
              <div>
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="caption text-burgundy">{String(gi + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-lg text-ink font-semibold">{group.title}</h3>
                </div>
                <ul>
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group flex items-center justify-between gap-3 py-2.5 border-b border-stone/70"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        {item.icon}
                        <span className="text-sm text-ink/80 group-hover:text-burgundy group-hover:translate-x-1 transition-all duration-300 ease-out truncate">
                          {item.name}
                        </span>
                      </span>
                      <span className="h-1 w-1 rounded-full bg-burgundy scale-0 group-hover:scale-100 transition-transform duration-300 shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
