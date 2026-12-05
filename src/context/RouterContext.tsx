import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {RouteId} from '../i18n';

interface RouterContextValue {
  currentRoute: RouteId;
  navigate: (route: RouteId, sectionId?: string) => void;
  getHref: (route: RouteId) => string;
}

const ROUTE_HASH_MAP: Record<RouteId, string> = {
  home: '#/',
  about: '#/about',
  projects: '#/projects',
  skills: '#/skills',
  activities: '#/activities',
  contact: '#/contact',
};

function parseHashToRoute(hash: string): RouteId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].split('/')[0].toLowerCase();
  if (
    cleaned === 'about' ||
    cleaned === 'projects' ||
    cleaned === 'skills' ||
    cleaned === 'activities' ||
    cleaned === 'contact'
  ) {
    return cleaned;
  }
  return 'home';
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(() =>
    parseHashToRoute(window.location.hash),
  );
  const scrollTimerRef = React.useRef<number | null>(null);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }

    const onHashChange = () => {
      setCurrentRoute(parseHashToRoute(window.location.hash));
    };

    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback((route: RouteId, sectionId?: string) => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    const targetHash = ROUTE_HASH_MAP[route];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (sectionId) {
      let attempts = 0;
      const scrollToTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior, block: 'start'});
          scrollTimerRef.current = null;
          return;
        }
        attempts += 1;
        if (attempts < 16) {
          scrollTimerRef.current = window.setTimeout(scrollToTarget, 40);
        }
      };
      scrollTimerRef.current = window.setTimeout(scrollToTarget, 20);
    } else {
      window.scrollTo({top: 0, behavior});
    }
  }, []);

  const getHref = useCallback((route: RouteId) => ROUTE_HASH_MAP[route], []);

  return (
    <RouterContext.Provider value={{currentRoute, navigate, getHref}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}
