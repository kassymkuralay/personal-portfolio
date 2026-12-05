import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowDown, ArrowRight, ExternalLink} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {ProjectEntry} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';
import {PortraitFrame} from '../components/PortraitFrame';
import {ProjectDiagram} from '../components/ProjectDiagram';
import {ProjectModal} from '../components/ProjectModal';
import {Reveal} from '../components/Reveal';

export function HomePage() {
  const {t} = useLanguage();
  const {navigate, getHref} = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  const heroItem = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: {opacity: 0, y: 12},
          animate: {opacity: 1, y: 0},
          transition: {duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] as const},
        };

  const scrollToFocus = () => {
    const el = document.getElementById('home-focus');
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const leadProject = t.projects.items[0];
  const secondaryProjects = t.projects.items.slice(1);

  return (
    <div className="mx-auto max-w-6xl px-5 py-7 lg:px-8 lg:py-10">
      {/* Editorial Asymmetric First Screen */}
      <section
        aria-labelledby="home-hero-heading"
        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.div {...heroItem(0)} className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
              {t.home.kicker}
            </p>
          </motion.div>

          {PROFILE_CONFIG.fullName ? (
            <>
              <motion.h1
                id="home-hero-heading"
                {...heroItem(0.05)}
                className="mt-4 max-w-xl font-serif-display text-4xl leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.15rem]"
              >
                {PROFILE_CONFIG.fullName}
              </motion.h1>
              <motion.p
                {...heroItem(0.09)}
                className="mt-2.5 max-w-xl font-serif-display text-lg leading-snug font-medium text-[var(--accent-text)] sm:text-xl"
              >
                {t.home.headline}
              </motion.p>
            </>
          ) : (
            <motion.h1
              id="home-hero-heading"
              {...heroItem(0.06)}
              className="mt-4 max-w-xl font-serif-display text-3xl leading-[1.12] font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]"
            >
              {t.home.headline}
            </motion.h1>
          )}

          <motion.p
            {...heroItem(0.13)}
            className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]"
          >
            {t.home.intro}
          </motion.p>

          <motion.div
            {...heroItem(0.18)}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={getHref('projects')}
              onClick={(e) => {
                e.preventDefault();
                navigate('projects');
              }}
              className="group inline-flex items-center gap-2 rounded-sm bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)]"
            >
              <span>{t.home.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={getHref('contact')}
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="inline-flex items-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
            >
              {t.home.secondaryCta}
            </a>
          </motion.div>

          {/* Compact Animated Scroll Indicator */}
          <motion.div {...heroItem(0.24)} className="mt-8 hidden sm:block">
            <button
              type="button"
              onClick={scrollToFocus}
              className="group inline-flex items-center gap-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-text)]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-hairline)] transition-colors group-hover:border-[var(--accent-primary)]">
                {prefersReducedMotion ? (
                  <ArrowDown className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <motion.span
                    animate={{y: [0, 2.5, 0]}}
                    transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
                  >
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </motion.span>
                )}
              </span>
              <span>{t.home.scrollExplore}</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          {...heroItem(0.1)}
          className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <PortraitFrame />
        </motion.div>
      </section>

      {/* Focus Areas — Concise Editorial Strip */}
      <Reveal className="mt-12 border-t border-[var(--border-hairline)] pt-8 lg:mt-14">
        <div id="home-focus" className="scroll-mt-20 flex items-center justify-between gap-4">
          <h2 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            {t.home.overviewHeading}
          </h2>
          <a
            href={getHref('about')}
            onClick={(e) => {
              e.preventDefault();
              navigate('about');
            }}
            className="group inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
          >
            <span>{t.nav.about}</span>
            <ArrowRight
              className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-5 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.home.overviewPillars.map((pillar, idx) => (
            <article
              key={pillar.index}
              className={`group py-5 transition-colors md:py-4 ${
                idx === 0
                  ? 'md:pr-7'
                  : idx === 1
                    ? 'md:px-7'
                    : 'md:pl-7'
              }`}
            >
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                  {pillar.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{pillar.label}</span>
              </div>
              <h3 className="mt-2 font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </Reveal>

      {/* Selected Projects — Visual Showcase */}
      <Reveal className="mt-12 pt-2 lg:mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {t.home.featuredHeading}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
              {t.home.featuredSubheading}
            </p>
          </div>

          <a
            href={getHref('projects')}
            onClick={(e) => {
              e.preventDefault();
              navigate('projects');
            }}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] whitespace-nowrap hover:underline"
          >
            <span>{t.home.viewAllProjects}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Lead Project Showcase */}
        {leadProject && (
          <article className="group mt-6 grid grid-cols-1 items-center gap-6 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedProject(leadProject)}
                className="block w-full cursor-pointer text-left"
                aria-label={`${t.projects.inspectButton}: ${leadProject.title}`}
              >
                <ProjectDiagram
                  projectId={leadProject.id}
                  title={leadProject.title}
                  hoverZoom={true}
                />
              </button>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                    {leadProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadProject.categoryLabel}</span>
                </div>
                <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[var(--text-primary)]">
                  {leadProject.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-text)]">
                  {leadProject.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {leadProject.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(leadProject)}
                  className="rounded-sm bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  {t.projects.inspectButton}
                </button>
                {PROFILE_CONFIG.projectLiveUrls[leadProject.id] && (
                  <a
                    href={PROFILE_CONFIG.projectLiveUrls[leadProject.id]!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)]"
                  >
                    <span>{t.projects.liveProjectButton}</span>
                    <ExternalLink className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Secondary Projects Visual Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="block w-full cursor-pointer text-left"
                  aria-label={`${t.projects.inspectButton}: ${project.title}`}
                >
                  <ProjectDiagram
                    projectId={project.id}
                    title={
                      project.id === 'university-management'
                        ? `${project.title} — ${t.projects.illustrationCaption}`
                        : project.title
                    }
                    hoverZoom={true}
                  />
                </button>
                {project.id === 'university-management' && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    {t.projects.illustrationCaption}
                  </p>
                )}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                    {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.categoryLabel}</span>
                  {project.id === 'university-management' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t.projects.illustrationBadge}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                <span className="truncate text-xs text-[var(--text-muted)]">
                  {project.stack.slice(0, 3).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="shrink-0 rounded-sm bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  {t.projects.inspectButton}
                </button>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      {/* Next Step Closing Band */}
      <Reveal className="mt-12 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 editorial-surface-texture sm:p-7">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium text-[var(--accent-text)]">
              {t.home.futurePreviewKicker}
            </p>
            <h2 className="mt-1 font-serif-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              {t.home.futurePreviewTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
              {t.home.futurePreviewDescription}
            </p>
          </div>
          <a
            href={getHref('about')}
            onClick={(e) => {
              e.preventDefault();
              navigate('about', 'future-plans');
            }}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-primary-hover)] md:self-center"
          >
            <span>{t.home.futurePreviewLink}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </Reveal>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
