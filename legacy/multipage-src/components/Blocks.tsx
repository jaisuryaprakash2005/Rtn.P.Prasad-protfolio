import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Play } from 'lucide-react';
import type { Project } from '../data/projects';
import { ytThumb } from '../data/media';
import { verifiedStats } from '../data/company';
import { Counter, EASE, Img, Particles, RevealText, SourceNote, Tilt } from './fx';
import { useOverlays } from './Overlays';

/** A page section that rises out of the dark as it enters (Scene from Portfolio_series-main). */
export function Scene({ id, children, className = '', tone = 'dark' }: { id?: string; children: ReactNode; className?: string; tone?: 'dark' | 'band' | 'deep' }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.6'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.975, 1]);
  const bg = { dark: 'bg-paper text-char', deep: 'bg-paper-2 text-char', band: 'bg-char text-paper-2' }[tone];
  return (
    <section id={id} ref={ref} className={`relative scroll-mt-20 ${bg}`}>
      <motion.div style={{ opacity, scale }} className={`gutter py-20 sm:py-28 ${className}`}>
        {children}
      </motion.div>
    </section>
  );
}

/** Inner-page hero: kicker, large serif title, optional image with scroll parallax. */
export function PageHero({ kicker, title, intro, image, children }: { kicker: string; title: string; intro?: string; image?: { src: string; alt: string }; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -right-[10%] -top-[20%] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,140,22,0.28),rgba(255,140,22,0.05)_60%,transparent)] blur-2xl" />
        <div className="absolute -bottom-[30%] -left-[10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,160,61,0.16),transparent)] blur-2xl" />
      </div>
      <Particles count={28} />
      <div className="gutter relative grid items-end gap-12 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
            className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-orange-ink"
          >
            <span className="h-px w-10 bg-orange" />
            {kicker}
          </motion.p>
          <RevealText as="h1" animateOnMount delay={0.3} text={title} className="font-display text-[clamp(2.8rem,7.4vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.015em] text-char" />
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-char-2 sm:text-lg"
            >
              {intro}
            </motion.p>
          )}
          {children}
        </motion.div>
        {image && (
          <motion.div
            className="relative hidden aspect-[4/5] max-h-[62vh] overflow-hidden lg:block"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          >
            <motion.div style={{ y }} className="absolute inset-[-12%_0]">
              <Img src={image.src} alt={image.alt} eager className="h-full w-full object-cover" />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/45 via-transparent to-transparent" />
            <div aria-hidden className="absolute inset-3 border border-paper/40" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: Project['status'] }) {
  const map = { ongoing: 'Ongoing', completed: 'Completed', upcoming: 'Upcoming' };
  const tone = { ongoing: 'bg-orange text-char', completed: 'bg-paper text-char', upcoming: 'border border-paper/60 text-paper bg-char/50' }[status];
  return <span className={`inline-flex px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${tone}`}>{map[status]}</span>;
}

export function ProjectCard({ project, index = 0, className = '' }: { project: Project; index?: number; className?: string }) {
  return (
    <Tilt max={5} className={`group ${className}`}>
      <Link to={`/projects/${project.slug}`} data-cursor="view" className="block" aria-label={`${project.name}, ${project.location}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
          {project.image && (
            <Img src={project.image} alt={`${project.name}, ${project.location}`} className="h-full w-full object-cover transition duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]" />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/90 via-char/25 to-transparent" />
          <div aria-hidden className="absolute inset-3 border border-paper/0 transition duration-500 group-hover:border-paper/50" />
          <div className="absolute left-4 top-4 flex gap-2">
            <StatusBadge status={project.status} />
            {project.flagship && <span className="bg-char/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-2">Flagship</span>}
          </div>
          <span aria-hidden className="absolute right-4 top-4 font-display text-lg italic text-paper/75">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-orange-2">{project.categories.join(' · ')}</p>
            <h3 className="mt-2 font-display text-[1.9rem] font-semibold leading-tight text-paper">{project.name}</h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-paper/80">
              <MapPin aria-hidden className="h-3.5 w-3.5 shrink-0 text-orange-2" />
              {project.location}
            </p>
          </div>
        </div>
      </Link>
    </Tilt>
  );
}

export function VideoCard({ id, title, meta, large = false }: { id: string; title: string; meta?: string; large?: boolean }) {
  const { openVideo } = useOverlays();
  return (
    <button type="button" onClick={() => openVideo({ id, title })} data-cursor="play" className="group block w-full text-left" aria-label={`Play video: ${title}`}>
      <div className="relative aspect-video overflow-hidden bg-paper-3">
        <Img src={ytThumb(id, large ? 'sd' : 'hq')} fallback={ytThumb(id, 'hq')} alt="" className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/55 to-transparent" />
        <span
          aria-hidden
          className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange/90 text-char shadow-[0_0_60px_rgba(255,140,22,0.5)] transition duration-500 group-hover:scale-110 group-hover:bg-orange-2 group-hover:text-char ${large ? 'h-20 w-20' : 'h-14 w-14'}`}
        >
          <Play className={large ? 'ml-1 h-7 w-7' : 'ml-0.5 h-5 w-5'} fill="currentColor" />
        </span>
      </div>
      <p className={`mt-3 font-display font-semibold leading-snug text-char transition group-hover:text-orange-ink ${large ? 'text-2xl' : 'text-lg'}`}>{title}</p>
      {meta && <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-char-3">{meta}</p>}
    </button>
  );
}

/** Verified counters only (see src/data/company.ts). */
export function StatsBand() {
  return (
    <div className="grid grid-cols-2 border-l border-t border-char/15 lg:grid-cols-4">
      {verifiedStats.map((s, i) => (
        <motion.div
          key={s.label}
          className="border-b border-r border-char/15 p-6 sm:p-9"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
        >
          <Counter to={s.value} suffix={s.suffix} className="gold-text font-display text-[clamp(3rem,6vw,5.2rem)] font-semibold leading-none" />
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-char">{s.label}</p>
          <SourceNote href={s.source} className="mt-3 inline-block" />
        </motion.div>
      ))}
    </div>
  );
}

/** Large "TO BE CONTINUED"-style CTA from the reference, as an editorial close. */
export function ClosingCTA({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.35em', '-0.01em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(14px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section ref={ref} className="relative flex min-h-[86svh] flex-col items-center justify-center overflow-hidden bg-paper px-5 py-28 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_60%,rgba(255,140,22,0.22),transparent_70%)]" />
      <Particles count={36} />
      <motion.p className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-orange-ink" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        {kicker}
      </motion.p>
      <motion.h2
        className="relative max-w-6xl font-display font-semibold leading-[0.95] text-char"
        style={{ fontSize: 'clamp(2.8rem, 8.5vw, 8.5rem)', letterSpacing: spacing, filter: blur, opacity }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="relative mt-12 flex flex-wrap justify-center gap-3"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        {children}
      </motion.div>
    </section>
  );
}
