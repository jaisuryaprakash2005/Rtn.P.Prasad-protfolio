import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'dark' | 'light';

const listeners = new Set<() => void>();
const root = () => document.documentElement;

export function getTheme(): Theme {
  return root().dataset.theme === 'dark' ? 'dark' : 'light';
}

function apply(theme: Theme) {
  root().dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1a1411' : '#f7f2ef');
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* storage unavailable: the theme still applies for this visit */
  }
  listeners.forEach((l) => l());
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Switch theme. Where the View Transitions API exists, the new theme is revealed
 * as a circle expanding from (x, y), the pull-cord handle.
 */
export function toggleTheme(origin?: { x: number; y: number }) {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

  if (!doc.startViewTransition || prefersReducedMotion()) {
    root().classList.add('theme-fade');
    apply(next);
    window.setTimeout(() => root().classList.remove('theme-fade'), prefersReducedMotion() ? 0 : 650);
    return;
  }

  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const t = doc.startViewTransition(() => flushSync(() => apply(next)));
  t.ready.then(() => {
    root().animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 1100, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
}

/**
 * The Investor Relations page is always shown in its light, ivory palette for international visitors.
 * Entering it sets the light theme without saving it; leaving it restores the visitor's saved choice.
 */
export function setRouteTheme(investors: boolean) {
  let saved: Theme = 'light';
  try {
    saved = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch {
    /* storage unavailable: fall back to Pearl White */
  }
  const theme: Theme = investors ? 'light' : saved;
  if (root().dataset.theme === theme) return;
  root().dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1a1411' : '#f7f2ef');
  listeners.forEach((l) => l());
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getTheme,
    () => 'light' as Theme,
  );
}
