import { useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';

/**
 * HandshakeEmblem: an executive handshake for the Investor Relations modal.
 *
 * Two tailored sleeves (maroon for the investor, charcoal for i5 Groups) with French shirt cuffs
 * and gold cufflinks, and two hands drawn with real anatomy: warm skin shaded from above,
 * jointed fingers that bend at the knuckle and the middle joint, nails, joint creases and palm lines.
 *
 *   idle        arms rest off-stage, invisible, hands relaxed
 *   connecting  the hands rise in from the lower corners on a damped spring, open with
 *               thumbs up and palms aligned, and hover a fingertip apart, breathing gently
 *               with a warm pulse at the meeting point
 *   success     a normal handshake: the forearms dip into the grip as the fingers wrap,
 *               a firm squeeze and golden flash, the clasp pumps up and down from the
 *               elbows, then the hands let go and part to open palms inside a seal ring
 *               (with reduced motion, a still clasp)
 *   error       the hands reach, falter just short of each other under a muted crimson and
 *               amber pulse, then draw back to rest with fingers loosely curled, never a fist
 *
 * `onSettled(status)` fires when a success or error sequence reaches the point where the modal
 * should show its message. The hands clasp only on `success`, so the animation never implies
 * an enquiry arrived before the server has confirmed it.
 *
 * Performance: arms, light and the shake are HTML layers moved with transform and opacity only,
 * so they composite on the GPU; drop shadows are static CSS filters on those layers. Inside each
 * layer the artwork is static SVG except the finger joints, which change pose with short CSS
 * transform transitions at the moment the hands open, close or relax.
 */
export type HandshakeStatus = 'idle' | 'connecting' | 'success' | 'error';

type Props = {
  status: HandshakeStatus;
  onSettled?: (status: 'success' | 'error') => void;
  className?: string;
};

type Pose = 'reach' | 'clasp' | 'relaxed';

const VB = '0 0 600 340';
const EXEC = [0.22, 1, 0.36, 1] as const;

/* Gap between the arms in % of stage width, per arm. Tilt in degrees around each elbow. */
const OFFSTAGE = 64;
const HOVER = 11;
/** Hands start low in the corners and rise as they come in. */
const LOW = 12;
/** In the grip the forearms slope down into the clasp, as in a natural handshake. */
const GRIP = 3;
/** After the shake the hands let go and part to open palms, facing each other. */
const PARTED = 12;
const NEAR = 9.4;
const REST = 19;

/* ---------- anatomy ---------- */

type FingerSpec = { y: number; len: number; hk: number; ht: number };
/** Knuckle (k) and middle-joint (m) bend in degrees, positive curls the tip down; s foreshortens the end of the finger as it wraps away. */
type Bend = { k: number; m: number; s?: number };

/* i5 Groups' hand: back of the hand towards us, fingers pointing left. Index first. */
const R_KNUCKLE_X = 352;
const R_FINGERS: FingerSpec[] = [
  { y: 157, len: 73, hk: 7, ht: 5.4 },
  { y: 170, len: 80, hk: 7.3, ht: 5.7 },
  { y: 183, len: 73, hk: 7, ht: 5.4 },
  { y: 196, len: 60, hk: 6.2, ht: 4.8 },
];
/* The investor's hand: palm side towards us when open, fingers pointing right. Index first. */
const L_KNUCKLE_X = 312;
const L_FINGERS: FingerSpec[] = [
  { y: 159, len: 60, hk: 7, ht: 5.3 },
  { y: 171, len: 68, hk: 7.2, ht: 5.5 },
  { y: 183, len: 64, hk: 7, ht: 5.3 },
  { y: 195, len: 54, hk: 6.2, ht: 4.7 },
];

const R_POSE: Record<Pose, Bend[]> = {
  reach: [{ k: -7, m: 2 }, { k: -5, m: 2 }, { k: -3, m: 3 }, { k: -1, m: 4 }],
  clasp: [{ k: 3, m: 16, s: 0.9 }, { k: 4, m: 18, s: 0.88 }, { k: 5, m: 20, s: 0.88 }, { k: 6, m: 20, s: 0.9 }],
  relaxed: [{ k: 1, m: 10 }, { k: 2, m: 12 }, { k: 3, m: 14 }, { k: 4, m: 16 }],
};
const L_POSE: Record<Pose, Bend[]> = {
  reach: [{ k: -4, m: 2 }, { k: -2, m: 2 }, { k: 0, m: 3 }, { k: 2, m: 4 }],
  clasp: [{ k: 9, m: 18, s: 0.9 }, { k: 11, m: 21, s: 0.9 }, { k: 13, m: 23, s: 0.9 }, { k: 14, m: 24, s: 0.92 }],
  relaxed: [{ k: 2, m: 10 }, { k: 3, m: 12 }, { k: 4, m: 14 }, { k: 5, m: 16 }],
};
const THUMB: Record<Pose, number> = { reach: -16, clasp: 0, relaxed: -7 };

const OUTLINE = '#4a2418';
const CREASE = '#7a4430';
const LIGHT = '#ffe3cc';

const pct = (sign: 1 | -1) => (v: number) => `${sign * v}%`;

/**
 * One finger in its own frame: knuckle at the origin, pointing along +x (mirrored for the right hand).
 * Two segments, so it bends at the knuckle and again at the middle joint. Every outline is drawn
 * before any fill, so the finger reads as one smooth form with no seam at the joint.
 */
function Finger({ x, dir, f, bend, skin, nail, delay, still }: { x: number; dir: 1 | -1; f: FingerSpec; bend: Bend; skin: string; nail: boolean; delay: number; still: boolean }) {
  const lp = f.len * 0.5;
  const ld = f.len - lp;
  const hj = (f.hk + f.ht) / 2 + 0.4;
  const prox = `M0 ${-f.hk} L${lp} ${-hj} A${hj} ${hj} 0 0 1 ${lp} ${hj} L0 ${f.hk} Z`;
  const dist = `M0 ${-hj} L${ld} ${-f.ht} A${f.ht} ${f.ht} 0 0 1 ${ld} ${f.ht} L0 ${hj} A${hj} ${hj} 0 0 1 0 ${-hj} Z`;
  const transition = still ? 'none' : `transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
  const knuckle = { transform: `rotate(${bend.k}deg)`, transition };
  const middle = { transform: `rotate(${bend.m}deg) scaleX(${bend.s ?? 1})`, transition };
  const crease = (cx: number, h: number) => `M${cx + 1.3} ${-h * 0.56} Q${cx - 0.7} 0 ${cx + 1.3} ${h * 0.56}`;

  return (
    <g transform={`translate(${x} ${f.y}) scale(${dir} 1)`}>
      <g style={knuckle}>
        <path d={prox} fill="none" stroke={OUTLINE} strokeOpacity="0.75" strokeWidth="1.8" strokeLinejoin="round" />
        <g transform={`translate(${lp} 0)`}>
          <g style={middle}>
            <path d={dist} fill="none" stroke={OUTLINE} strokeOpacity="0.75" strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        </g>
        <path d={prox} fill={skin} />
        <path d={`M3 ${-f.hk + 1.6} L${lp} ${-hj + 1.6}`} stroke={LIGHT} strokeOpacity="0.4" strokeWidth="1.3" strokeLinecap="round" />
        <g transform={`translate(${lp} 0)`}>
          <g style={middle}>
            <path d={dist} fill={skin} />
            <path d={`M1 ${-hj + 1.5} L${ld - 1} ${-f.ht + 1.4}`} stroke={LIGHT} strokeOpacity="0.38" strokeWidth="1.2" strokeLinecap="round" />
            <path d={crease(0, hj)} fill="none" stroke={CREASE} strokeOpacity="0.5" strokeWidth="0.8" strokeLinecap="round" />
            <path d={crease(ld * 0.48, (hj + f.ht) / 2)} fill="none" stroke={CREASE} strokeOpacity="0.4" strokeWidth="0.7" strokeLinecap="round" />
            {nail && (
              <rect x={ld - f.ht * 2.35} y={-f.ht * 0.6} width={f.ht * 2.15} height={f.ht * 1.2} rx={f.ht * 0.6} fill="#f2c9b2" fillOpacity="0.6" stroke="#8c5a45" strokeOpacity="0.4" strokeWidth="0.5" />
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

/* The thumb as seen from the side, resting along the top of the clasp; pivots at its base (246, 157). */
const THUMB_PATH = 'M236 159 C246 142 270 133 298 132 C318 131 334 134 340 141 C344 147 338 152 328 152 C306 151 282 154 262 163 Z';

function Thumb({ skin, angle, still, place }: { skin: string; angle: number; still: boolean; place: string }) {
  return (
    <g transform={place}>
      <g style={{ transform: `rotate(${angle}deg)`, transition: still ? 'none' : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}>
        <g transform="translate(-246 -157)">
          <path d={THUMB_PATH} fill={skin} />
          {/* outline everything but the base, so the thumb grows out of the palm without a seam */}
          <path d="M240 152 C250 140 272 133 298 132 C318 131 334 134 340 141 C344 147 338 152 328 152 C306 151 284 154 270 158" fill="none" stroke={OUTLINE} strokeOpacity="0.75" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M244 150 C256 139 276 134 298 133.5 C316 133 330 135 337 139.5" fill="none" stroke={LIGHT} strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M321 134.8 C328 134.6 334 136.6 337 140.2 C333 141.4 326.5 140.4 321.5 138.6 Z" fill="#f2c9b2" fillOpacity="0.65" stroke="#8c5a45" strokeOpacity="0.4" strokeWidth="0.5" />
          <path d="M301 134 C303.5 139 303.5 145 301.5 150" fill="none" stroke={CREASE} strokeOpacity="0.45" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M297.5 136 C299.5 140 299.5 144 298 148" fill="none" stroke={CREASE} strokeOpacity="0.3" strokeWidth="0.7" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

export default function HandshakeEmblem({ status, onSettled, className = '' }: Props) {
  const reduce = useReducedMotion() ?? false;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (name: string) => `hs${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  const [pose, setPose] = useState<Pose>('relaxed');
  const [ripples, setRipples] = useState(false);
  const settled = useRef(onSettled);
  settled.current = onSettled;

  // gap and tilt drive both arms symmetrically; tilt pivots each arm at its elbow
  const gap = useMotionValue(OFFSTAGE);
  const tilt = useMotionValue(LOW);
  const armOpacity = useMotionValue(0);
  // the clasped pair: wrist give and grip squeeze
  const wrist = useMotionValue(0);
  const squeeze = useMotionValue(1);
  // light
  const glow = useMotionValue(0);
  const glowScale = useMotionValue(0.9);
  const warn = useMotionValue(0);
  const flash = useMotionValue(0);
  const flashScale = useMotionValue(0.6);
  const glint = useMotionValue(0);
  const seal = useMotionValue(0);
  const sealScale = useMotionValue(0.94);

  const leftX = useTransform(gap, pct(-1));
  const rightX = useTransform(gap, pct(1));
  const rightTilt = useTransform(tilt, (v) => -v);
  const glintRotate = useTransform(glint, [0, 1], [-30, 15]);

  useEffect(() => {
    let alive = true;
    const running: AnimationPlaybackControls[] = [];
    const go = (mv: MotionValue<number>, to: number | number[], opts: Parameters<typeof animate>[2] = {}) => {
      const c = animate(mv, to as never, opts as never) as AnimationPlaybackControls;
      running.push(c);
      return c;
    };
    const later = (ms: number, fn: () => void) => {
      const t = window.setTimeout(() => alive && fn(), ms);
      running.push({ stop: () => window.clearTimeout(t) } as AnimationPlaybackControls);
    };
    const breathe = (mv: MotionValue<number>, frames: number[], duration: number) =>
      go(mv, frames, { duration, ease: 'easeInOut', repeat: Infinity });
    let reported = false;
    const done = (s: 'success' | 'error') => {
      if (!alive || reported) return;
      reported = true;
      settled.current?.(s);
    };

    if (reduce) {
      setRipples(false);
      const still = {
        idle: { g: OFFSTAGE, t: LOW, o: 0, gl: 0, se: 0, w: 0, p: 'relaxed' as const },
        connecting: { g: HOVER, t: 0, o: 1, gl: 0.5, se: 0, w: 0, p: 'reach' as const },
        success: { g: 0, t: GRIP, o: 1, gl: 0.6, se: 0.85, w: 0, p: 'clasp' as const },
        error: { g: REST, t: 2.5, o: 0.92, gl: 0, se: 0, w: 0.3, p: 'relaxed' as const },
      }[status];
      gap.set(still.g);
      tilt.set(still.t);
      armOpacity.set(still.o);
      glow.set(still.gl);
      glowScale.set(1);
      seal.set(still.se);
      sealScale.set(1);
      warn.set(still.w);
      flash.set(0);
      glint.set(0);
      wrist.set(0);
      squeeze.set(1);
      setPose(still.p);
      if (status === 'success' || status === 'error') done(status);
      return () => {
        alive = false;
      };
    }

    // Browsers pause animation frames in background tabs; timers still run, so the message
    // shows even if the visitor switched away while the enquiry was sending.
    if (status === 'success' || status === 'error') later(4200, () => done(status));

    const run = async () => {
      if (status === 'idle') {
        setRipples(false);
        setPose('relaxed');
        go(armOpacity, 0, { duration: 0.4 });
        go(glow, 0, { duration: 0.4 });
        go(seal, 0, { duration: 0.4 });
        go(warn, 0, { duration: 0.4 });
        await go(gap, OFFSTAGE, { duration: 0.6, ease: EXEC });
        if (alive) tilt.set(LOW);
        return;
      }

      if (status === 'connecting') {
        setRipples(true);
        setPose('relaxed');
        // the hands open and turn thumb-up as they travel, not before
        later(380, () => setPose('reach'));
        go(armOpacity, 1, { duration: 0.6, ease: 'easeOut' });
        go(warn, 0, { duration: 0.4 });
        go(seal, 0, { duration: 0.3 });
        // the hands rise from the lower corners as they come in: tilt settles a little behind the glide,
        // so the path arcs upward, with a slightly underdamped spring for a soft landing
        go(tilt, 0.6, { type: 'spring', stiffness: 38, damping: 11, mass: 1.1 });
        go(glow, 0.55, { duration: 1.4, ease: EXEC });
        go(glowScale, 1, { duration: 1.4, ease: EXEC });
        await go(gap, HOVER, { type: 'spring', stiffness: 52, damping: 13, mass: 1.1, restDelta: 0.01 });
        if (!alive) return;
        // waiting: a slow breath, drawing a touch closer with each inhale
        breathe(gap, [HOVER, HOVER - 0.8, HOVER], 2.6);
        breathe(tilt, [0.6, 0.2, 0.6], 2.6);
        breathe(glow, [0.5, 0.85, 0.5], 2.6);
        breathe(glowScale, [0.94, 1.06, 0.94], 2.6);
        return;
      }

      if (status === 'success') {
        setRipples(false);
        go(armOpacity, 1, { duration: 0.3 });
        go(warn, 0, { duration: 0.3 });
        // the forearms dip into the grip as the palms meet; the fingers wrap, index first
        go(tilt, GRIP, { type: 'spring', stiffness: 180, damping: 22 });
        later(90, () => setPose('clasp'));
        await go(gap, 0, { type: 'spring', stiffness: 210, damping: 24, restDelta: 0.01 });
        if (!alive) return;
        // contact: a firm squeeze, a golden flash and glint, the seal ring
        go(flash, [0, 1, 0], { duration: 1.1, times: [0, 0.16, 1], ease: 'easeOut' });
        go(flashScale, [0.55, 1.3], { duration: 1.1, ease: EXEC });
        go(glint, [0, 1, 0], { duration: 0.9, times: [0, 0.3, 1], ease: 'easeOut' });
        go(glow, [glow.get(), 1, 0.62], { duration: 1.3, times: [0, 0.2, 1] });
        go(glowScale, [glowScale.get(), 1.18, 1], { duration: 1.3, times: [0, 0.2, 1] });
        go(seal, 0.85, { duration: 1.2, delay: 0.3, ease: EXEC });
        go(sealScale, 1, { duration: 1.4, delay: 0.3, ease: EXEC });
        await go(squeeze, [1, 0.976, 1], { duration: 0.35, ease: 'easeInOut' });
        if (!alive) return;
        // the shake: the clasp pumps up and down from the elbows, the wrists giving a little behind
        go(wrist, [0, 0.8, -0.7, 0.6, -0.4, 0], { duration: 1.15, delay: 0.06, ease: 'easeInOut' });
        await go(tilt, [GRIP, GRIP - 2.4, GRIP + 1.9, GRIP - 1.7, GRIP + 1.1, GRIP], { duration: 1.15, times: [0, 0.2, 0.42, 0.62, 0.82, 1], ease: 'easeInOut' });
        if (!alive) return;
        await go(squeeze, [1, 0.984, 1], { duration: 0.35, ease: 'easeInOut' });
        if (!alive) return;
        // let go: the fingers slip out and the hands part to open palms, thumbs up
        setPose('reach');
        done('success');
        go(tilt, 0.6, { duration: 0.8, ease: EXEC });
        await go(gap, PARTED, { duration: 0.8, ease: EXEC });
        if (!alive) return;
        breathe(gap, [PARTED, PARTED - 0.5, PARTED], 3.4);
        breathe(glow, [0.62, 0.78, 0.62], 3.4);
        return;
      }

      // error: reach, falter just short of each other, then draw back with grace
      setRipples(false);
      setPose('reach');
      go(armOpacity, 1, { duration: 0.3 });
      go(tilt, 0, { duration: 0.5, ease: EXEC });
      await go(gap, NEAR, { duration: 0.65, ease: EXEC });
      if (!alive) return;
      go(glow, 0, { duration: 0.7 });
      go(warn, [0, 0.8, 0.45], { duration: 1.1, times: [0, 0.4, 1], ease: 'easeInOut' });
      later(260, () => setPose('relaxed'));
      go(tilt, [0, 1.3, 0.8], { duration: 1.1, times: [0, 0.45, 1], ease: 'easeInOut' });
      await go(gap, [NEAR, NEAR + 1.1, NEAR + 0.6], { duration: 1.1, times: [0, 0.45, 1], ease: 'easeInOut' });
      if (!alive) return;
      done('error');
      go(warn, 0, { duration: 1.6, ease: 'easeOut' });
      go(tilt, 2.5, { duration: 1.5, ease: EXEC });
      go(armOpacity, 0.92, { duration: 1.5, ease: EXEC });
      await go(gap, REST, { duration: 1.5, ease: EXEC });
      if (!alive) return;
      breathe(gap, [REST, REST - 0.6, REST], 4.2);
    };
    run();

    return () => {
      alive = false;
      running.forEach((c) => c.stop());
    };
  }, [status, reduce, gap, tilt, armOpacity, wrist, squeeze, glow, glowScale, warn, flash, flashScale, glint, seal, sealScale]);

  const label =
    status === 'success'
      ? reduce
        ? 'Two hands clasped in a handshake'
        : 'Two hands that have just shaken, parting with open palms'
      : status === 'error'
        ? 'Two relaxed hands resting a short distance apart'
        : 'Two open hands reaching toward each other';

  const layer = 'pointer-events-none absolute inset-0';
  const svg = 'absolute inset-0 h-full w-full overflow-visible';
  const stagger = (i: number) => (pose === 'clasp' ? i * 45 : (3 - i) * 25);

  return (
    <div role="img" aria-label={label} className={`relative mx-auto aspect-[600/340] w-full max-w-[560px] select-none ${className}`}>
      {/* shared paint: skin, cloth, cuffs, metal, light */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={id('skinL')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e4b08e" />
            <stop offset="0.45" stopColor="#c68767" />
            <stop offset="1" stopColor="#8f5a42" />
          </linearGradient>
          <linearGradient id={id('skinR')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d29774" />
            <stop offset="0.45" stopColor="#aa6b4d" />
            <stop offset="1" stopColor="#6e412f" />
          </linearGradient>
          <radialGradient id={id('sheen')} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff0e0" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff0e0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('rim')} gradientUnits="userSpaceOnUse" x1="0" y1="122" x2="0" y2="222">
            <stop offset="0" stopColor="#f7ebe4" />
            <stop offset="0.35" stopColor="#e6c9ba" stopOpacity="0.85" />
            <stop offset="0.75" stopColor="#c49a85" stopOpacity="0.35" />
            <stop offset="1" stopColor="#c49a85" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={id('maroon')} gradientUnits="userSpaceOnUse" x1="0" y1="122" x2="0" y2="224">
            <stop offset="0" stopColor="#9a3445" />
            <stop offset="0.28" stopColor="#701f31" />
            <stop offset="0.72" stopColor="#4a1322" />
            <stop offset="1" stopColor="#2c0a14" />
          </linearGradient>
          <linearGradient id={id('charcoal')} gradientUnits="userSpaceOnUse" x1="0" y1="122" x2="0" y2="224">
            <stop offset="0" stopColor="#5d555b" />
            <stop offset="0.28" stopColor="#3b3439" />
            <stop offset="0.72" stopColor="#241e22" />
            <stop offset="1" stopColor="#131012" />
          </linearGradient>
          {/* twill weave, laid over the sleeves at low opacity */}
          <pattern id={id('twill')} width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <line x1="0" y1="0" x2="0" y2="3.2" stroke="#fff" strokeWidth="0.8" />
          </pattern>
          <linearGradient id={id('ivory')} gradientUnits="userSpaceOnUse" x1="0" y1="145" x2="0" y2="200">
            <stop offset="0" stopColor="#FCF8F1" />
            <stop offset="0.6" stopColor="#ECE2D3" />
            <stop offset="1" stopColor="#C9BAA3" />
          </linearGradient>
          <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FBEBC2" />
            <stop offset="0.5" stopColor="#c49a85" />
            <stop offset="1" stopColor="#8C6A1F" />
          </linearGradient>
          <linearGradient id={id('fade')} gradientUnits="userSpaceOnUse" x1="-90" y1="0" x2="40" y2="0">
            <stop offset="0" stopColor="#000" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id={id('sleeveFade')} maskUnits="userSpaceOnUse" x="-120" y="0" width="840" height="340">
            <rect x="-120" y="0" width="840" height="340" fill={url('fade')} />
          </mask>
          <radialGradient id={id('gridFade')} cx="300" cy="172" r="260" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={id('gridMask')} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="340">
            <rect width="600" height="340" fill={url('gridFade')} />
          </mask>
          <linearGradient id={id('horizon')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e6c9ba" stopOpacity="0" />
            <stop offset="0.5" stopColor="#e6c9ba" stopOpacity="0.32" />
            <stop offset="1" stopColor="#e6c9ba" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* architectural backdrop: fine grid, concentric arcs, an arch and a horizon line */}
      <svg viewBox={VB} className={svg} aria-hidden="true">
        <g mask={url('gridMask')} stroke="#e6c9ba" strokeWidth="0.5" opacity="0.09">
          {Array.from({ length: 15 }, (_, i) => (
            <line key={`v${i}`} x1={20 + i * 40} y1="0" x2={20 + i * 40} y2="340" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={12 + i * 40} x2="600" y2={12 + i * 40} />
          ))}
        </g>
        <g fill="none" stroke="#e6c9ba">
          <circle cx="300" cy="172" r="74" strokeOpacity="0.16" strokeWidth="0.8" />
          <circle cx="300" cy="172" r="112" strokeOpacity="0.11" strokeWidth="0.7" />
          <circle cx="300" cy="172" r="196" strokeOpacity="0.06" strokeWidth="0.6" />
          <path d="M110 300 A190 190 0 0 1 490 300" strokeOpacity="0.1" strokeWidth="0.8" />
          <path d="M150 300 A150 150 0 0 1 450 300" strokeOpacity="0.07" strokeWidth="0.6" />
        </g>
        <line x1="40" y1="172" x2="560" y2="172" stroke={url('horizon')} strokeWidth="0.8" />
      </svg>

      {/* slow orbit of fine dashes */}
      <div className={`${layer} ${reduce ? '' : 'animate-[spin_80s_linear_infinite]'}`} style={{ transformOrigin: '50% 50.6%' }}>
        <svg viewBox={VB} className={svg} aria-hidden="true">
          <circle cx="300" cy="172" r="134" fill="none" stroke="#e6c9ba" strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="1 9" strokeLinecap="round" />
        </svg>
      </div>

      {/* ripples from the meeting point while connecting */}
      <AnimatePresence>
        {ripples &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute aspect-square w-[30%] rounded-full border border-[#e6c9ba]/50"
              style={{ left: '50%', top: '50.6%', x: '-50%', y: '-50%' }}
              initial={{ scale: 0.45, opacity: 0 }}
              animate={{ scale: [0.45, 1.9], opacity: [0.55, 0] }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              transition={{ duration: 3, repeat: Infinity, delay: i, ease: 'easeOut' }}
            />
          ))}
      </AnimatePresence>

      {/* ambient glow behind the hands: gold, and a muted crimson and amber for the error */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square w-[62%] rounded-full"
        style={{ left: '50%', top: '50.6%', x: '-50%', y: '-50%', opacity: glow, scale: glowScale, background: 'radial-gradient(circle, rgba(230,201,186,0.5) 0%, rgba(212,175,55,0.16) 36%, transparent 68%)' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square w-[56%] rounded-full"
        style={{ left: '50%', top: '50.6%', x: '-50%', y: '-50%', opacity: warn, background: 'radial-gradient(circle, rgba(222,135,72,0.42) 0%, rgba(140,100,82,0.34) 36%, transparent 68%)' }}
      />

      {/* seal ring and rays, behind the arms */}
      <motion.div aria-hidden="true" className={layer} style={{ opacity: seal, scale: sealScale, transformOrigin: '50% 50.6%' }}>
        <svg viewBox={VB} className={svg}>
          <circle cx="300" cy="172" r="150" fill="none" stroke="#e6c9ba" strokeWidth="1" strokeOpacity="0.8" />
          <circle cx="300" cy="172" r="141" fill="none" stroke="#e6c9ba" strokeWidth="0.6" strokeOpacity="0.5" strokeDasharray="2 6" />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const long = i % 6 === 0;
            const r1 = 158;
            const r2 = long ? 182 : i % 2 ? 165 : 170;
            return (
              <line
                key={i}
                x1={300 + Math.cos(a) * r1}
                y1={172 + Math.sin(a) * r1}
                x2={300 + Math.cos(a) * r2}
                y2={172 + Math.sin(a) * r2}
                stroke={long ? '#f7ebe4' : '#c49a85'}
                strokeOpacity={long ? 0.95 : 0.6}
                strokeWidth={long ? 1.4 : 1}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </motion.div>

      {/* the hands; the wrapper gives a little at the wrist during the shake */}
      <motion.div className={layer} style={{ rotate: wrist, scale: squeeze, transformOrigin: '50% 50.6%' }}>
        {/* investor (left): maroon sleeve, French cuff, palm and fingers */}
        <motion.div
          className={`${layer} will-change-transform`}
          style={{ x: leftX, rotate: tilt, opacity: armOpacity, transformOrigin: '0% 52%', filter: 'drop-shadow(0 12px 16px rgba(8,2,4,0.55))' }}
        >
          <svg viewBox={VB} className={svg} aria-hidden="true">
            <Sleeve url={url} cloth="maroon" seam="#2a0a12" />
            <path d={L_PALM} fill="none" stroke={OUTLINE} strokeOpacity="0.75" strokeWidth="1.8" strokeLinejoin="round" />
            {L_FINGERS.map((f, i) => (
              <Finger key={f.y} x={L_KNUCKLE_X} dir={1} f={f} bend={L_POSE[pose][i]} skin={url('skinL')} nail={false} delay={stagger(i)} still={reduce} />
            ))}
            <path d={L_PALM} fill={url('skinL')} />
            <ellipse cx="262" cy="160" rx="40" ry="11" fill={url('sheen')} />
            <path d="M206 155 C226 150 252 147 282 147 C302 147 316 151 323 159" fill="none" stroke={LIGHT} strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
            {/* palm lines and the crease at the wrist */}
            <path d="M246 187 C266 191 288 191 308 186" fill="none" stroke={CREASE} strokeOpacity="0.42" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M232 178 C252 173 276 171 302 174" fill="none" stroke={CREASE} strokeOpacity="0.32" strokeWidth="0.8" strokeLinecap="round" />
            <path d="M214 160 C213 170 213 182 215 192" fill="none" stroke={CREASE} strokeOpacity="0.3" strokeWidth="0.8" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* i5 Groups (right): charcoal sleeve, French cuff, thumb, fingers wrapping over, back of the hand */}
        <motion.div
          className={`${layer} will-change-transform`}
          style={{ x: rightX, rotate: rightTilt, opacity: armOpacity, transformOrigin: '100% 52%', filter: 'drop-shadow(-7px 11px 14px rgba(8,2,4,0.6))' }}
        >
          <svg viewBox={VB} className={svg} aria-hidden="true">
            <g transform="matrix(-1 0 0 1 600 0)">
              <Sleeve url={url} cloth="charcoal" seam="#0c090a" />
            </g>
            <Thumb skin={url('skinR')} angle={THUMB[pose]} still={reduce} place="translate(386 154) scale(-0.86 0.86)" />
            <path d={R_BACK} fill="none" stroke={OUTLINE} strokeOpacity="0.75" strokeWidth="1.8" strokeLinejoin="round" />
            {R_FINGERS.map((f, i) => (
              <Finger key={f.y} x={R_KNUCKLE_X} dir={-1} f={f} bend={R_POSE[pose][i]} skin={url('skinR')} nail delay={stagger(i)} still={reduce} />
            ))}
            <path d={R_BACK} fill={url('skinR')} />
            <ellipse cx="366" cy="162" rx="28" ry="11" fill={url('sheen')} />
            <path d="M398 153 C384 149 366 146 350 146 C341 146 335 149 332 154" fill="none" stroke={LIGHT} strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
            {/* knuckles and the tendons running back to the wrist */}
            {R_FINGERS.map((f, i) => (
              <g key={f.y}>
                <ellipse cx="339" cy={f.y - 1} rx="4" ry="2.6" fill={LIGHT} fillOpacity={0.3 - i * 0.05} />
                <path d={`M342 ${f.y + 3} C338.5 ${f.y + 1} 338.5 ${f.y - 3} 342 ${f.y - 5}`} fill="none" stroke={CREASE} strokeOpacity="0.35" strokeWidth="0.7" strokeLinecap="round" />
              </g>
            ))}
            <path d="M392 159 C376 157 360 157 346 158 M392 171 C378 170 362 170 348 171 M392 183 C378 183 364 184 349 185" fill="none" stroke={LIGHT} strokeOpacity="0.16" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* investor's thumb, in front: it rests over i5's hand once clasped */}
        <motion.div
          className={`${layer} will-change-transform`}
          style={{ x: leftX, rotate: tilt, opacity: armOpacity, transformOrigin: '0% 52%', filter: 'drop-shadow(0 4px 5px rgba(8,2,4,0.5))' }}
        >
          <svg viewBox={VB} className={svg} aria-hidden="true">
            <Thumb skin={url('skinL')} angle={THUMB[pose]} still={reduce} place="translate(246 157)" />
          </svg>
        </motion.div>
      </motion.div>

      {/* light at the point of contact */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute aspect-square w-[30%] rounded-full"
        style={{ left: '51%', top: '50%', x: '-50%', y: '-50%', opacity: flash, scale: flashScale, background: 'radial-gradient(circle, rgba(255,246,222,0.9) 0%, rgba(230,201,186,0.5) 22%, rgba(212,175,55,0.12) 48%, transparent 70%)' }}
      />
      <motion.svg
        aria-hidden="true"
        viewBox="-16 -16 32 32"
        className="pointer-events-none absolute w-[6%] overflow-visible"
        style={{ left: '54.5%', top: '42%', x: '-50%', y: '-50%', opacity: glint, scale: glint, rotate: glintRotate }}
      >
        <path d="M0 -15 C1.2 -3.4 3.4 -1.2 15 0 C3.4 1.2 1.2 3.4 0 15 C-1.2 3.4 -3.4 1.2 -15 0 C-3.4 -1.2 -1.2 -3.4 0 -15 Z" fill="#FFF6DE" />
        <circle r="2.4" fill="#fff" />
      </motion.svg>
    </div>
  );
}

/* Palm (investor) and back of the hand (i5), from the wrist to the knuckles. */
const L_PALM = 'M206 155 C226 150 252 147 282 147 C302 147 316 151 323 159 C326 168 326 186 324 195 C315 201 298 203 278 203 C252 203 226 199 206 195 Z';
const R_BACK = 'M398 153 C384 149 366 146 350 146 C339 146 332 151 330 160 C328 170 328 182 329 191 C330 199 337 204 348 204 C366 204 384 200 398 195 Z';

const SLEEVE = 'M-90 122 C10 127 110 134 176 139 Q186 140 186 150 L186 195 Q186 205 176 205 C110 209 10 217 -90 223 Z';

/** A tailored jacket sleeve with twill weave, a French shirt cuff and gold cufflink; drawn for the left arm and mirrored for the right. */
function Sleeve({ url, cloth, seam }: { url: (n: string) => string; cloth: 'maroon' | 'charcoal'; seam: string }) {
  return (
    <g>
      {/* shirt cuff, under the sleeve */}
      <path d="M182 145 L201 146 Q207 146.3 207 152 L207 193 Q207 198.7 201 199 L182 200 Z" fill={url('ivory')} />
      <path d="M195.5 146.6 L195.5 198.4" stroke="#b6a68c" strokeOpacity="0.7" strokeWidth="0.7" />
      <rect x="197.6" y="166.5" width="7" height="11" rx="2.2" fill={url('gold')} />
      <rect x="198.8" y="167.6" width="1.6" height="6" rx="0.8" fill="#fff" fillOpacity="0.75" />
      {/* jacket sleeve: cloth, weave, folds at the break, seam, and light along the top */}
      <g mask={url('sleeveFade')}>
        <path d={SLEEVE} fill={url(cloth)} />
        <path d={SLEEVE} fill={url('twill')} opacity="0.06" />
        <path d="M128 141 C122 156 122 172 127 186 M146 143 C141 155 141 166 145 176" fill="none" stroke={seam} strokeOpacity="0.4" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M131 142 C125.5 156 125.5 171 130 184" fill="none" stroke="#f7ebe4" strokeOpacity="0.1" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M-90 131 C10 136 110 142 174 146" fill="none" stroke="#f7ebe4" strokeOpacity="0.16" strokeWidth="1.1" />
        <path d="M-90 207 C20 203 110 199 170 197.5" fill="none" stroke={seam} strokeOpacity="0.55" strokeWidth="1" />
        <path d={SLEEVE} fill="none" stroke={url('rim')} strokeOpacity="0.6" strokeWidth="1.2" />
        <path d="M176 140.5 Q184.5 141.5 184.5 150 L184.5 195 Q184.5 203.5 176 204" fill="none" stroke="#f7ebe4" strokeOpacity="0.35" strokeWidth="0.9" />
      </g>
      {/* working cuff buttons */}
      {[148, 157.5, 167].map((x) => (
        <g key={x}>
          <circle cx={x} cy="191" r="2.5" fill={url('gold')} stroke={seam} strokeOpacity="0.6" strokeWidth="0.5" />
          <circle cx={x - 0.6} cy="190.3" r="0.7" fill="#fff" fillOpacity="0.6" />
        </g>
      ))}
    </g>
  );
}
