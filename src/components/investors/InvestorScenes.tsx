import { motion } from 'framer-motion';

/**
 * Animated scenes for the three "Who We Work With" cards, drawn for ivory cards in the investor
 * palette (maroon ink, signature red, deep gold). Each loops while `play` is true; with `play` false
 * (off screen or reduced motion) it holds a finished still frame.
 */

const GOLD = '#c9a08c';
const CHAMPAGNE = '#ecdcd3';
const RED = '#8c6452';
const GOLD_DEEP = '#b68b78';
const INK = '#51413b';

type SceneProps = { play: boolean };
// framer-motion's types reject pathLength on initial/animate; the values work (as in Ventures.tsx)
const DRAW_FROM = { pathLength: 0, opacity: 0 } as never;
const DRAW_TO = { pathLength: 1, opacity: 1 } as never;

/* ---------------------------------------------------------------- Indian Investors */
/* An isometric plotted layout draws itself, homes rise on the plots and a pin marks the next one. */

const ISO = { cx: 200, cy: 58, w: 35, h: 20, gap: 1.16 };
const iso = (a: number, b: number, lift = 0): [number, number] => [ISO.cx + (a - b) * ISO.w, ISO.cy + (a + b) * ISO.h - lift];
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (p: [number, number][]) => `M${pts(p).replace(/ /g, ' L')} Z`;

const PLOTS = Array.from({ length: 16 }, (_, k) => ({ i: k % 4, j: Math.floor(k / 4) }));
const HOMES = [
  { i: 0, j: 1, h: 20 },
  { i: 1, j: 0, h: 26 },
  { i: 1, j: 2, h: 18 },
  { i: 2, j: 1, h: 30 },
  { i: 3, j: 2, h: 22 },
  { i: 2, j: 3, h: 20 },
].sort((x, y) => x.i + x.j - (y.i + y.j));
const PIN = { i: 3, j: 0 };

function Home({ i, j, h, delay, play }: { i: number; j: number; h: number; delay: number; play: boolean }) {
  const a0 = i * ISO.gap + 0.18;
  const a1 = a0 + 0.64;
  const b0 = j * ISO.gap + 0.18;
  const b1 = b0 + 0.64;
  const left = [iso(a0, b1), iso(a1, b1), iso(a1, b1, h), iso(a0, b1, h)];
  const right = [iso(a1, b0), iso(a1, b1), iso(a1, b1, h), iso(a1, b0, h)];
  const top = [iso(a0, b0, h), iso(a1, b0, h), iso(a1, b1, h), iso(a0, b1, h)];
  const [wx, wy] = iso(a1, (b0 + b1) / 2, h * 0.55);
  const apex = iso((a0 + a1) / 2, (b0 + b1) / 2, h + 13);
  return (
    <motion.g
      style={{ transformBox: 'fill-box', originY: 1 }}
      initial={{ scaleY: 0, opacity: 0 }}
      animate={play ? { scaleY: [0, 1, 1, 1, 0], opacity: [0, 1, 1, 1, 0] } : { scaleY: 1, opacity: 1 }}
      transition={play ? { duration: 9, times: [0, 0.12, 0.5, 0.88, 1], delay, repeat: Infinity, repeatDelay: 0.4, ease: 'easeOut' } : { duration: 0 }}
    >
      <polygon points={pts(left)} fill="#efe4dd" stroke={GOLD_DEEP} strokeOpacity="0.7" strokeWidth="0.6" />
      <polygon points={pts(right)} fill="#fcf8f6" stroke={GOLD_DEEP} strokeOpacity="0.7" strokeWidth="0.6" />
      <polygon points={pts(top)} fill="#e2d0c6" stroke={GOLD_DEEP} strokeOpacity="0.7" strokeWidth="0.6" />
      {/* hipped roof: the two faces that point toward the viewer */}
      <polygon points={pts([apex, iso(a0, b1, h), iso(a1, b1, h)])} fill="url(#ii-roof)" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.6" />
      <polygon points={pts([apex, iso(a1, b0, h), iso(a1, b1, h)])} fill="#6e5248" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.6" />
      <motion.circle cx={wx} cy={wy} r="1.8" fill={GOLD} animate={play ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.8 }} transition={{ duration: 2.4, repeat: play ? Infinity : 0, delay }} />
    </motion.g>
  );
}

export function IndianScene({ play }: SceneProps) {
  const pinBase = iso(PIN.i * ISO.gap + 0.5, PIN.j * ISO.gap + 0.5);
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ii-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b68b78" />
          <stop offset="1" stopColor={RED} />
        </linearGradient>
        <radialGradient id="ii-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={CHAMPAGNE} stopOpacity="0.55" />
          <stop offset="1" stopColor={CHAMPAGNE} stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.circle cx="330" cy="40" r="56" fill="url(#ii-sun)" animate={play ? { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] } : {}} transition={{ duration: 6, repeat: Infinity }} />

      {PLOTS.map(({ i, j }, k) => {
        const a0 = i * ISO.gap;
        const b0 = j * ISO.gap;
        const d = poly([iso(a0, b0), iso(a0 + 1, b0), iso(a0 + 1, b0 + 1), iso(a0, b0 + 1)]);
        const isPin = i === PIN.i && j === PIN.j;
        return (
          <motion.path
            key={k}
            d={d}
            fill={isPin ? 'rgba(140,100,82,0.1)' : 'rgba(182,139,120,0.07)'}
            stroke={isPin ? RED : GOLD_DEEP}
            strokeWidth="0.9"
            strokeOpacity={isPin ? 0.9 : 0.55}
            initial={DRAW_FROM}
            animate={DRAW_TO}
            transition={{ duration: 1.1, delay: 0.1 + (i + j) * 0.09, ease: 'easeOut' }}
          />
        );
      })}

      {HOMES.map((h, k) => (
        <Home key={`${h.i}-${h.j}`} {...h} delay={0.9 + k * 0.35} play={play} />
      ))}

      {/* the pin on the next available plot */}
      <motion.ellipse
        cx={pinBase[0]}
        cy={pinBase[1]}
        rx="16"
        ry="9"
        fill="none"
        stroke={RED}
        strokeWidth="1"
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
        animate={play ? { scale: [0.3, 1.6], opacity: [0.9, 0] } : { opacity: 0 }}
        transition={{ duration: 2, repeat: play ? Infinity : 0, ease: 'easeOut' }}
      />
      <motion.g animate={play ? { y: [-6, 0, -6] } : { y: 0 }} transition={{ duration: 2, repeat: play ? Infinity : 0, ease: 'easeInOut' }}>
        <g transform={`translate(${pinBase[0]} ${pinBase[1]})`}>
          <path d="M0 0 C-3 -8 -11 -14 -11 -23 A11 11 0 1 1 11 -23 C11 -14 3 -8 0 0 Z" fill={RED} stroke="#fff" strokeWidth="1.2" style={{ filter: 'drop-shadow(0 4px 4px rgba(81,65,59,0.3))' }} />
          <circle cx="0" cy="-23" r="4.2" fill="#fff" />
        </g>
      </motion.g>
    </svg>
  );
}

/* ---------------------------------------------------------------- NRI Investors */
/* A turning wireframe globe with routes from world cities arriving at Chennai. */

const G = { cx: 200, cy: 128, r: 84 };
const CHENNAI: [number, number] = [226, 140];
const CITIES = [
  { name: 'London', x: 44, y: 34, c: [96, 20] },
  { name: 'Dubai', x: 356, y: 40, c: [300, 22] },
  { name: 'New York', x: 34, y: 214, c: [100, 250] },
  { name: 'Singapore', x: 360, y: 222, c: [310, 250] },
] as const;
const MERIDIANS = 7;
const SAMPLES = 13;

export function NriScene({ play }: SceneProps) {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="nri-globe" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f7f2ef" />
          <stop offset="1" stopColor="#ead8ce" />
        </radialGradient>
        <radialGradient id="nri-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.6" stopColor={RED} stopOpacity="0.12" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
        <clipPath id="nri-clip">
          <circle cx={G.cx} cy={G.cy} r={G.r} />
        </clipPath>
      </defs>

      <circle cx={G.cx} cy={G.cy} r={G.r * 1.35} fill="url(#nri-halo)" />
      <circle cx={G.cx} cy={G.cy} r={G.r} fill="url(#nri-globe)" stroke={GOLD_DEEP} strokeOpacity="0.8" strokeWidth="1" style={{ filter: 'drop-shadow(0 18px 24px rgba(81,65,59,0.18))' }} />

      <g clipPath="url(#nri-clip)" fill="none" stroke={INK} strokeWidth="0.6">
        {/* parallels */}
        {[-60, -30, 0, 30, 60].map((lat) => {
          const phi = (lat * Math.PI) / 180;
          const rx = G.r * Math.cos(phi);
          return <ellipse key={lat} cx={G.cx} cy={G.cy - G.r * Math.sin(phi)} rx={rx} ry={rx * 0.16} strokeOpacity="0.2" />;
        })}
        {/* meridians: each ellipse's width follows |sin| of its turning longitude, so the globe appears to spin */}
        {Array.from({ length: MERIDIANS }, (_, m) => {
          const start = (m / MERIDIANS) * Math.PI;
          const rx = Array.from({ length: SAMPLES }, (_, s) => G.r * Math.abs(Math.sin(start + (s / (SAMPLES - 1)) * Math.PI)));
          return (
            <motion.ellipse
              key={m}
              cx={G.cx}
              cy={G.cy}
              ry={G.r}
              initial={{ rx: rx[0] }}
              animate={play ? { rx } : { rx: rx[0] }}
              transition={{ duration: 14, ease: 'linear', repeat: play ? Infinity : 0 }}
              strokeOpacity="0.28"
            />
          );
        })}
      </g>

      {/* routes */}
      {CITIES.map((c, k) => {
        const d = `M${c.x} ${c.y} Q${c.c[0]} ${c.c[1]} ${CHENNAI[0]} ${CHENNAI[1]}`;
        const id = `nri-route-${k}`;
        const anchor = c.x < 200 ? 'start' : 'end';
        const lx = c.x < 200 ? c.x - 6 : c.x + 6;
        return (
          <g key={c.name}>
            <path id={id} d={d} fill="none" stroke={GOLD_DEEP} strokeOpacity="0.4" strokeWidth="1" />
            <motion.path
              d={d}
              fill="none"
              stroke={RED}
              strokeWidth="1.2"
              strokeDasharray="3 6"
              animate={play ? { strokeDashoffset: [0, -36] } : {}}
              transition={{ duration: 1.6, ease: 'linear', repeat: play ? Infinity : 0 }}
              strokeOpacity="0.8"
            />
            {play && (
              <circle r="3" fill={RED} style={{ filter: 'drop-shadow(0 0 4px rgba(140,100,82,0.55))' }}>
                <animateMotion dur="3.2s" begin={`${k * 0.8}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                  <mpath href={`#${id}`} />
                </animateMotion>
              </circle>
            )}
            <circle cx={c.x} cy={c.y} r="3.4" fill={RED} stroke="#fff" strokeWidth="1.2" />
            <text x={lx} y={c.y + (c.y < 130 ? -9 : 16)} textAnchor={anchor} fill={INK} fillOpacity="0.9" fontSize="9.5" letterSpacing="1.6" style={{ textTransform: 'uppercase', fontWeight: 600 }}>
              {c.name}
            </text>
          </g>
        );
      })}

      {/* Chennai */}
      {[0, 1].map((k) => (
        <motion.circle
          key={k}
          cx={CHENNAI[0]}
          cy={CHENNAI[1]}
          r="6"
          fill="none"
          stroke={RED}
          strokeWidth="1.2"
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
          animate={play ? { scale: [0.6, 3], opacity: [0.9, 0] } : { opacity: 0 }}
          transition={{ duration: 2.4, delay: k * 1.2, repeat: play ? Infinity : 0, ease: 'easeOut' }}
        />
      ))}
      <circle cx={CHENNAI[0]} cy={CHENNAI[1]} r="4.5" fill={RED} stroke="#fff" strokeWidth="1.4" />
      <text x={CHENNAI[0] + 9} y={CHENNAI[1] + 4} fill="#51413b" fontSize="10" letterSpacing="1.4" style={{ textTransform: 'uppercase', fontWeight: 700 }}>
        Chennai
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- Strategic Partners */
/* Two circles, i5 Groups and a partner, move together until they overlap in a shared space. */

const P = { cy: 120, r: 66, apart: 92, together: 40 };

export function PartnerScene({ play }: SceneProps) {
  const loop = { duration: 7, times: [0, 0.35, 0.7, 1], repeat: Infinity, ease: 'easeInOut' } as const;
  const leftX = play ? { cx: [200 - P.apart, 200 - P.together, 200 - P.together, 200 - P.apart] } : { cx: 200 - P.together };
  const rightX = play ? { cx: [200 + P.apart, 200 + P.together, 200 + P.together, 200 + P.apart] } : { cx: 200 + P.together };
  const t = play ? loop : { duration: 0 };
  const nodes = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (k / 6) * Math.PI * 2 + 0.3;
    return [200 + Math.cos(a) * 170, P.cy + Math.sin(a) * 92] as const;
  });

  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="sp-left" cx="0.4" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#b68b78" stopOpacity="0.28" />
          <stop offset="1" stopColor={RED} stopOpacity="0.05" />
        </radialGradient>
        <radialGradient id="sp-right" cx="0.6" cy="0.4" r="0.7">
          <stop offset="0" stopColor={GOLD} stopOpacity="0.38" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0.06" />
        </radialGradient>
        <clipPath id="sp-clip">
          <motion.circle cy={P.cy} r={P.r} initial={false} animate={leftX} transition={t} />
        </clipPath>
      </defs>

      {/* the wider network: an orbit of partners slowly turning */}
      <motion.g style={{ transformBox: 'view-box', originX: '200px', originY: `${P.cy}px` }} animate={play ? { rotate: 360 } : {}} transition={{ duration: 60, ease: 'linear', repeat: play ? Infinity : 0 }}>
        <ellipse cx="200" cy={P.cy} rx="170" ry="92" fill="none" stroke={GOLD_DEEP} strokeOpacity="0.4" strokeDasharray="2 5" />
        {nodes.map(([x, y], k) => (
          <g key={k}>
            <line x1="200" y1={P.cy} x2={x} y2={y} stroke={GOLD_DEEP} strokeOpacity="0.2" />
            <motion.circle cx={x} cy={y} r="3.2" fill={k % 2 ? GOLD : '#b68b78'} animate={play ? { opacity: [0.35, 1, 0.35] } : { opacity: 0.7 }} transition={{ duration: 3, delay: k * 0.5, repeat: play ? Infinity : 0 }} />
          </g>
        ))}
      </motion.g>

      <motion.circle cy={P.cy} r={P.r} fill="url(#sp-left)" stroke={RED} strokeOpacity="0.75" strokeWidth="1.2" initial={false} animate={leftX} transition={t} />
      <motion.circle cy={P.cy} r={P.r} fill="url(#sp-right)" stroke={GOLD_DEEP} strokeOpacity="0.85" strokeWidth="1.2" initial={false} animate={rightX} transition={t} />

      {/* the shared space glows where the two overlap */}
      <g clipPath="url(#sp-clip)">
        <motion.circle cy={P.cy} r={P.r} fill={GOLD} initial={false} animate={{ ...rightX, opacity: play ? [0.05, 0.5, 0.5, 0.05] : 0.5 }} transition={t} />
      </g>

      <motion.text
        y={P.cy + 4}
        textAnchor="middle"
        fill={INK}
        fontSize="11"
        letterSpacing="1.8"
        style={{ textTransform: 'uppercase', fontWeight: 700 }}
        initial={false}
        animate={play ? { x: [200 - P.apart - 22, 200 - P.together - 30, 200 - P.together - 30, 200 - P.apart - 22] } : { x: 200 - P.together - 30 }}
        transition={t}
      >
        i5 Groups
      </motion.text>
      <motion.text
        y={P.cy + 4}
        textAnchor="middle"
        fill={INK}
        fontSize="11"
        letterSpacing="1.8"
        style={{ textTransform: 'uppercase', fontWeight: 700 }}
        initial={false}
        animate={play ? { x: [200 + P.apart + 22, 200 + P.together + 30, 200 + P.together + 30, 200 + P.apart + 22] } : { x: 200 + P.together + 30 }}
        transition={t}
      >
        Partner
      </motion.text>

      {/* the spark where they meet */}
      <motion.g
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
        initial={false}
        animate={play ? { scale: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0], rotate: [0, 0, 45, 90, 90] } : { scale: 1, opacity: 1 }}
        transition={play ? { duration: 7, times: [0, 0.3, 0.4, 0.65, 0.75], repeat: Infinity } : { duration: 0 }}
      >
        <path d={`M200 ${P.cy - 14} L203 ${P.cy - 3} L214 ${P.cy} L203 ${P.cy + 3} L200 ${P.cy + 14} L197 ${P.cy + 3} L186 ${P.cy} L197 ${P.cy - 3} Z`} fill={RED} style={{ filter: 'drop-shadow(0 0 6px rgba(201,160,140,0.9))' }} />
      </motion.g>
    </svg>
  );
}

export const SCENES = { indian: IndianScene, nri: NriScene, strategic: PartnerScene } as const;
