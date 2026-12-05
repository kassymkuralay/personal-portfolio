import React, {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Code2, Cpu, Database, Layout, PenTool, Terminal} from 'lucide-react';
import {SkillCategoryId, SkillSubgroup} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {Reveal} from '../components/Reveal';

const SKILL_ICON_MAP: Record<
  SkillCategoryId,
  React.ComponentType<{className?: string; 'aria-hidden'?: boolean}>
> = {
  programming: Code2,
  frontend: Layout,
  design: PenTool,
  databases: Database,
};

const SUBGROUP_ICON_MAP: Record<
  SkillSubgroup['id'],
  React.ComponentType<{className?: string; 'aria-hidden'?: boolean}>
> = {
  python: Terminal,
  cpp: Cpu,
  java: Code2,
};

export function SkillsPage() {
  const {t} = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<SkillCategoryId>('programming');

  const activeCategory =
    t.skills.categories.find((cat) => cat.id === activeId) ?? t.skills.categories[0];
  const ActiveIcon = SKILL_ICON_MAP[activeCategory.id];

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-11">
      <section aria-labelledby="skills-heading" className="border-b border-[var(--border-hairline)] pb-7">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
            {t.skills.kicker}
          </p>
        </div>
        <h1
          id="skills-heading"
          className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {t.skills.title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {t.skills.lead}
        </p>
      </section>

      {/* Interactive Category Selector */}
      <Reveal className="mt-8">
        <div
          role="tablist"
          aria-label={t.accessibility.skillCategoryTabs}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {t.skills.categories.map((category, idx) => {
            const IconComponent = SKILL_ICON_MAP[category.id];
            const isSelected = category.id === activeCategory.id;
            const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
              const cats = t.skills.categories;
              let nextIdx = -1;
              if (event.key === 'ArrowRight') {
                nextIdx = (idx + 1) % cats.length;
              } else if (event.key === 'ArrowLeft') {
                nextIdx = (idx - 1 + cats.length) % cats.length;
              } else if (event.key === 'Home') {
                nextIdx = 0;
              } else if (event.key === 'End') {
                nextIdx = cats.length - 1;
              }
              if (nextIdx >= 0) {
                event.preventDefault();
                setActiveId(cats[nextIdx].id);
                const parent = event.currentTarget.parentElement;
                const nextButton = parent?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx];
                nextButton?.focus();
              }
            };
            return (
              <button
                key={category.id}
                id={`skill-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`skill-panel-${category.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={handleTabKeyDown}
                className={`relative flex min-h-[54px] items-center gap-3 rounded-sm border px-4 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isSelected &&
                  (prefersReducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-primary)]"
                    />
                  ) : (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{type: 'spring', stiffness: 400, damping: 32}}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-primary)]"
                    />
                  ))}
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]'
                  }`}
                >
                  <IconComponent className="h-4 w-4" aria-hidden={true} />
                </span>
                <span className="min-w-0 truncate text-sm font-semibold">
                  {category.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Details Panel */}
        <div className="mt-5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 editorial-surface-texture sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory.id}
              id={`skill-panel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeCategory.id}`}
              tabIndex={0}
              initial={prefersReducedMotion ? false : {opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
              transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-text)]">
                    <ActiveIcon className="h-3.5 w-3.5" aria-hidden={true} />
                    <span>{activeCategory.context}</span>
                  </div>
                  <h2 className="mt-1.5 font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                    {activeCategory.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              {activeCategory.subgroups && activeCategory.subgroups.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {activeCategory.subgroups.map((sub, idx) => {
                    const SubIcon = SUBGROUP_ICON_MAP[sub.id];
                    return (
                      <article
                        key={sub.id}
                        className={`py-5 md:py-2 ${
                          idx === 0
                            ? 'md:pr-6'
                            : idx === 1
                              ? 'md:px-6'
                              : 'md:pl-6'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-medium text-[var(--text-muted)]">
                              {sub.context}
                            </p>
                            <h3 className="mt-0.5 font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                              {sub.title}
                            </h3>
                          </div>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent-text)]">
                            <SubIcon className="h-4 w-4" aria-hidden={true} />
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {sub.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {sub.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCategory.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)]"
                    >
                      <span className="font-mono-code text-xs tabular-nums text-[var(--accent-text)]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}
