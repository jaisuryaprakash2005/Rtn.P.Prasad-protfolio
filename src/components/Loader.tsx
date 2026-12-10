import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion';
import { prefersReducedMotion } from '../lib/theme';
import { EASE } from './ui/motion';
import { I5Mark } from './ui/I5Logo';

/** Thirukkural 596, first half: "Let all your thoughts be of rising high." */
const KURAL = 'உள்ளுவதெல்லாம் உயர்வுள்ளல்';

/** Split into what a reader sees as letters, so vowel signs never appear on their own while typing. */
function graphemes(text: string) {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: 'grapheme' }) => { segment: (t: string) => Iterable<{ segment: string }> } }).Segmenter;
  return Seg ? Array.from(new Seg('ta', { granularity: 'grapheme' }).segment(text), (s) => s.segment) : Array.from(text);
}

/**
 * Opening page (about two seconds): the i5 hand draws itself while the Kural is typed out,
 * "Think High. Achieve High." settles beneath, then the page opens like a portal from the centre.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  // letters, grouped by word so a line never breaks inside a word; `i` is the typing order
  const words = useMemo(() => {
    let i = 0;
    return KURAL.split(' ').map((w) => graphemes(w).map((g) => ({ g, i: i++ })));
  }, []);
  const letters = useMemo(() => words.flat(), [words]);
  const [visible, setVisible] = useState(true);
  const [typed, setTyped] = useState(0);
  const [out, setOut] = useState(false);
  const [fast] = useState(() => {
    try {
      return sessionStorage.getItem('i5-loader') === 'seen';
    } catch {
      return false;
    }
  });

  // the portal: a hole in the intro screen that grows from the centre
  const hole = useMotionValue(0);
  const mask = useMotionTemplate`radial-gradient(circle at 50% 50%, transparent ${hole}vmax, #000 calc(${hole}vmax + 0.5px))`;
  const ring = useTransform(hole, (r) => `${r * 2}vmax`);
  const ringOpacity = useTransform(hole, [0, 8, 90], [0, 1, 0]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisible(false);
      onDone();
      return;
    }
    try {
      sessionStorage.setItem('i5-loader', 'seen');
    } catch {
      /* private mode */
    }
    document.documentElement.style.overflow = 'hidden';
    const step = fast ? 35 : 55;
    const start = fast ? 100 : 250;
    const hold = fast ? 1300 : 2000;
    const timers: number[] = letters.map((_, i) => window.setTimeout(() => setTyped(i + 1), start + i * step));
    timers.push(
      window.setTimeout(() => {
        setOut(true);
        document.documentElement.style.overflow = '';
        onDone();
        void animate(hole, 110, { duration: 1.15, ease: [0.7, 0, 0.2, 1] }).then(() => setVisible(false));
      }, hold),
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      document.documentElement.style.overflow = '';
    };
  }, [onDone, fast, letters, hole]);

  const done = typed >= letters.length;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[250] flex flex-col items-center justify-center overflow-hidden bg-bg px-6 text-fg"
          style={{ WebkitMaskImage: mask, maskImage: mask }}
          role="status"
          aria-label={`${KURAL}. Think High. Achieve High.`}
        >
          <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />

          <motion.div
            aria-hidden="true"
            className="relative flex flex-col items-center text-center"
            animate={out ? { scale: 1.25, opacity: 0, filter: 'blur(14px)' } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
          >
            <I5Mark animate className="h-16 w-auto md:h-20" />

            {/* the Kural, typed */}
            <p className="mt-8 min-h-[1.6em] text-[clamp(1.9rem,5.2vw,4.4rem)] leading-[1.45] md:mt-10" style={{ fontFamily: 'var(--font-tamil)', fontWeight: 600 }}>
              {words.map((w, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {w.map(({ g, i }) => (
                    <motion.span
                      key={i}
                      className={`inline-block transition-colors duration-700 ${done ? 'text-fg' : 'text-accent'}`}
                      initial={false}
                      animate={i < typed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 6, filter: 'blur(4px)' }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      {g}
                    </motion.span>
                  ))}
                  {wi < words.length - 1 && <span className="inline-block w-[0.35em]" />}
                </span>
              ))}
              <motion.span
                className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] rounded-full bg-accent align-baseline"
                animate={{ opacity: done ? [1, 0, 1] : 1 }}
                transition={done ? { duration: 0.8, repeat: Infinity } : { duration: 0 }}
              />
            </p>

            {/* the motto settles in once the line is typed */}
            <motion.p
              className="mt-4 flex items-center gap-3 font-mono text-[10px] whitespace-nowrap text-muted uppercase sm:gap-4 md:text-xs"
              initial={{ opacity: 0, y: 10, letterSpacing: '0.5em' }}
              animate={done ? { opacity: 1, y: 0, letterSpacing: '0.24em' } : {}}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <span className="h-px w-6 bg-accent/70 sm:w-8" />
              Think High · Achieve High
              <span className="h-px w-6 bg-accent/70 sm:w-8" />
            </motion.p>
          </motion.div>

          <motion.div aria-hidden="true" className="hand-stripe absolute bottom-0 left-0 h-[3px] w-full origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: fast ? 1.3 : 2, ease: 'linear' }} />
        </motion.div>
      )}
      {/* a fine orange rim travelling with the edge of the portal */}
      {visible && out && (
        <motion.span
          key="rim"
          aria-hidden="true"
          className="pointer-events-none fixed top-1/2 left-1/2 z-[251] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#b68b78] shadow-[0_0_40px_rgba(182,139,120,0.6)]"
          style={{ width: ring, height: ring, opacity: ringOpacity }}
        />
      )}
    </AnimatePresence>
  );
}
