import React, {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Award, BookOpen, ChevronDown, Croissant, Film, Users} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {Reveal} from '../components/Reveal';

const INTEREST_ICONS = [Croissant, BookOpen, Film];

export function ActivitiesPage() {
  const {t} = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [openExtra, setOpenExtra] = useState<string>(
    t.activities.extracurricularList[0]?.id ?? '',
  );
  const [openAchievement, setOpenAchievement] = useState<string>(
    t.activities.achievementsList[0]?.id ?? '',
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-11">
      <section aria-labelledby="activities-heading" className="border-b border-[var(--border-hairline)] pb-7">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
            {t.activities.kicker}
          </p>
        </div>
        <h1
          id="activities-heading"
          className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {t.activities.title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {t.activities.lead}
        </p>
      </section>

      {/* Sections 1 & 2: Distinct Extracurricular Activities + Achievements/Courses Split */}
      <Reveal className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Extracurricular Activities */}
        <section
          aria-labelledby="extracurricular-heading"
          className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:col-span-6"
        >
          <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
            <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2
              id="extracurricular-heading"
              className="font-serif-display text-2xl font-semibold text-[var(--text-primary)]"
            >
              {t.activities.extracurricularHeading}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {t.activities.extracurricularLead}
          </p>

          <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {t.activities.extracurricularList.map((entry, idx) => {
              const isOpen = openExtra === entry.id;
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    id={`extra-toggle-${entry.id}`}
                    aria-controls={`extra-panel-${entry.id}`}
                    onClick={() => setOpenExtra((prev) => (prev === entry.id ? '' : entry.id))}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 py-4 text-left transition-colors hover:text-[var(--accent-text)]"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                          0{idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.category}</span>
                      </div>
                      <h3 className="mt-1 font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                        {entry.title}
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
                        id={`extra-panel-${entry.id}`}
                        role="region"
                        aria-labelledby={`extra-toggle-${entry.id}`}
                        initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                        animate={
                          prefersReducedMotion ? {opacity: 1} : {opacity: 1, height: 'auto'}
                        }
                        exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
                        transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {entry.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievements & Additional Courses */}
        <section
          aria-labelledby="achievements-heading"
          className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 p-6 lg:col-span-6"
        >
          <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
            <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2
              id="achievements-heading"
              className="font-serif-display text-2xl font-semibold text-[var(--text-primary)]"
            >
              {t.activities.achievementsHeading}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {t.activities.achievementsLead}
          </p>

          <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {t.activities.achievementsList.map((entry, idx) => {
              const isOpen = openAchievement === entry.id;
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    id={`achievement-toggle-${entry.id}`}
                    aria-controls={`achievement-panel-${entry.id}`}
                    onClick={() =>
                      setOpenAchievement((prev) => (prev === entry.id ? '' : entry.id))
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 py-4 text-left transition-colors hover:text-[var(--accent-text)]"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-mono-code tabular-nums text-[var(--accent-text)]">
                          0{idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.category}</span>
                      </div>
                      <h3 className="mt-1 font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                        {entry.title}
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
                        id={`achievement-panel-${entry.id}`}
                        role="region"
                        aria-labelledby={`achievement-toggle-${entry.id}`}
                        initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                        animate={
                          prefersReducedMotion ? {opacity: 1} : {opacity: 1, height: 'auto'}
                        }
                        exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
                        transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {entry.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Section 3: Personal Interests — Warm Editorial Strip */}
      <Reveal className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <div className="max-w-2xl">
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {t.activities.interestsHeading}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {t.activities.interestsLead}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-hairline)] rounded-sm border border-[var(--border-hairline)] bg-[var(--accent-tint)]/30 md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.activities.interests.map((interest, idx) => {
            const IconComponent = INTEREST_ICONS[idx % INTEREST_ICONS.length];
            return (
              <article
                key={interest.title}
                className="group p-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent-text)] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <IconComponent className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {interest.note}
                </p>
              </article>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
