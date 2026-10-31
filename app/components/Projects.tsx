'use client';

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import useReducedMotion from './useReducedMotion';
import { useLanguage } from '../lib/i18n/LanguageContext';
import { PROJECTS, type Project } from '../lib/projects';

function ProjectCard({
  project,
  index,
  reducedMotion,
  category,
  description,
  viewProjectLabel,
}: {
  project: Project;
  index: number;
  reducedMotion: boolean;
  category: string;
  description: string;
  viewProjectLabel: string;
}) {
  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 5;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = reducedMotion
      ? ''
      : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      data-card
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card group relative shrink-0 snap-start w-[80vw] sm:w-[360px] rounded-sm border border-band-text/10 bg-band-soft overflow-hidden flex flex-col"
    >
      <div className="relative h-48 sm:h-52 overflow-hidden border-b border-band-text/10 bg-band">
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 1024px) 360px, 80vw"
          style={{ objectPosition: project.imagePosition }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        <span className="absolute top-4 left-4 caption text-band-text bg-band/70 px-2.5 py-1 rounded-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute top-4 right-4 h-8 w-8 rounded-full border border-band-text/30 bg-band/50 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-burgundy group-hover:bg-burgundy transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-band-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
          </svg>
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span className="caption text-burgundy-light mb-2">{category}</span>
        <h3 className="heading-3 text-band-text mb-3 text-xl group-hover:text-burgundy-light transition-colors duration-300">
          {project.name}
        </h3>
        <p className="text-sm leading-relaxed text-band-text/65 mb-6 flex-1">{description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag-pill tag-pill-dark text-xs">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-4 border-t border-band-text/10 text-sm">
          <span className="flex items-center gap-2 text-band-text/80 group-hover:text-burgundy-light transition-colors duration-300">
            {viewProjectLabel}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const scrollBy = (dir: 1 | -1) => {
    const node = railRef.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>('[data-card]');
    const distance = card ? card.offsetWidth + 24 : 360;
    node.scrollBy({ left: dir * distance, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    const node = railRef.current;
    if (!node) return;
    const cards = node.querySelectorAll<HTMLElement>('[data-card]');
    const target = cards[index];
    if (target) {
      node.scrollTo({ left: target.offsetLeft - 4, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const node = railRef.current;
    if (!node) return;

    let ticking = false;
    const updateActive = () => {
      const cards = Array.from(node.querySelectorAll<HTMLElement>('[data-card]'));
      const center = node.scrollLeft + node.clientWidth / 2;
      let closest = 0;
      let minDistance = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - center);
        if (distance < minDistance) {
          minDistance = distance;
          closest = i;
        }
      });
      setActiveIndex(closest);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    };

    node.addEventListener('scroll', onScroll, { passive: true });
    updateActive();
    return () => node.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="projects" className="relative section bg-band text-band-text">
      <svg
        aria-hidden
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-12 h-16 w-full overflow-visible blur-xl sm:-top-20 sm:h-24 md:-top-28 md:h-32"
      >
        <defs>
          <linearGradient id="projectsWaveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a1c29" />
            <stop offset="55%" stopColor="#2a1512" />
            <stop offset="100%" style={{ stopColor: 'var(--color-band)' }} />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C260,170 420,60 700,100 C960,138 1080,50 1440,110 L1440,200 L0,200 Z"
          fill="url(#projectsWaveFill)"
        />
        <path
          d="M0,90 C260,150 420,40 700,80 C960,118 1080,20 1440,70"
          fill="none"
          style={{ stroke: 'var(--color-burgundy-light)' }}
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle cx="330" cy="150" r="4" style={{ fill: 'var(--color-burgundy)' }} />
        <circle cx="1080" cy="35" r="4" style={{ fill: 'var(--color-burgundy)' }} />
      </svg>

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <Reveal>
              <span className="eyebrow text-band-text/70 flex items-center gap-3 mb-4">
                {t.projects.eyebrow}
                <span className="h-px w-10 bg-burgundy inline-block" />
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading-2 text-band-text mb-5">
                {t.projects.headingLine1}
                <br />
                {t.projects.headingLine2}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="body-text text-band-text/70 max-w-md">{t.projects.description}</p>
            </Reveal>
          </div>

          <Reveal delay={180} className="flex items-center gap-3 md:mb-1">
            <Magnetic
              as="button"
              type="button"
              aria-label={t.projects.prev}
              onClick={() => scrollBy(-1)}
              strength={0.4}
              maxOffset={8}
              className="h-11 w-11 rounded-full border border-band-text/25 flex items-center justify-center hover:border-burgundy hover:bg-burgundy transition-all duration-300 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Magnetic>
            <Magnetic
              as="button"
              type="button"
              aria-label={t.projects.next}
              onClick={() => scrollBy(1)}
              strength={0.4}
              maxOffset={8}
              className="h-11 w-11 rounded-full border border-band-text/25 flex items-center justify-center hover:border-burgundy hover:bg-burgundy transition-all duration-300 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div
            ref={railRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory scroll-pl-1"
          >
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                reducedMotion={reducedMotion}
                category={t.projects.items[project.slug]?.category ?? project.category}
                description={t.projects.items[project.slug]?.description ?? project.description}
                viewProjectLabel={t.projects.viewProject}
              />
            ))}
          </div>
        </Reveal>

        <div className="flex items-center justify-center gap-2 mt-9">
          {PROJECTS.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              aria-label={`${t.projects.viewProject}: ${project.name}`}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'w-7 bg-burgundy' : 'w-1.5 bg-band-text/25 hover:bg-band-text/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
