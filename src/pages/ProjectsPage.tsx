import React, {useMemo, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ExternalLink, Maximize2} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {ProjectCategoryId, ProjectEntry} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {ProjectDiagram} from '../components/ProjectDiagram';
import {ProjectModal} from '../components/ProjectModal';
import {Reveal} from '../components/Reveal';

export function ProjectsPage() {
  const {t} = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectEntry['id'] | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return t.projects.items;
    }
    if (activeCategory === 'web') {
      return t.projects.items.filter(
        (item) => item.category === 'web' || item.category === 'prototype',
      );
    }
    return t.projects.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, t.projects.items]);

  const selectedProject = useMemo(
    () => t.projects.items.find((item) => item.id === selectedProjectId) ?? null,
    [selectedProjectId, t.projects.items],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-11">
      <section aria-labelledby="projects-heading" className="border-b border-[var(--border-hairline)] pb-7">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
            {t.projects.kicker}
          </p>
        </div>
        <h1
          id="projects-heading"
          className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {t.projects.title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {t.projects.lead}
        </p>

        {/* Functional Category Filters with Motion Indicator */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={t.accessibility.projectFilterGroup}
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            {t.projects.filters.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[36px] rounded-sm px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected &&
                    (prefersReducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-sm bg-[var(--accent-primary)]"
                      />
                    ) : (
                      <motion.span
                        layoutId="projects-filter-indicator"
                        transition={{type: 'spring', stiffness: 400, damping: 32}}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-sm bg-[var(--accent-primary)]"
                      />
                    ))}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
            {t.projects.countLabel}: {filteredProjects.length} / {t.projects.items.length}
          </p>
        </div>
      </section>

      {/* Image-Led Visual Case Studies */}
      <section aria-live="polite" className="mt-9 space-y-10">
        {filteredProjects.length === 0 ? (
          <p className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
            {t.projects.emptyState}
          </p>
        ) : (
          filteredProjects.map((project, idx) => {
            const liveUrl = PROFILE_CONFIG.projectLiveUrls[project.id];
            const isReversed = idx % 2 === 1;
            const galleryCount = PROFILE_CONFIG.projectGalleries[project.id].length;

            return (
              <Reveal key={project.id} delay={idx * 0.04}>
                <article className="group grid grid-cols-1 items-center gap-7 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      aria-label={`${t.projects.inspectButton}: ${project.title}`}
                      className="relative block w-full cursor-pointer text-left"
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

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-end justify-end rounded-sm bg-black/0 p-3 opacity-0 transition-all duration-200 group-hover:bg-black/10 group-hover:opacity-100"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-sm">
                          <Maximize2 className="h-3 w-3 text-[var(--accent-text)]" />
                          <span>
                            {galleryCount > 0
                              ? `${t.projects.inspectButton} (${galleryCount})`
                              : t.projects.inspectButton}
                          </span>
                        </span>
                      </div>
                    </button>
                    {project.id === 'university-management' && (
                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        {t.projects.illustrationCaption}
                      </p>
                    )}
                  </div>

                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.academicContext}</span>
                        {project.id === 'university-management' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.projects.illustrationBadge}</span>
                          </>
                        )}
                      </div>

                      <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[var(--accent-text)]">
                        {project.subtitle}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        {project.stack.join(' · ')}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          className="group/btn inline-flex items-center gap-1.5 rounded-sm bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-primary-hover)]"
                        >
                          <span>{t.projects.inspectButton}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                        {liveUrl && (
                          <a
                            href={liveUrl}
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
                  </div>
                </article>
              </Reveal>
            );
          })
        )}
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProjectId(null)} />
    </div>
  );
}
