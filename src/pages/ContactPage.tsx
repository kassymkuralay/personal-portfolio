import React from 'react';
import {ArrowUpRight, ShieldCheck} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {useLanguage} from '../context/LanguageContext';
import {Reveal} from '../components/Reveal';

export function ContactPage() {
  const {t} = useLanguage();
  const hasLinkedin = Boolean(PROFILE_CONFIG.linkedinUrl);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-12">
      <section aria-labelledby="contact-heading" className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[var(--accent-primary)]" aria-hidden="true" />
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
            {t.contact.kicker}
          </p>
        </div>
        <h1
          id="contact-heading"
          className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {t.contact.title}
        </h1>
        <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {t.contact.lead}
        </p>
      </section>

      <Reveal className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Closing LinkedIn Feature */}
        <section
          aria-labelledby="linkedin-heading"
          className="flex flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-7 editorial-surface-texture lg:col-span-7"
        >
          <div>
            <p className="text-xs font-medium text-[var(--accent-text)]">
              {t.contact.kicker}
            </p>
            <h2
              id="linkedin-heading"
              className="mt-2 font-serif-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
            >
              {t.contact.linkedinHeading}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.contact.linkedinDescription}
            </p>
          </div>

          <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
            {hasLinkedin ? (
              <a
                href={PROFILE_CONFIG.linkedinUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-sm bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)]"
              >
                <span>{t.contact.linkedinActionActive}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <div className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <p className="text-xs font-medium text-[var(--accent-text)]">
                  {t.contact.linkedinPendingLabel}
                </p>
                <p className="mt-1 font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                  {t.contact.linkedinPendingTitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {t.contact.linkedinPendingHelp}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Privacy Note */}
        <section
          aria-labelledby="privacy-heading"
          className="flex flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2
                id="privacy-heading"
                className="font-serif-display text-2xl font-semibold text-[var(--text-primary)]"
              >
                {t.contact.privacyHeading}
              </h2>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.contact.privacyStatement}
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-sm text-[var(--text-secondary)]">
            {t.contact.privacyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-code text-xs tabular-nums text-[var(--accent-text)]">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
