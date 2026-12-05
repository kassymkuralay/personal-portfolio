import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {RouteId, SUPPORTED_LANGUAGES} from '../i18n';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';
import {useTheme} from '../context/ThemeContext';

const ALL_NAV_ROUTES: RouteId[] = ['home', 'about', 'projects', 'skills', 'activities', 'contact'];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const {t, language, setLanguage} = useLanguage();
  const {currentRoute, navigate, getHref} = useRouter();
  const {theme, toggleTheme} = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const focusTimer = window.setTimeout(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])');
      firstLink?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const drawerFocusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);
        const toggleBtn = menuButtonRef.current;
        const focusables = toggleBtn ? [toggleBtn, ...drawerFocusables] : drawerFocusables;
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const brandTitle = PROFILE_CONFIG.fullName ?? t.brand.wordmark;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href={getHref('home')}
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
          className="group relative font-serif-display text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent-text)]"
        >
          {brandTitle}
          <span
            aria-hidden="true"
            className="block h-[1px] max-w-0 bg-[var(--accent-primary)] transition-all duration-200 group-hover:max-w-full"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label={t.accessibility.primaryNav}
          className="hidden lg:flex items-center gap-6"
        >
          {ALL_NAV_ROUTES.map((route) => {
            const isActive = currentRoute === route;
            return (
              <a
                key={route}
                href={getHref(route)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(route);
                }}
                className={`group relative py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-[var(--accent-text)]'
                    : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.nav[route]}
                {isActive ? (
                  prefersReducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--accent-primary)]"
                    />
                  ) : (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{type: 'spring', stiffness: 400, damping: 32}}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--accent-primary)]"
                    />
                  )
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-[var(--border-strong)] transition-transform duration-200 group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Compact Controls: Language + Theme + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.accessibility.languageSwitcher}
            className="hidden sm:inline-flex items-center gap-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-0.5 transition-colors duration-200"
          >
            {SUPPORTED_LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLanguage(item.code)}
                  aria-pressed={active}
                  title={item.label}
                  className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? t.accessibility.themeToggleToDark
                : t.accessibility.themeToggleToLight
            }
            title={theme === 'light' ? t.preferences.darkMode : t.preferences.lightMode}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? t.accessibility.mobileNavClose : t.accessibility.mobileNavToggle
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
            animate={prefersReducedMotion ? {opacity: 1} : {opacity: 1, height: 'auto'}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 lg:hidden"
          >
            <nav aria-label={t.accessibility.primaryNav} className="flex flex-col gap-1">
              {ALL_NAV_ROUTES.map((route) => {
                const isActive = currentRoute === route;
                return (
                  <a
                    key={route}
                    href={getHref(route)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(route);
                      setMobileOpen(false);
                    }}
                    className={`flex min-h-[42px] items-center justify-between border-b border-[var(--border-hairline)]/60 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent-text)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{t.nav[route]}</span>
                    {isActive && (
                      <span className="font-mono-code text-xs text-[var(--accent-text)]">·</span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label={t.accessibility.languageSwitcher}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    aria-pressed={language === lang.code}
                    className={`min-h-[38px] rounded-sm px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      language === lang.code
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                        : 'border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang.short}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'light'
                    ? t.accessibility.themeToggleToDark
                    : t.accessibility.themeToggleToLight
                }
                className="inline-flex min-h-[38px] items-center gap-2 rounded-sm border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap transition-colors hover:bg-[var(--bg-surface)]"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>{t.preferences.darkMode}</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>{t.preferences.lightMode}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
