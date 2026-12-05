import React, {useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ChevronDown} from 'lucide-react';
import {CourseworkCategoryId} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {Reveal} from '../components/Reveal';

export function AboutPage() {
  const {t} = useLanguage();
  const {institutionCard} = t.about;
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [expandedStageIndex, setExpandedStageIndex] = useState<string>('04');
  const [courseFilter, setCourseFilter] = useState<CourseworkCategoryId>('all');
  const [expandedCompleted, setExpandedCompleted] = useState<Record<string, boolean>>({
    'web-development': true,
  });
  const [expandedCurrent, setExpandedCurrent] = useState<Record<string, boolean>>({
    'software-engineering': true,
  });

  const {scrollYProgress} = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 68%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const filteredCompleted = useMemo(() => {
    if (courseFilter === 'all') {
      return t.about.completedCoursework;
    }
    return t.about.completedCoursework.filter((course) => course.category === courseFilter);
  }, [courseFilter, t.about.completedCoursework]);

  const toggleCompletedCourse = (id: string) => {
    setExpandedCompleted((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleCurrentCourse = (id: string) => {
    setExpandedCurrent((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-11">
      {/* Narrative Header + Academic Profile */}
      <section
        aria-labelledby="about-heading"
        className="grid grid-cols-1 items-end gap-8 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
              {t.about.kicker}
            </p>
          </div>
          <h1
            id="about-heading"
            className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {t.about.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {t.about.lead}
          </p>
        </div>

        <div className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
          <dl className="divide-y divide-[var(--border-hairline)]">
            <div className="pb-3">
              <dt className="text-xs font-medium text-[var(--text-muted)]">
                {institutionCard.universityLabel}
              </dt>
              <dd className="mt-0.5 font-serif-display text-base font-semibold text-[var(--text-primary)]">
                {institutionCard.universityName}
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs font-medium text-[var(--text-muted)]">
                {institutionCard.majorLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                {institutionCard.majorName} · {institutionCard.standingValue}
              </dd>
            </div>
            <div className="pt-3">
              <dt className="text-xs font-medium text-[var(--text-muted)]">
                {institutionCard.previousSchoolLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                {institutionCard.previousSchoolName}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Compact Interactive Education Timeline */}
      <Reveal className="mt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {t.about.timelineHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.about.timelineIntro}
            </p>
          </div>

          <div ref={timelineRef} className="relative pl-8 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2.5 w-[1px] bg-[var(--border-hairline)]"
            />
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{scaleY: spineScaleY}}
                className="absolute top-3 bottom-3 left-2.5 w-[1.5px] origin-top bg-[var(--accent-primary)]"
              />
            )}

            <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {t.about.timeline.map((item) => {
                const isOpen = expandedStageIndex === item.index;
                return (
                  <li key={item.index} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-[var(--bg-canvas)] transition-colors ${
                        isOpen
                          ? 'border-[var(--accent-primary)]'
                          : 'border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isOpen ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
                        }`}
                      />
                    </span>

                    <button
                      type="button"
                      id={`timeline-toggle-${item.index}`}
                      aria-controls={`timeline-panel-${item.index}`}
                      onClick={() =>
                        setExpandedStageIndex((prev) =>
                          prev === item.index ? '' : item.index,
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[var(--accent-text)]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="font-mono-code font-medium tabular-nums text-[var(--accent-text)]">
                            {item.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.institution}</span>
                        </div>
                        <h3 className="mt-1 font-serif-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                          {item.stage}
                        </h3>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`timeline-panel-${item.index}`}
                          role="region"
                          aria-labelledby={`timeline-toggle-${item.index}`}
                          initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                          animate={
                            prefersReducedMotion
                              ? {opacity: 1}
                              : {opacity: 1, height: 'auto'}
                          }
                          exit={
                            prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}
                          }
                          transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.summary}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Reveal>

      {/* Categorized & Expandable Coursework */}
      <Reveal className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Completed Coursework with Category Tabs + Expandable Rows */}
          <div className="lg:col-span-7">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              {t.about.courseworkHeading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.about.courseworkIntro}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-text)]">
                {t.about.completedHeading}
              </h3>

              <div
                role="group"
                aria-label={t.accessibility.courseworkFilterGroup}
                className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
              >
                {t.about.courseworkCategories.map((cat) => {
                  const isSelected = courseFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCourseFilter(cat.id)}
                      aria-pressed={isSelected}
                      className={`relative min-h-[32px] rounded-sm px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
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
                            layoutId="coursework-filter-indicator"
                            transition={{type: 'spring', stiffness: 400, damping: 32}}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-sm bg-[var(--accent-primary)]"
                          />
                        ))}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {filteredCompleted.map((subject, idx) => {
                const isOpen = Boolean(expandedCompleted[subject.id]);
                return (
                  <div key={subject.id} className="transition-colors hover:bg-[var(--bg-surface)]/40">
                    <button
                      type="button"
                      id={`completed-course-toggle-${subject.id}`}
                      aria-controls={`completed-course-panel-${subject.id}`}
                      onClick={() => toggleCompletedCourse(subject.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-2 py-3.5 text-left"
                    >
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-mono-code text-[11px] tabular-nums text-[var(--accent-text)]">
                          0{idx + 1}
                        </span>
                        <span className="font-serif-display text-base font-semibold text-[var(--text-primary)]">
                          {subject.name}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          · {subject.categoryLabel}
                        </span>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`completed-course-panel-${subject.id}`}
                          role="region"
                          aria-labelledby={`completed-course-toggle-${subject.id}`}
                          initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                          animate={
                            prefersReducedMotion
                              ? {opacity: 1}
                              : {opacity: 1, height: 'auto'}
                          }
                          exit={
                            prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}
                          }
                          transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                          className="overflow-hidden"
                        >
                          <p className="pr-8 pb-3.5 pl-8 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {subject.focus}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Coursework — Separate Compact Expandable Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[var(--border-strong)]/60 bg-[var(--accent-tint)]/35 p-5 sm:p-6">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-text)]">
                {t.about.currentHeading}
              </h3>

              <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                {t.about.currentCoursework.map((subject, idx) => {
                  const isOpen = Boolean(expandedCurrent[subject.id]);
                  return (
                    <div key={subject.id}>
                      <button
                        type="button"
                        id={`current-course-toggle-${subject.id}`}
                        aria-controls={`current-course-panel-${subject.id}`}
                        onClick={() => toggleCurrentCourse(subject.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-[var(--accent-text)]"
                      >
                        <div className="min-w-0">
                          <span className="font-mono-code text-[11px] tabular-nums text-[var(--accent-text)]">
                            0{idx + 1} · {subject.categoryLabel}
                          </span>
                          <h4 className="mt-0.5 font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                            {subject.name}
                          </h4>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`current-course-panel-${subject.id}`}
                            role="region"
                            aria-labelledby={`current-course-toggle-${subject.id}`}
                            initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                            animate={
                              prefersReducedMotion
                                ? {opacity: 1}
                                : {opacity: 1, height: 'auto'}
                            }
                            exit={
                              prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}
                            }
                            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                            className="overflow-hidden"
                          >
                            <p className="pb-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {subject.focus}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Future Goals — Relocated from Activities onto About */}
      <Reveal className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <section id="future-plans" aria-labelledby="future-plans-heading" className="scroll-mt-20">
          <div className="max-w-2xl">
            <h2
              id="future-plans-heading"
              className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
            >
              {t.about.futureHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t.about.futureLead}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.about.futureGoals.map((goal) => (
              <article
                key={goal.index}
                className="group flex flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-medium tabular-nums text-[var(--accent-text)]">
                      {goal.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-6 bg-[var(--border-hairline)] transition-all duration-200 group-hover:w-12 group-hover:bg-[var(--accent-primary)]"
                    />
                  </div>
                  <h3 className="mt-3 font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {goal.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
