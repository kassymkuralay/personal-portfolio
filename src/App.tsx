/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useEffect} from 'react';
import {AnimatePresence, MotionConfig, motion, useReducedMotion} from 'motion/react';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {RouterProvider, useRouter} from './context/RouterContext';
import {ThemeProvider} from './context/ThemeContext';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {ScrollProgress} from './components/ScrollProgress';
import {AboutPage} from './pages/AboutPage';
import {ActivitiesPage} from './pages/ActivitiesPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {SkillsPage} from './pages/SkillsPage';

function PortfolioShell() {
  const {t} = useLanguage();
  const {currentRoute} = useRouter();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const meta = t.meta[currentRoute];
    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', meta.description);
    }
  }, [currentRoute, t]);

  const renderPage = () => {
    switch (currentRoute) {
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'skills':
        return <SkillsPage />;
      case 'activities':
        return <ActivitiesPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
        <ScrollProgress />

        <a href="#main-content" className="skip-link">
          {t.accessibility.skipToContent}
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {prefersReducedMotion ? (
            renderPage()
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentRoute}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -4}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider>
          <PortfolioShell />
        </RouterProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
