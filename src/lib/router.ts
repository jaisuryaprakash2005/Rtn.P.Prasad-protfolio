import { useSyncExternalStore } from 'react';

/**
 * A tiny History-API router. The portfolio stays a single scrolling page at `/`;
 * Investor Relations is its own page at `/investors/` (served as dist/investors/index.html,
 * see scripts/postbuild.mjs, so it has its own title, description and structured data).
 */
export type Route = 'home' | 'investors';

export const ROUTE_PATHS: Record<Route, string> = {
  home: '/',
  investors: '/investors/',
};

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function resolveRoute(pathname: string): Route {
  const p = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (p === '/investors' || p === '/investor-relations') return 'investors';
  return 'home';
}

export const currentRoute = (): Route => resolveRoute(window.location.pathname);

let listening = false;
function subscribe(cb: () => void) {
  if (!listening) {
    window.addEventListener('popstate', notify);
    listening = true;
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useRoute(): Route {
  return useSyncExternalStore(subscribe, currentRoute, () => 'home' as Route);
}

/** Go to a route, optionally to a section on it (`hash` like `#about`). */
export function navigate(route: Route, hash = '') {
  const url = ROUTE_PATHS[route] + hash;
  if (currentRoute() === route) {
    if (hash) window.history.replaceState(window.history.state, '', url);
    window.dispatchEvent(new CustomEvent('i5:navigate', { detail: { route, hash, sameRoute: true } }));
    return;
  }
  window.history.pushState({}, '', url);
  notify();
  window.dispatchEvent(new CustomEvent('i5:navigate', { detail: { route, hash, sameRoute: false } }));
}

/** Calls `cb` with the element once it exists (sections below the fold load lazily). */
export function whenElement(id: string, cb: (el: HTMLElement) => void, timeout = 5000) {
  const start = performance.now();
  let raf = 0;
  const tick = () => {
    const el = document.getElementById(id);
    if (el) return cb(el);
    if (performance.now() - start < timeout) raf = requestAnimationFrame(tick);
  };
  tick();
  return () => cancelAnimationFrame(raf);
}
