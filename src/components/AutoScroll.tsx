import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE } from './ui/motion';

/** Pixels per second. Slow enough to read along. */
const SPEED_DESKTOP = 60;
const SPEED_MOBILE = 42;
/** After the visitor scrolls, taps or presses a key, wait this long before gliding on. */
const RESUME_AFTER = 4000;

type State = 'gliding' | 'holding' | 'off' | 'end';

/**
 * Glides the page down slowly once the intro has finished. Any scroll, touch, click or key
 * from the visitor takes over at once; the glide picks up again a few seconds after they stop.
 * A small switch at the bottom left turns it off for good.
 */
export default function AutoScroll({ ready }: { ready: boolean }) {
  const reduced = useReducedMotionPref();
  const { getLenis, isLocked } = useSmoothScroll();
  const [enabled, setEnabled] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 768);
  const [state, setState] = useState<State>('holding');
  const [hover, setHover] = useState(false);
  const [flash, setFlash] = useState(false);
  const holdUntil = useRef(0);
  const pos = useRef(0);

  useEffect(() => {
    if (!ready || reduced || !enabled) {
      setState(enabled ? 'holding' : 'off');
      return;
    }
    // let the hero finish its entrance before moving
    holdUntil.current = performance.now() + 2600;
    pos.current = window.scrollY;

    const hold = () => {
      holdUntil.current = performance.now() + RESUME_AFTER;
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End', 'Tab'].includes(e.key)) hold();
    };
    window.addEventListener('wheel', hold, { passive: true });
    window.addEventListener('touchstart', hold, { passive: true });
    window.addEventListener('pointerdown', hold, { passive: true });
    window.addEventListener('keydown', onKey);

    let raf = 0;
    let last = performance.now();
    let shown: State = 'holding';
    const show = (s: State) => {
      if (s !== shown) {
        shown = s;
        setState(s);
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const lenis = getLenis();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = window.scrollY >= max - 2;
      // the page moved without us (scrollbar drag, a link, find-in-page): treat it as the visitor taking over
      if (Math.abs(window.scrollY - pos.current) > 12) hold();
      // never move the page while the visitor is filling in a form (inputs, the Turnstile frame)
      const active = document.activeElement as HTMLElement | null;
      const typing = !!active && (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(active.tagName) || active.isContentEditable);
      if (typing) hold();
      const blocked = !lenis || isLocked() || document.hidden || typing || now < holdUntil.current;
      if (atEnd) show('end');
      else if (blocked) {
        show('holding');
        pos.current = window.scrollY; // pick up from wherever the visitor left the page
      } else {
        show('gliding');
        pos.current = Math.min(max, pos.current + (window.innerWidth < 768 ? SPEED_MOBILE : SPEED_DESKTOP) * dt);
        lenis.scrollTo(pos.current, { immediate: true, force: true });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', hold);
      window.removeEventListener('touchstart', hold);
      window.removeEventListener('pointerdown', hold);
      window.removeEventListener('keydown', onKey);
    };
  }, [ready, reduced, enabled, getLenis, isLocked]);

  const label = !enabled ? 'Auto-scroll off' : state === 'gliding' ? 'Auto-scrolling' : state === 'end' ? 'You’ve reached the end' : 'Auto-scroll paused';
  useEffect(() => {
    if (!ready) return;
    setFlash(true);
    const t = window.setTimeout(() => setFlash(false), 2200);
    return () => window.clearTimeout(t);
  }, [label, ready]);

  if (reduced) return null;

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        setEnabled((v) => !v);
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn auto-scroll off' : 'Turn auto-scroll on'}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={ready ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: 2.4, ease: EASE }}
      className="group fixed right-[18px] bottom-[74px] z-[70] grid h-10 w-10 place-items-center rounded-full sm:right-[38px] sm:bottom-[104px] sm:h-11 sm:w-11"
    >
      <span className="glass absolute inset-0 rounded-full" />
      {enabled && state === 'gliding' && <span className="absolute inset-1 animate-ping rounded-full bg-accent/30" />}
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent text-on-accent sm:h-8 sm:w-8">
        {enabled ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" className="translate-x-[1px]" />}
      </span>
      {/* the state, shown beside the button on hover and briefly whenever it changes */}
      <span className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {(flash || hover) && (
            <motion.span
              key={label}
              className="glass block rounded-full px-3 py-1.5 text-[12px] font-medium whitespace-nowrap text-fg"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
