import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { site } from '../data/company';
import { useReducedMotionPref } from '../hooks/useMedia';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

/** Short opening card (first visit per session). Enter, Esc or click skips it. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  useScrollLock(true);

  useEffect(() => {
    const t = window.setTimeout(onDone, reduced ? 300 : 2900);
    const onKey = (e: KeyboardEvent) => (e.key === 'Escape' || e.key === 'Enter') && onDone();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDone, reduced]);

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center bg-paper px-6 text-center"
      onClick={onDone}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.9, ease: EASE } }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      role="presentation"
    >
      <motion.div
        aria-hidden
        className="absolute h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(255,140,22,0.16),transparent)] blur-2xl"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: EASE }}
      />
      <motion.img
        src={site.logo}
        alt="i5 Housing & Properties logo"
        referrerPolicy="no-referrer"
        className="relative h-auto w-[min(62vw,300px)]"
        initial={{ opacity: 0, scale: 1.08, filter: 'blur(14px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.span className="hand-stripe relative mt-8 h-[3px] w-44 origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.7, ease: EASE }} />
      <motion.p
        className="relative mt-6 font-display text-3xl font-semibold text-char sm:text-4xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1, ease: EASE }}
      >
        {site.name}
      </motion.p>
      <motion.p
        className="relative mt-2 text-[11px] font-semibold uppercase text-char-3 sm:text-xs"
        initial={{ opacity: 0, letterSpacing: '0.7em' }}
        animate={{ opacity: 1, letterSpacing: '0.3em' }}
        transition={{ duration: 1.2, delay: 1.2, ease: EASE }}
      >
        {site.role}
      </motion.p>
      <span className="absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-char-3">Click or press Enter to skip</span>
    </motion.div>
  );
}
