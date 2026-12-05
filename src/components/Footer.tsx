import React from 'react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {RouteId} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

const ALL_ROUTES: RouteId[] = ['home', 'about', 'projects', 'skills', 'activities', 'contact'];

export function Footer() {
  const {t, language} = useLanguage();
  const {navigate, getHref, currentRoute} = useRouter();

  const ownerLabel = PROFILE_CONFIG.fullName ?? t.brand.defaultOwnerLabel;

  return (
    <footer className="mt-12 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-9 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-serif-display text-lg font-semibold text-[var(--text-primary)]">
              {ownerLabel}
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t.footer.academicNote}
            </p>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {PROFILE_CONFIG.cityLabel[language]}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {t.footer.navigationTitle}
            </h2>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
              {ALL_ROUTES.map((route) => {
                const isActive = currentRoute === route;
                return (
                  <li key={route}>
                    <a
                      href={getHref(route)}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(route);
                      }}
                      className={`inline-block py-0.5 text-sm transition-colors ${
                        isActive
                          ? 'font-semibold text-[var(--accent-text)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {t.nav[route]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
