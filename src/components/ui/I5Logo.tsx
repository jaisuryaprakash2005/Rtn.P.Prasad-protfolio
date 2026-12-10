import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './motion';

/**
 * The i5 hand, redrawn from the official logo as a vector: a red dot, four fingers
 * (pink, orange, yellow, blue) and the green palm with its darker thumb.
 * With `animate`, the palm draws itself, the fingers rise one by one and the dot drops in.
 */
const FINGERS = [
  { x: 43, y: 120, h: 140, c: '#f0679a', tip: '#c79bd0' },
  { x: 83, y: 85, h: 175, c: '#f4692f', tip: '#f58c78' },
  { x: 123, y: 120, h: 140, c: '#f9a51b', tip: '#fcd13a' },
  { x: 163, y: 160, h: 100, c: '#2aa9df', tip: '#2aa9df' },
];
const PALM = 'M18 215 V282.5 A80.5 80.5 0 0 0 179 282.5 V250';

export function I5Mark({ className = '', animate = false, delay = 0, title }: { className?: string; animate?: boolean; delay?: number; title?: string }) {
  const reduce = useReducedMotion();
  const play = animate && !reduce;
  const t = (d: number) => ({ duration: 0.9, delay: delay + d, ease: EASE });

  return (
    <svg viewBox="-2 -2 204 388" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        {FINGERS.map((f, i) => (
          <linearGradient key={i} id={`i5f${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={f.tip} />
            <stop offset="0.35" stopColor={f.c} />
          </linearGradient>
        ))}
      </defs>
      {FINGERS.map((f, i) => (
        <motion.rect
          key={i}
          x={f.x}
          y={f.y}
          width="32"
          height={f.h}
          rx="16"
          fill={`url(#i5f${i})`}
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          initial={play ? { scaleY: 0, opacity: 0 } : false}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={t(0.35 + i * 0.09)}
        />
      ))}
      <motion.path
        d={PALM}
        fill="none"
        stroke="#8cc63f"
        strokeWidth="33"
        strokeLinecap="round"
        initial={play ? ({ pathLength: 0 } as never) : false}
        animate={{ pathLength: 1 } as never}
        transition={{ duration: 1.1, delay, ease: EASE }}
      />
      <motion.path
        d="M18 215 V262"
        fill="none"
        stroke="#1ea84c"
        strokeWidth="33"
        strokeLinecap="round"
        initial={play ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={t(0.2)}
      />
      <motion.circle
        cx="100"
        cy="33"
        r="31"
        fill="#ee2b3b"
        initial={play ? { y: -90, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={play ? { type: 'spring', stiffness: 260, damping: 12, delay: delay + 0.85 } : undefined}
      />
    </svg>
  );
}

/** Mark + "i5" wordmark, for places where the brand has to read on its own. */
export function I5Lockup({ className = '', sub, animate = false }: { className?: string; sub?: string; animate?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <I5Mark animate={animate} className="h-[1.9em] w-auto shrink-0" />
      <span className="leading-none">
        <span className="block text-[1.35em] font-semibold tracking-[-0.02em]">i5</span>
        {sub && <span className="mt-0.5 block font-mono text-[0.55em] tracking-[0.2em] text-muted uppercase">{sub}</span>}
      </span>
    </span>
  );
}
