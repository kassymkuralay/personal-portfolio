import React, {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ChevronLeft, ChevronRight, ExternalLink, Maximize2, X} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {ProjectEntry} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {ProjectDiagram} from './ProjectDiagram';

type CaseStudyTab = 'overview' | 'features' | 'technologies' | 'gallery';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const {t} = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const lightboxTriggerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('overview');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const galleryImages = project ? PROFILE_CONFIG.projectGalleries[project.id] : [];
  const coverImage = project ? PROFILE_CONFIG.projectScreenshots[project.id] : null;
  const liveUrl = project ? PROFILE_CONFIG.projectLiveUrls[project.id] : null;
  const hasGallery = galleryImages.length > 0;
  const isIllustrationCover = project?.id === 'university-management' && Boolean(coverImage);
  const currentSrc = hasGallery ? galleryImages[activeIndex] ?? galleryImages[0] : coverImage;
  const currentCaption = hasGallery
    ? project?.galleryCaptions[activeIndex] ?? project?.title ?? ''
    : isIllustrationCover
      ? t.projects.illustrationCaption
      : project?.title ?? '';

  const availableTabs = useMemo<{id: CaseStudyTab; label: string}[]>(() => {
    const base: {id: CaseStudyTab; label: string}[] = [
      {id: 'overview', label: t.projects.tabs.overview},
      {id: 'features', label: t.projects.tabs.features},
      {id: 'technologies', label: t.projects.tabs.technologies},
    ];
    if (hasGallery) {
      base.push({id: 'gallery', label: t.projects.tabs.gallery});
    }
    return base;
  }, [hasGallery, t.projects.tabs]);

  useEffect(() => {
    setActiveIndex(0);
    setActiveTab('overview');
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      const returnTarget = previouslyFocusedRef.current;
      previouslyFocusedRef.current = null;
      if (returnTarget && document.contains(returnTarget)) {
        returnTarget.focus();
      }
    };
  }, [project]);

  useEffect(() => {
    if (!project) {
      return;
    }
    if (lightboxOpen) {
      lightboxTriggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const focusTimer = window.requestAnimationFrame(() => {
        lightboxCloseButtonRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(focusTimer);
    }

    const trigger = lightboxTriggerRef.current;
    lightboxTriggerRef.current = null;
    if (trigger && document.contains(trigger)) {
      trigger.focus();
    }
  }, [lightboxOpen, project]);

  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
        return;
      }

      if (event.key === 'Tab') {
        const container = lightboxOpen ? lightboxRef.current : modalRef.current;
        if (container) {
          const focusables = Array.from(
            container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
          ).filter((el) => el.offsetParent !== null || el === document.activeElement);

          if (focusables.length === 0) {
            event.preventDefault();
            return;
          }

          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement;

          if (event.shiftKey) {
            if (active === first || !container.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else if (active === last || !container.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (hasGallery && galleryImages.length > 1 && (lightboxOpen || activeTab === 'gallery')) {
        if (event.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % galleryImages.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, lightboxOpen, hasGallery, galleryImages.length, activeTab]);

  const handlePrev = () => {
    if (galleryImages.length > 1) {
      setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const handleNext = () => {
    if (galleryImages.length > 1) {
      setActiveIndex((prev) => (prev + 1) % galleryImages.length);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? false : {opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 12, scale: 0.99}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 8, scale: 0.99}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 shadow-xl sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                    {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.academicContext}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 font-serif-display text-2xl font-semibold text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t.accessibility.closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Visual Stage (Screenshot Preview or Illustrative Cover) */}
            <div className="mt-5">
              {currentSrc ? (
                <div>
                  <div className="group relative">
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`${t.accessibility.openFullSize}: ${currentCaption}`}
                      className="block w-full cursor-zoom-in rounded-sm"
                    >
                      <ProjectDiagram
                        projectId={project.id}
                        title={currentCaption}
                        imageSrc={currentSrc}
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] shadow-sm transition-colors group-hover:border-[var(--accent-primary)]">
                        <Maximize2 className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
                        <span>{t.accessibility.openFullSize}</span>
                      </span>
                    </button>

                    {hasGallery && galleryImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label={t.accessibility.previousImage}
                          className="absolute top-1/2 left-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 text-[var(--text-primary)] shadow-sm transition-all hover:border-[var(--accent-primary)] hover:bg-[var(--bg-canvas)]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label={t.accessibility.nextImage}
                          className="absolute top-1/2 right-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 text-[var(--text-primary)] shadow-sm transition-all hover:border-[var(--accent-primary)] hover:bg-[var(--bg-canvas)]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <p className="font-medium text-[var(--text-secondary)]">
                      {currentCaption}
                      {hasGallery && galleryImages.length > 1 && (
                        <span className="ml-2 font-mono-code text-[var(--text-muted)] tabular-nums">
                          ({activeIndex + 1}/{galleryImages.length})
                        </span>
                      )}
                    </p>
                    <p className="text-[var(--text-muted)]">{t.projects.fullSizeHint}</p>
                  </div>
                </div>
              ) : (
                <ProjectDiagram projectId={project.id} title={project.title} imageSrc={null} />
              )}
            </div>

            {/* Progressive Disclosure Case Study Tabs */}
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <div
                role="tablist"
                aria-label={t.accessibility.caseStudyTabs}
                className="flex flex-wrap gap-1 border-b border-[var(--border-hairline)]"
              >
                {availableTabs.map((tab, idx) => {
                  const isSelected = activeTab === tab.id;
                  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
                    let nextIdx = -1;
                    if (event.key === 'ArrowRight') {
                      nextIdx = (idx + 1) % availableTabs.length;
                    } else if (event.key === 'ArrowLeft') {
                      nextIdx = (idx - 1 + availableTabs.length) % availableTabs.length;
                    } else if (event.key === 'Home') {
                      nextIdx = 0;
                    } else if (event.key === 'End') {
                      nextIdx = availableTabs.length - 1;
                    }
                    if (nextIdx >= 0) {
                      event.preventDefault();
                      event.stopPropagation();
                      setActiveTab(availableTabs[nextIdx].id);
                      const nextBtn = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx];
                      nextBtn?.focus();
                    }
                  };
                  return (
                    <button
                      key={tab.id}
                      id={`case-study-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`case-study-panel-${tab.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={handleTabKeyDown}
                      className={`relative min-h-[40px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label}
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--accent-primary)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTab}
                    id={`case-study-panel-${activeTab}`}
                    role="tabpanel"
                    aria-labelledby={`case-study-tab-${activeTab}`}
                    tabIndex={0}
                    initial={prefersReducedMotion ? false : {opacity: 0, y: 4}}
                    animate={{opacity: 1, y: 0}}
                    exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -4}}
                    transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                  >
                    {activeTab === 'overview' && (
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                          {project.summary}
                        </p>
                        <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
                          <div>
                            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                              {t.projects.architectureHeading}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {project.architectureNote}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                              {t.projects.contextHeading}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                              {project.academicContext}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'features' && (
                      <div>
                        <h3 className="sr-only">{t.projects.highlightsHeading}</h3>
                        <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                          {project.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                            >
                              <span className="mt-0.5 font-mono-code text-xs tabular-nums text-[var(--accent-text)]">
                                0{idx + 1}.
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'technologies' && (
                      <div>
                        <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                          {t.projects.stackHeading}
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {project.stack.map((tech, idx) => (
                            <li
                              key={tech}
                              className="flex items-center gap-3 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                            >
                              <span className="font-mono-code text-xs tabular-nums text-[var(--accent-text)]">
                                0{idx + 1}
                              </span>
                              <span>{tech}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'gallery' && hasGallery && (
                      <div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {galleryImages.map((src, idx) => {
                            const isSelected = idx === activeIndex;
                            const caption = project.galleryCaptions[idx] ?? project.title;
                            return (
                              <button
                                key={src}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-pressed={isSelected}
                                className={`group overflow-hidden rounded-sm border bg-[var(--bg-surface)] p-1.5 text-left transition-all ${
                                  isSelected
                                    ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]'
                                    : 'border-[var(--border-hairline)] opacity-80 hover:border-[var(--border-strong)] hover:opacity-100'
                                }`}
                              >
                                <div className="aspect-[2/1] w-full overflow-hidden rounded-xs bg-[var(--bg-canvas)]">
                                  <img
                                    src={src}
                                    alt={caption}
                                    referrerPolicy="no-referrer"
                                    className="block h-full w-full object-contain"
                                  />
                                </div>
                                <p className="mt-1.5 truncate px-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                                  {caption}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
              <div>
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[var(--accent-primary)] bg-[var(--accent-tint)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] whitespace-nowrap transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)]"
                  >
                    <span>{t.projects.liveProjectButton}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-sm bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                {t.projects.closeDetailsButton}
              </button>
            </div>
          </motion.div>

          {/* Full-Size Image Preview Lightbox */}
          <AnimatePresence>
            {lightboxOpen && currentSrc && (
              <motion.div
                ref={lightboxRef}
                key="project-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={currentCaption}
                initial={prefersReducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.16}}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/88 p-4 sm:p-8"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setLightboxOpen(false);
                  }
                }}
              >
                <div className="mb-3 flex w-full max-w-6xl items-center justify-between gap-4 text-white">
                  <p className="truncate text-sm font-medium">
                    {currentCaption}
                    {hasGallery && galleryImages.length > 1 && (
                      <>
                        {' · '}
                        <span className="font-mono-code text-xs text-white/75 tabular-nums">
                          {activeIndex + 1} / {galleryImages.length}
                        </span>
                      </>
                    )}
                  </p>
                  <button
                    ref={lightboxCloseButtonRef}
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label={t.accessibility.closeLightbox}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/25 bg-black/40 text-white transition-colors hover:bg-white/15"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="relative flex max-h-[82vh] w-full max-w-6xl items-center justify-center">
                  {hasGallery && galleryImages.length > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t.accessibility.previousImage}
                      className="mr-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/15 sm:mr-4"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}

                  <img
                    src={currentSrc}
                    alt={currentCaption}
                    referrerPolicy="no-referrer"
                    className="max-h-[80vh] max-w-full rounded-sm border border-white/15 bg-white object-contain shadow-2xl"
                  />

                  {hasGallery && galleryImages.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t.accessibility.nextImage}
                      className="ml-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/15 sm:ml-4"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
