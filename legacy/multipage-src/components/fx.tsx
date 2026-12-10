import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

/**
 * Motion primitives ported from Portfolio_series-main (Magnetic, Tilt, RevealText,
 * SectionHeading, Particles) and re-themed for mocha · champagne · amber.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Wraps a control so it drifts toward the pointer (desktop only). */
export function Magnetic({ children, strength = 0.3, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const x = useSpring(0, { stiffness: 220, damping: 18 });
  const y = useSpring(0, { stiffness: 220, damping: 18 });
  const active = fine && !reduced;

  const onMove = (e: RPointerEvent<HTMLSpanElement>) => {
    if (!active) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/** Subtle 3D tilt that follows the pointer. Flat on touch devices. */
export function Tilt({
  children,
  max = 6,
  className = '',
  glare = true,
  ...rest
}: { children: ReactNode; max?: number; className?: string; glare?: boolean } & Omit<HTMLMotionProps<'div'>, 'children'>) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const active = fine && !reduced;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useTransform([gx, gy], ([a, b]) => `radial-gradient(circle at ${a} ${b}, rgba(255,255,255,0.35), transparent 55%)`);

  return (
    <motion.div
      {...rest}
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={active ? { rotateX: rx, rotateY: ry, transformPerspective: 1000, ...(rest.style as object) } : rest.style}
      onPointerMove={(e) => {
        if (!active) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
      {active && glare && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] mix-blend-overlay" style={{ background: glareBg }} />
      )}
    </motion.div>
  );
}

/** Word-by-word blur-to-focus reveal for headings. */
export function RevealText({
  text,
  className = '',
  delay = 0,
  as = 'span',
  animateOnMount = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
  animateOnMount?: boolean;
}) {
  const Tag = motion[as];
  const words = text.split(' ');
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-4% 0px' } };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ staggerChildren: 0.06, delayChildren: delay }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '105%', opacity: 0, filter: 'blur(8px)' },
              show: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade-up-out-of-blur reveal for any block. */
export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Small kicker + big serif title used at the top of every section. */
export function SectionHeading({
  kicker,
  title,
  aside,
  tone = 'dark',
  className = '',
}: {
  kicker: string;
  title: string;
  aside?: ReactNode;
  /** `band` = charcoal section (light text). */
  tone?: 'dark' | 'band';
  className?: string;
}) {
  const band = tone === 'band';
  return (
    <div className={`mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14 ${className}`}>
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className={`mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] ${band ? 'text-orange-2' : 'text-orange-ink'}`}
        >
          <span className={`h-px w-10 bg-orange`} />
          {kicker}
        </motion.p>
        <RevealText
          as="h2"
          text={title}
          className={`font-display text-[clamp(2.3rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.01em] ${band ? 'text-paper-2' : 'text-char'}`}
        />
      </div>
      {aside}
    </div>
  );
}

/** Drifting orange dust on a canvas; pauses when off screen. */
export function Particles({ count = 46, color = '255,140,22', className = '' }: { count?: number; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -Math.random() * 0.00026 - 0.00005,
      a: Math.random() * 0.6 + 0.15,
      tw: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let running = false;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.tw += dt * 0.002;
        if (d.y < -0.02) {
          d.y = 1.02;
          d.x = Math.random();
        }
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${d.a * (0.6 + 0.4 * Math.sin(d.tw))})`;
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count, color, reduced]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

/** Counts up once when scrolled into view. */
export function Counter({ to, suffix = '', className = '' }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduced = useReducedMotionPref();
  const [val, setVal] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) {
      if (reduced) setVal(to);
      return;
    }
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduced]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/** Remote image with lazy loading. Hides itself if the source fails, so no broken-image icon shows. */
export function Img({
  src,
  alt,
  className = '',
  eager = false,
  sizes,
  fallback,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  /** Tried once if `src` fails (e.g. YouTube maxres → hq thumbnail). */
  fallback?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [current, setCurrent] = useState(src);
  useEffect(() => {
    setCurrent(src);
    setFailed(false);
  }, [src]);
  if (failed) return <span role="img" aria-label={alt} className={`block bg-paper-3 ${className}`} />;
  return (
    <img
      src={current}
      alt={alt}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => (fallback && current !== fallback ? setCurrent(fallback) : setFailed(true))}
      onLoad={(e) => {
        // YouTube serves a 120px grey placeholder when a maxres thumbnail does not exist
        if (fallback && current !== fallback && e.currentTarget.naturalWidth <= 120) setCurrent(fallback);
      }}
      className={className}
    />
  );
}

type BtnProps = { children: ReactNode; to?: string; href?: string; onClick?: () => void; variant?: 'primary' | 'ghost' | 'dark'; cursor?: string; className?: string; icon?: boolean };

/** Magnetic pill button: router link, external link or button. */
export function Button({ children, to, href, onClick, variant = 'primary', cursor, className = '', icon = false }: BtnProps) {
  const base = 'group inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 text-[13px] font-semibold uppercase tracking-[0.16em] transition duration-300';
  const styles = {
    primary: 'bg-orange text-char shadow-[0_10px_40px_-10px_rgba(255,140,22,0.55)] hover:bg-orange-2',
    ghost: 'border border-char/35 text-char hover:border-orange hover:bg-orange/10',
    dark: 'bg-paper-2 text-char hover:bg-paper-4',
  }[variant];
  const cls = `${base} ${styles} ${className}`;
  const inner = (
    <>
      {children}
      {icon && <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </>
  );
  return (
    <Magnetic>
      {to ? (
        <Link to={to} className={cls} data-cursor={cursor || undefined}>
          {inner}
        </Link>
      ) : href ? (
        <a href={href} className={cls} data-cursor={cursor || undefined} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cls} data-cursor={cursor || undefined}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}

/** Small "Source" link shown under verified figures. */
export function SourceNote({ href, className = '' }: { href: string; className?: string }) {
  let host = href;
  try {
    host = new URL(href).hostname.replace('www.', '');
  } catch {
    /* keep raw */
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`text-[10px] uppercase tracking-[0.2em] text-char-3 underline-offset-4 transition hover:text-orange-ink hover:underline ${className}`}>
      Source · {host}
    </a>
  );
}
