import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { milestones, type Milestone } from '../../data/company';
import { EASE, SectionLabel, SplitWords } from '../ui/motion';

function Item({ m, i }: { m: Milestone; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: '-45% 0px -45% 0px' });
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const left = i % 2 === 0;
  return (
    <li ref={ref} className="relative grid grid-cols-[2.5rem_1fr] gap-4 md:grid-cols-[1fr_4rem_1fr] md:gap-0">
      {/* node on the line */}
      <span className="relative col-start-1 flex justify-center md:col-start-2">
        <span
          className={`mt-3 block h-3.5 w-3.5 rounded-full border-2 border-accent transition-[transform,background-color,box-shadow] duration-500 ${lit ? 'scale-[1.35] bg-accent shadow-[0_0_0_8px_var(--glow)]' : 'bg-bg shadow-[0_0_0_0_var(--glow)]'}`}
        />
      </span>
      <motion.div
        className={`col-start-2 pb-16 md:pb-24 ${left ? 'md:col-start-1 md:row-start-1 md:pr-12 md:text-right' : 'md:col-start-3 md:pl-12'}`}
        initial={{ opacity: 0, x: left ? -40 : 40 }}
        animate={seen ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: EASE }}
      >
        <p
          className={`font-display text-[clamp(3.8rem,9vw,8rem)] leading-[0.85] font-semibold transition-colors duration-700 ${lit ? 'text-accent' : 'text-transparent'}`}
          style={{ WebkitTextStroke: '1px color-mix(in oklab, var(--fg) 35%, transparent)' }}
        >
          {m.year}
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.01em]">{m.title}</h3>
        <p className={`mt-2 max-w-[42ch] text-muted ${left ? 'md:ml-auto' : ''}`}>{m.text}</p>
      </motion.div>
    </li>
  );
}

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <section id="journey" aria-labelledby="journey-title" className="gutter relative overflow-x-clip bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <SectionLabel index="06">The Journey</SectionLabel>
        </div>
        <SplitWords as="h2" text="Since 2010, one direction: _up._" className="mt-8 text-[clamp(2.7rem,6.8vw,6.2rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
        <span id="journey-title" className="sr-only">
          Milestones
        </span>
      </div>
      <ol ref={ref} className="relative mx-auto mt-20 max-w-6xl">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-5 w-px bg-line md:left-1/2" />
        <motion.span aria-hidden="true" className="absolute top-0 bottom-0 left-5 w-px origin-top bg-accent md:left-1/2" style={{ scaleY: line }} />
        {milestones.map((m, i) => (
          <Item key={`${m.year}-${m.title}`} m={m} i={i} />
        ))}
      </ol>
    </section>
  );
}
