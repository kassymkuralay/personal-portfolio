import React, {useEffect, useRef, useState} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {PROFILE_CONFIG} from '../data/profile.config';
import {useLanguage} from '../context/LanguageContext';

export function PortraitFrame() {
  const {t, language} = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [10, -14]);

  const showImage = Boolean(PROFILE_CONFIG.photoUrl) && !imageError;
  const useParallax = isDesktop && !prefersReducedMotion;

  return (
    <div ref={containerRef} className="relative">
      {/* Subtle architectural offset backing frame on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 hidden h-full w-full rounded-sm border border-[var(--border-hairline)] editorial-surface-texture lg:block"
      />

      <motion.figure
        style={useParallax ? {y: parallaxY} : undefined}
        aria-label={t.accessibility.portraitCaption}
        className="relative flex flex-col justify-between rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 transition-colors duration-300"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          {showImage ? (
            <img
              src={PROFILE_CONFIG.photoUrl!}
              alt={t.home.portraitConfiguredAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-full w-full object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-5">
              <div className="relative z-10 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="font-mono-code">{PROFILE_CONFIG.universityShort}</span>
                <span>{PROFILE_CONFIG.cityLabel[language]}</span>
              </div>

              <div className="relative z-10 my-auto text-center">
                <p className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {PROFILE_CONFIG.monogram}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[var(--accent-text)]">
                  {t.home.portraitPlaceholderTitle}
                </p>
              </div>

              <p className="relative z-10 mx-auto max-w-[24ch] text-center text-xs leading-relaxed text-[var(--text-muted)]">
                {t.home.portraitPlaceholderNote}
              </p>
            </div>
          )}
        </div>

        <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-2.5 text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            {t.brand.defaultOwnerLabel}
          </span>
          <span className="font-mono-code text-[var(--text-muted)]">
            {PROFILE_CONFIG.universityShort} · {PROFILE_CONFIG.cityLabel[language]}
          </span>
        </figcaption>
      </motion.figure>
    </div>
  );
}
