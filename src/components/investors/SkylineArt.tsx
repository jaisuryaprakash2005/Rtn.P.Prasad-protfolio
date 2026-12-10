import { memo, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * An architect's elevation of a township, drawn in fine lines: towers (one under a crane, for
 * construction), villas, palms and an entrance arch like i5 Global City's. Each line draws itself
 * once `play` turns true. Purely decorative.
 */
type Tower = { x: number; w: number; h: number; crown?: 'flat' | 'step' | 'spire' };

const GROUND = 520;
const TOWERS: Tower[] = [
  { x: 40, w: 70, h: 210, crown: 'step' },
  { x: 120, w: 90, h: 300 },
  { x: 222, w: 60, h: 170, crown: 'flat' },
  { x: 300, w: 110, h: 360, crown: 'spire' },
  { x: 425, w: 70, h: 240, crown: 'step' },
  { x: 1050, w: 80, h: 260, crown: 'step' },
  { x: 1140, w: 120, h: 380, crown: 'spire' },
  { x: 1275, w: 70, h: 200 },
  { x: 1355, w: 95, h: 320, crown: 'step' },
  { x: 1462, w: 60, h: 180, crown: 'flat' },
  { x: 1530, w: 70, h: 250 },
];
const VILLAS = [520, 600, 680, 860, 940];
const PALMS = [505, 760, 790, 1020, 1040];

function towerPaths(t: Tower) {
  const top = GROUND - t.h;
  const right = t.x + t.w;
  let outline = `M${t.x} ${GROUND} V${top} H${right} V${GROUND}`;
  if (t.crown === 'step') outline += ` M${t.x + t.w * 0.2} ${top} V${top - 18} H${right - t.w * 0.2} V${top}`;
  if (t.crown === 'spire') outline += ` M${t.x + t.w * 0.3} ${top} V${top - 24} H${right - t.w * 0.3} V${top} M${t.x + t.w / 2} ${top - 24} V${top - 70}`;
  let floors = '';
  for (let y = top + 18; y < GROUND - 14; y += 16) floors += `M${t.x + 6} ${y} H${right - 6} `;
  let mullions = '';
  const cols = Math.max(2, Math.round(t.w / 22));
  for (let i = 1; i < cols; i++) mullions += `M${t.x + (t.w * i) / cols} ${top + 12} V${GROUND - 10} `;
  return { outline, floors, mullions };
}

function villaPath(x: number) {
  return `M${x} ${GROUND} V${GROUND - 46} L${x + 34} ${GROUND - 74} L${x + 68} ${GROUND - 46} V${GROUND} M${x + 26} ${GROUND} V${GROUND - 24} H${x + 42} V${GROUND} M${x + 8} ${GROUND - 40} H${x + 20} V${GROUND - 28} H${x + 8} Z M${x + 48} ${GROUND - 40} H${x + 60} V${GROUND - 28} H${x + 48} Z`;
}

function palmPath(x: number) {
  const top = GROUND - 110;
  return `M${x} ${GROUND} C${x + 4} ${GROUND - 40} ${x - 4} ${GROUND - 80} ${x + 6} ${top} M${x + 6} ${top} C${x - 20} ${top - 14} ${x - 40} ${top} ${x - 46} ${top + 18} M${x + 6} ${top} C${x + 30} ${top - 16} ${x + 50} ${top - 2} ${x + 56} ${top + 16} M${x + 6} ${top} C${x - 6} ${top - 28} ${x - 22} ${top - 34} ${x - 34} ${top - 30} M${x + 6} ${top} C${x + 18} ${top - 30} ${x + 34} ${top - 34} ${x + 44} ${top - 28}`;
}

const ARCH = `M760 ${GROUND} V${GROUND - 120} H840 V${GROUND} M720 ${GROUND - 120} H880 V${GROUND - 146} H720 Z M770 ${GROUND - 120} V${GROUND} M830 ${GROUND - 120} V${GROUND}`;
// crane over the tallest left tower
const CRANE = `M360 140 V-40 M300 -24 H560 M360 -40 L300 -24 M360 -40 L560 -24 M520 -24 V40 M512 40 H528 V52 H512 Z M352 140 H368`;

/** Line colours for each backdrop: ivory lines on the dark hero, maroon and gold on the light one. */
const TONES = {
  dark: { ground: 'rgba(247,242,239,0.45)', groundDash: 'rgba(247,242,239,0.12)', tower: 'rgba(247,242,239,0.5)', floors: 'rgba(247,242,239,0.13)', mullions: 'rgba(247,242,239,0.1)', villa: 'rgba(247,242,239,0.42)', crane: 'rgba(201,160,140,0.55)', palm: 'rgba(201,160,140,0.5)', arch: 'rgba(230,201,186,0.75)', lit: '#c9a08c' },
  light: { ground: 'rgba(81,65,59,0.4)', groundDash: 'rgba(81,65,59,0.14)', tower: 'rgba(81,65,59,0.38)', floors: 'rgba(81,65,59,0.1)', mullions: 'rgba(81,65,59,0.08)', villa: 'rgba(81,65,59,0.34)', crane: 'rgba(156,114,96,0.7)', palm: 'rgba(156,114,96,0.6)', arch: 'rgba(140,100,82,0.75)', lit: '#c9a08c' },
} as const;

function SkylineArt({ play = true, className = '', tone = 'dark' }: { play?: boolean; className?: string; tone?: keyof typeof TONES }) {
  const c = TONES[tone];
  const reduce = useReducedMotion();
  const towers = useMemo(() => TOWERS.map(towerPaths), []);
  const draw = (delay: number, duration = 1.6) => ({
    // pathLength is typed loosely in this framer-motion version (same cast as Ventures.tsx)
    initial: (reduce ? false : { pathLength: 0, opacity: 0 }) as never,
    animate: (play ? { pathLength: 1, opacity: 1 } : {}) as never,
    transition: { pathLength: { duration, delay, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.2, delay } },
  });
  // a few lit windows
  const lit = useMemo(() => {
    const out: { x: number; y: number; d: number }[] = [];
    TOWERS.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        const col = (i * 7 + k * 3) % Math.max(2, Math.round(t.w / 22));
        const cols = Math.max(2, Math.round(t.w / 22));
        const row = (i * 5 + k * 4) % Math.floor((t.h - 40) / 16);
        out.push({ x: t.x + (t.w * col) / cols + 4, y: GROUND - t.h + 20 + row * 16, d: (i + k) * 0.37 });
      }
    });
    return out;
  }, []);

  return (
    <svg viewBox="0 -60 1600 600" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true" fill="none">
      <g stroke="rgba(247,242,239,0.26)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        {towers.map((t, i) => (
          <g key={i}>
            <motion.path d={t.outline} {...draw(0.1 + i * 0.07)} stroke={c.tower} />
            <motion.path d={t.floors} {...draw(0.5 + i * 0.07, 1.8)} stroke={c.floors} />
            <motion.path d={t.mullions} {...draw(0.7 + i * 0.07, 1.8)} stroke={c.mullions} />
          </g>
        ))}
        <motion.path d={CRANE} {...draw(1.2, 2)} stroke={c.crane} />
        {VILLAS.map((x, i) => (
          <motion.path key={x} d={villaPath(x)} {...draw(0.9 + i * 0.08)} stroke={c.villa} />
        ))}
        {PALMS.map((x, i) => (
          <motion.path key={x} d={palmPath(x)} {...draw(1.1 + i * 0.08)} stroke={c.palm} />
        ))}
        <motion.path d={ARCH} {...draw(1, 1.8)} stroke={c.arch} strokeWidth="1.4" />
        <motion.path d={`M0 ${GROUND} H1600`} {...draw(0, 1.4)} stroke={c.ground} />
        <motion.path d={`M0 ${GROUND + 22} H1600`} {...draw(0.2, 1.4)} stroke={c.groundDash} strokeDasharray="10 14" />
      </g>
      <g>
        {lit.map((w, i) => (
          <motion.rect
            key={i}
            x={w.x}
            y={w.y}
            width="10"
            height="7"
            fill={c.lit}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: reduce ? 0.5 : [0, 0.7, 0.35, 0.65] } : {}}
            transition={{ duration: 4, delay: 2 + w.d, repeat: reduce ? 0 : Infinity, repeatType: 'mirror' }}
          />
        ))}
      </g>
    </svg>
  );
}

export default memo(SkylineArt);
