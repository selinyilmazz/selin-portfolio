import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Reveal from '@/app/components/Reveal';
import { PROJECTS, getProject } from '@/app/lib/projects';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Selin Yılmaz`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  return (
    <main>
      <Header />
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container">
          <Reveal>
            <Link href="/#projects" className="link inline-flex items-center gap-2 text-sm mb-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Projects
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:items-end mb-12">
            <div>
              <Reveal>
                <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
                  {project.category}
                  <span className="h-px w-10 bg-burgundy inline-block" />
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="heading-1 text-ink" style={{ fontSize: 'clamp(2.75rem, 2.2rem + 3vw, 4.75rem)' }}>
                  {project.name}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <p className="body-text text-ink/75">{project.description}</p>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-stone mb-16 photo-reveal">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                style={{ objectPosition: project.imagePosition }}
                className="object-cover"
                priority
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.62fr] gap-14">
            <div className="flex flex-col gap-14">
              <Reveal as="section">
                <h2 className="heading-3 text-ink mb-4">Overview</h2>
                <p className="body-text text-ink/80">{project.overview}</p>
              </Reveal>

              <Reveal as="section" delay={60}>
                <h2 className="heading-3 text-ink mb-4">Problem / Goal</h2>
                <p className="body-text text-ink/80">{project.problem}</p>
              </Reveal>

              <Reveal as="section" delay={120}>
                <h2 className="heading-3 text-ink mb-4">How It Works</h2>
                <ul className="flex flex-col gap-4">
                  {project.howItWorks.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="ghost-text text-2xl leading-none shrink-0" style={{ opacity: 0.28 }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="body-text text-ink/80">{step}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal as="section" delay={180}>
                <h2 className="heading-3 text-ink mb-4">Key Features</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-ink/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-burgundy mt-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {project.visualDesignNote && (
                <Reveal as="section" delay={200}>
                  <h2 className="heading-3 text-ink mb-4">Visual Design Approach</h2>
                  <p className="body-text text-ink/80">{project.visualDesignNote}</p>
                </Reveal>
              )}

              {project.gallery !== undefined && (
                <Reveal as="section" delay={220}>
                  <h2 className="heading-3 text-ink mb-4">Screenshots</h2>
                  {project.gallery.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.gallery.map((src) => (
                        <div
                          key={src}
                          className="relative aspect-[9/16] w-full overflow-hidden rounded-sm border border-stone"
                        >
                          <Image
                            src={src}
                            alt={`${project.name} screenshot`}
                            fill
                            sizes="(min-width: 1024px) 320px, 45vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="relative aspect-[9/16] w-full rounded-sm border border-dashed border-stone flex flex-col items-center justify-center gap-2 text-stone-dark"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 opacity-50"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 8h.01M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z"
                            />
                          </svg>
                          <span className="caption text-[0.65rem] opacity-70">Coming soon</span>
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>
              )}

              {project.developmentStatus && (
                <Reveal as="section" delay={240}>
                  <h2 className="heading-3 text-ink mb-4">Development Process &amp; Status</h2>
                  <p className="body-text text-ink/80">{project.developmentStatus}</p>
                </Reveal>
              )}
            </div>

            <div className="flex flex-col gap-10">
              <Reveal as="section" delay={80}>
                <h2 className="caption text-stone-dark mb-4">My Role</h2>
                <p className="body-text text-sm text-ink/80">{project.role}</p>
              </Reveal>

              <Reveal as="section" delay={140}>
                <h2 className="caption text-stone-dark mb-4">Technologies</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              {(project.url || project.storeLinks || project.github || project.privacyPolicyUrl) && (
                <Reveal as="section" delay={200} className="flex flex-col gap-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-primary justify-center"
                    >
                      Live Project
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </a>
                  )}
                  {project.storeLinks?.map((store) => (
                    <a
                      key={store.href}
                      href={store.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-primary justify-center"
                    >
                      {store.label}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </a>
                  ))}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-secondary justify-center"
                    >
                      View on GitHub
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </a>
                  )}
                  {project.privacyPolicyUrl && (
                    <Link
                      href={project.privacyPolicyUrl}
                      className="link inline-flex items-center gap-2 text-sm text-stone-dark justify-center mt-1"
                    >
                      Privacy Policy
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  )}
                </Reveal>
              )}
            </div>
          </div>

          <Reveal delay={100} className="mt-20 pt-10 border-t border-stone">
            <Link href="/#projects" className="link inline-flex items-center gap-2 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Projects
            </Link>
          </Reveal>
        </div>
      </article>
      <Footer />
    </main>
  );
}
