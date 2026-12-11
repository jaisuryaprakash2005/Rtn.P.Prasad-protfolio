import { useRef } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Compass, Handshake, ScrollText, Target } from 'lucide-react';
import { statements } from '../../data/company';
import { Reveal, SectionLabel, SplitWords, Tilt } from '../ui/motion';

const STOPS = [
  { year: '2010', label: 'Founded in Chennai' },
  { year: '2026', label: '15+ years, 20+ live projects' },
  { year: '2035', label: 'Top 10 in Tamil Nadu' },
  { year: '2045', label: 'Top 10 in India' },
];

/** A line of display text whose ink fills from left to right as `progress` runs 0 → 1. */
function FillLine({ text, progress, accent = false }: { text: string; progress: MotionValue<number>; accent?: boolean }) {
  const pct = useTransform(progress, [0, 1], [0, 100]);
  const bg = useMotionTemplate`linear-gradient(90deg, ${accent ? 'var(--accent)' : 'var(--fg)'} ${pct}%, color-mix(in oklab, var(--fg) 13%, transparent) ${pct}%)`;
  return (
    <motion.span aria-hidden="true" className="block bg-clip-text text-transparent" style={{ backgroundImage: bg, WebkitBackgroundClip: 'text' }}>
      {text}
    </motion.span>
  );
}

const ICONS = [Handshake, ScrollText, Compass, Target];

export default function Vision() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p1 = useTransform(scrollYProgress, [0.05, 0.4], [reduce ? 1 : 0, 1]);
  const p2 = useTransform(scrollYProgress, [0.4, 0.75], [reduce ? 1 : 0, 1]);
  const rail = useTransform(scrollYProgress, [0.05, 0.85], ['0%', '100%']);
  const scale = useTransform(scrollYProgress, [0, 0.15], [reduce ? 1 : 0.92, 1]);
  const glowX = useTransform(scrollYProgress, [0, 1], ['10%', '90%']);
  const glow = useMotionTemplate`radial-gradient(40% 60% at ${glowX} 50%, var(--glow), transparent 70%)`;

  return (
    <section id="vision" aria-labelledby="vision-title" className="relative">
      <div ref={ref} className="relative h-[260vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: glow }} />
          <motion.div style={{ scale }} className="gutter">
            <SectionLabel index="02">Vision 2045</SectionLabel>
            <h2 id="vision-title" aria-label="Top 10 in Tamil Nadu by 2035. In India by 2045." className="mt-10 text-[clamp(2.9rem,9.2vw,9.6rem)] leading-[0.92] font-semibold tracking-[-0.025em]">
              <FillLine text="Top 10 in Tamil Nadu" progress={p1} />
              <FillLine text="by 2035. In India" progress={p2} accent />
              <FillLine text="by 2045." progress={p2} />
            </h2>

            <div className="relative mt-14 md:mt-20">
              <div className="h-px w-full bg-line" />
              <motion.div className="absolute top-0 left-0 h-px bg-accent" style={{ width: rail }} />
              <motion.span className="absolute -top-[5px] h-[11px] w-[11px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_var(--glow)]" style={{ left: rail }} />
              <ol className="mt-6 grid grid-cols-4 gap-2">
                {STOPS.map((s) => (
                  <li key={s.year}>
                    <p className="font-mono text-sm text-accent-text md:text-base">{s.year}</p>
                    <p className="mt-1 text-xs text-muted md:text-sm">{s.label}</p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="gutter pb-28 md:pb-40">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-muted uppercase">Mission</p>
            <SplitWords as="p" text={statements.mission} className="mt-6 font-display text-[clamp(1.9rem,3.5vw,3.1rem)] leading-[1.12] font-medium" stagger={0.025} />
            <Reveal delay={0.2}>
              <figure className="relative mt-10 pl-12">
                <span aria-hidden="true" className="gilded absolute -top-6 left-0 font-display text-[6rem] leading-none">“</span>
                <blockquote className="font-serif text-[clamp(1.7rem,2.6vw,2.3rem)] leading-tight text-fg italic">Think high. Achieve high.</blockquote>
                <figcaption className="mt-3 font-mono text-[11px] tracking-[0.24em] text-muted uppercase">The i5 motto</figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {statements.values.map((v, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={v.title} delay={i * 0.1}>
                  <Tilt className="h-full rounded-3xl">
                    <div className="group h-full rounded-3xl border border-line bg-surface p-4 sm:p-7 transition-colors duration-500 hover:border-accent/50">
                      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-bg text-accent sm:h-12 sm:w-12 transition-transform duration-700 group-hover:rotate-[360deg]">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-lg leading-tight font-semibold tracking-[-0.02em] sm:mt-8 sm:text-2xl">{v.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-snug text-muted sm:mt-2 sm:text-base">{v.text}</p>
                    </div>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
