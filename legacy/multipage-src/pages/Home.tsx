import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Award as AwardIcon, Play, Quote } from 'lucide-react';
import { site, SOURCES, waLink } from '../data/company';
import { divisions } from '../data/divisions';
import { md } from '../data/leadership';
import { projects } from '../data/projects';
import { featuredAwards } from '../data/awards';
import { testimonials } from '../data/testimonials';
import { photos, videos } from '../data/media';
import { useSeo } from '../hooks/useSeo';
import { useDesktop, useFinePointer, useReducedMotionPref } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { Button, EASE, Img, Particles, Reveal, RevealText, SectionHeading, SourceNote, Tilt } from '../components/fx';
import { ClosingCTA, ProjectCard, Scene, StatsBand, VideoCard } from '../components/Blocks';
import { useOverlays } from '../components/Overlays';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

const STORY = { id: md.messageVideo, title: 'The Untold Success Story of Rtn. P. Prasad' };

/** Prasad first: name, title, motto and portrait. */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const { scrollTo } = useSmoothScroll();
  const { openVideo } = useOverlays();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(px, [-1, 1], [-5, 5]);
  const rotX = useTransform(py, [-1, 1], [4, -4]);
  const chipX = useTransform(px, [-1, 1], [14, -14]);
  const chipY = useTransform(py, [-1, 1], [9, -9]);
  const glowX = useTransform(px, [-1, 1], ['-4%', '4%']);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-paper"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div className="absolute right-[-14%] top-[-18%] h-[100vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,140,22,0.2),rgba(255,140,22,0.05)_55%,transparent)] blur-2xl lg:w-[58vw]" />
        <div className="absolute bottom-[-30%] left-[-12%] h-[70vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(102,182,190,0.1),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" count={34} />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[24%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[28%] top-[70%] w-[40vw]" style={{ animationDelay: '4s' }} />
      </div>

      <div className="gutter relative z-[2] grid min-h-[100svh] items-center gap-10 pb-24 pt-28 sm:pt-32 lg:grid-cols-[1.12fr_1fr] lg:gap-12 lg:pb-16">
        <motion.div className="order-2 lg:order-1" style={{ y: textY, opacity: fade }} variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">
            <span className="h-px w-10 bg-orange" />
            {site.role}
          </motion.p>
          <motion.h1 variants={item} className="font-display font-semibold leading-[0.88] tracking-[-0.02em] text-char" style={{ fontSize: 'clamp(3.6rem, 9.4vw, 8.8rem)' }}>
            <span className="block text-[0.5em] leading-none tracking-normal text-char-2">Rtn. P.</span>
            <span className="shimmer-text block">Prasad</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 font-display text-2xl italic text-orange-ink sm:text-3xl">
            {site.tagline}
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-char-2 sm:text-lg">
            A results-driven entrepreneur who founded <span className="font-medium text-char">i5 Housing &amp; Properties</span> in 2010 and today leads the {site.officialGroupName}, with{' '}
            <span className="font-medium text-char">i5 Builders</span> and the flagship <span className="font-medium text-char">i5 Global City</span>.
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button onClick={() => openVideo(STORY)} variant="primary" cursor="play">
              <Play className="h-4 w-4" fill="currentColor" aria-hidden /> Watch his story
            </Button>
            <Button to="/about" variant="ghost" icon>
              His journey
            </Button>
          </motion.div>
          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-char/10 pt-6" aria-label="Highlights">
            {[
              { k: 'Since', v: '2010' },
              { k: 'Record', v: '100 plots sold in one month' },
              { k: 'Honoured', v: 'Trailblazers Tamil Nadu 2026' },
            ].map((h) => (
              <li key={h.k}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-char-3">{h.k}</p>
                <p className="mt-1 font-display text-xl font-semibold text-char">{h.v}</p>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Portrait */}
        <motion.div className="relative order-1 mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:order-2 lg:max-w-[440px]" style={{ y: portraitY, opacity: fade }}>
          <motion.div
            className="relative"
            style={{ rotateY: rotY, rotateX: rotX, transformPerspective: 1200 }}
            initial={{ clipPath: 'inset(100% -20% -10% -20%)', opacity: 0 }}
            animate={{ clipPath: 'inset(-20% -20% -12% -20%)', opacity: 1 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.15 }}
          >
            <div aria-hidden className="absolute -inset-4 rotate-[-3deg] border border-orange/40" />
            <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 bg-paper-3" />
            <div className="relative aspect-[496/544] overflow-hidden bg-paper-3 shadow-[0_40px_90px_-30px_rgba(29,26,29,0.45)]">
              <Img src={md.portrait} alt={`Portrait of ${md.name}`} eager className="h-full w-full object-cover object-top" />
              <div aria-hidden className="hand-stripe absolute inset-x-0 bottom-0 h-1.5" />
            </div>

            <motion.div className="glass absolute -left-6 top-[10%] hidden px-4 py-3 md:block lg:-left-16" style={{ x: chipX, y: chipY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.9 }}>
              <motion.div animate={reduced ? undefined : { y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
                <p className="flex items-center gap-2 text-sm font-semibold text-char">
                  <AwardIcon className="h-4 w-4 text-orange" aria-hidden /> Trailblazers Tamil Nadu 2026
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-char-3">The Times of India</p>
              </motion.div>
            </motion.div>
            <motion.div className="glass absolute -right-4 bottom-[16%] hidden px-4 py-3 md:block lg:-right-10" style={{ x: chipY, y: chipX }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.9 }}>
              <motion.div animate={reduced ? undefined : { y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <p className="text-sm font-semibold text-char">3 companies</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-char-3">Housing · Builders · Global City</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('#profile')}
        className="absolute bottom-6 left-1/2 z-[3] hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-char-3 sm:flex"
      >
        Scroll
        <motion.span className="block h-10 w-px origin-top bg-orange/70" animate={reduced ? undefined : { scaleY: [0, 1, 0], y: [0, 0, 20] }} transition={{ duration: 2.2, repeat: Infinity }} />
      </button>
    </section>
  );
}

/** His profile, the vision in his words and the verified figures under his leadership. */
function Profile() {
  return (
    <Scene id="profile" tone="deep">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading kicker="Profile" title="A results-driven entrepreneur." className="!mb-0" />
        </div>
        <div className="space-y-6 text-[17px] leading-relaxed text-char-2">
          {md.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? 'text-char' : ''}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.15}>
            <figure className="border-l-2 border-orange pl-6">
              <Quote className="mb-2 h-6 w-6 text-orange" aria-hidden />
              <blockquote className="font-display text-2xl italic leading-snug text-char sm:text-[1.75rem]">{md.vision}</blockquote>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.2em] text-char-3">His vision, as stated on the official MD profile</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-wrap items-center gap-5 pt-2">
            <Button to="/about" variant="ghost" icon>
              Full profile
            </Button>
            <SourceNote href={md.source} />
          </Reveal>
        </div>
      </div>

      <ol className="mt-20 grid gap-px border border-char/10 bg-char/10 sm:grid-cols-2 lg:grid-cols-4">
        {md.milestones.map((m, i) => (
          <motion.li
            key={m}
            className="bg-paper p-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
          >
            <span className="gold-text font-display text-4xl font-semibold leading-none">0{i + 1}</span>
            <p className="mt-4 text-[15px] leading-relaxed text-char">{m}</p>
          </motion.li>
        ))}
      </ol>

      <p className="mb-6 mt-20 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-orange-ink">
        <span className="h-px w-10 bg-orange" /> Under his leadership
      </p>
      <StatsBand />
    </Scene>
  );
}

function DivisionsSection() {
  return (
    <Scene>
      <SectionHeading kicker="His companies" title="Land, homes and landmarks under one vision." />
      <div className="grid gap-6 lg:grid-cols-3">
        {divisions.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.1}>
            <Tilt max={4} className="group h-full">
              <Link to={`/companies#${d.id}`} data-cursor="view" className="relative flex h-full flex-col overflow-hidden border border-char/10 bg-paper shadow-[0_24px_60px_-40px_rgba(29,26,29,0.5)] transition duration-500 hover:border-orange/60">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Img src={d.image.src} alt={d.image.alt} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/45 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 font-display text-5xl italic text-paper drop-shadow">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-orange-ink">{d.tagline}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-char">{d.name}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-char-2">{d.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange-ink">
                    Discover <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Scene>
  );
}

/** Pinned horizontal rail on desktop (Originals pattern), swipe rail elsewhere. */
function FeaturedProjects() {
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  const featured = projects.filter((p) => p.status === 'ongoing').slice(0, 7);
  const completed = projects.filter((p) => p.status === 'completed');
  const list = [...featured, ...completed];

  const intro = (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[32vw]">
      <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-orange-ink">
        <span className="h-px w-10 bg-orange" /> Featured projects
      </p>
      <RevealText as="h2" text="Addresses in the making." className="font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.95] text-char" />
      <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-char-2">Ongoing developments and completed layouts across Chennai, ECR, OMR, Oragadam and Maduranthakam.</p>
      <div className="mt-8">
        <Button to="/projects" variant="ghost" icon>
          All projects
        </Button>
      </div>
    </div>
  );

  if (!desktop || reduced) {
    return (
      <section className="bg-paper-2 py-20 sm:py-28">
        <div className="gutter mb-10">{intro}</div>
        <div className="rail gutter flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {list.map((p, i) => (
            <div key={p.slug} className="w-[78vw] shrink-0 snap-start sm:w-[44vw]">
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </section>
    );
  }
  return <PinnedRail intro={intro} list={list} />;
}

function PinnedRail({ intro, list }: { intro: ReactNode; list: typeof projects }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setDist(d);
      distMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [distMV]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
  const raw = useTransform([scrollYProgress, distMV], ([p, d]: number[]) => -p * d);
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div ref={wrap} style={{ height: `calc(100vh + ${dist}px)` }} className="relative bg-paper-2">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(255,140,22,0.12),transparent_70%)]" />
        <motion.div ref={track} style={{ x }} className="gutter relative flex items-center gap-8 pr-[12vw]" data-cursor="drag">
          {intro}
          {list.map((p, i) => (
            <div key={p.slug} className="w-[24vw] min-w-[300px] shrink-0">
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </motion.div>
        <div className="gutter absolute inset-x-0 bottom-8 flex items-center gap-4">
          <span className="text-[10px] font-bold tracking-[0.3em] text-char-3">PROJECTS</span>
          <div className="h-px flex-1 overflow-hidden bg-orange/15">
            <motion.div className="h-full origin-left bg-orange-2" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function AwardsStrip() {
  return (
    <Scene tone="deep">
      <SectionHeading
        kicker="Recognition"
        title="Honoured for building with trust."
        aside={
          <Button to="/awards" variant="ghost" icon>
            All awards
          </Button>
        }
      />
      <div className="grid gap-px overflow-hidden border border-char/15 bg-orange/15 sm:grid-cols-2 lg:grid-cols-5">
        {featuredAwards.map((a, i) => (
          <motion.div
            key={a.id}
            className="flex flex-col bg-paper p-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
          >
            <span className="gold-text font-display text-5xl font-semibold leading-none">{a.year.replace(' & ', ' · ')}</span>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-char">{a.title}</h3>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-ink">{a.organisation}</p>
          </motion.div>
        ))}
      </div>
    </Scene>
  );
}

function TestimonialsSection() {
  const list = testimonials.filter((t) => t.division === 'housing');
  const [i, setI] = useState(0);
  const reduced = useReducedMotionPref();
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % list.length), 7000);
    return () => window.clearInterval(id);
  }, [list.length, reduced]);
  const t = list[i];

  return (
    <Scene tone="band">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading tone="band" kicker="In their words" title="Trust, one registration at a time." className="!mb-6" />
          <p className="text-[15px] text-paper-5">Testimonials published on the official i5 Housing &amp; Properties website.</p>
          <div className="mt-8 flex gap-2" role="tablist" aria-label="Testimonials">
            {list.map((x, n) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Testimonial from ${x.name}`}
                onClick={() => setI(n)}
                className={`h-[3px] transition-all duration-500 ${n === i ? 'w-10 bg-orange' : 'w-5 bg-paper-5/30 hover:bg-paper-5/60'}`}
              />
            ))}
          </div>
          <div className="mt-10">
            <Button to="/testimonials" variant="dark" icon>
              More stories
            </Button>
          </div>
        </div>
        <div className="relative min-h-[300px]" aria-live="polite">
          <Quote className="absolute -left-2 -top-6 h-20 w-20 text-orange/20" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.figure key={t.name} initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.7, ease: EASE }}>
              <blockquote className="relative font-display text-[clamp(1.35rem,2.2vw,1.95rem)] font-medium leading-snug text-paper-2">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-orange" />
                <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-paper-4">{t.name}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <SourceNote href={SOURCES.home} className="mt-6 inline-block !text-paper-5" />
        </div>
      </div>
    </Scene>
  );
}

function VideoSection() {
  const speech = videos.find((v) => v.id === 'Y308_SQAnJ8')!;
  const office = videos.find((v) => v.id === '5t86I2XuOnk')!;
  return (
    <Scene>
      <SectionHeading
        kicker="Watch"
        title="The story, in his words."
        aside={
          <Button to="/media" variant="ghost" icon>
            Video library
          </Button>
        }
      />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <VideoCard id={STORY.id} title={STORY.title} meta="Documentary · Official YouTube" large />
        </Reveal>
        <div className="grid gap-8">
          <Reveal delay={0.1}>
            <VideoCard id={speech.id} title={speech.title} meta={speech.category} />
          </Reveal>
          <Reveal delay={0.2}>
            <VideoCard id={office.id} title={office.title} meta={office.category} />
          </Reveal>
        </div>
      </div>
    </Scene>
  );
}

function GalleryPreview() {
  const { openGallery } = useOverlays();
  const picks = [
    photos.find((p) => p.src.includes('new-office-img-1'))!,
    photos.find((p) => p.src.includes('trend_setter_1'))!,
    photos.find((p) => p.src.includes('i5-global-city/gallery1'))!,
    photos.find((p) => p.src.includes('central_office_4'))!,
    photos.find((p) => p.src.includes('i5builders') && p.src.includes('gallery6'))!,
    photos.find((p) => p.src.includes('times_emerging_1'))!,
  ].filter(Boolean);
  const spans = ['sm:col-span-2 sm:row-span-2', '', '', 'sm:col-span-2', '', ''];
  return (
    <Scene tone="deep">
      <SectionHeading
        kicker="Gallery"
        title="Moments from the journey."
        aside={
          <Button to="/media" variant="ghost" icon>
            Full gallery
          </Button>
        }
      />
      <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
        {picks.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            data-cursor="view"
            onClick={() => openGallery(picks, i)}
            className={`group relative overflow-hidden bg-paper-3 ${spans[i]}`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
            aria-label={`Open photo: ${p.alt}`}
          >
            <Img src={p.src} alt={p.alt} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-char/10 transition group-hover:bg-transparent" />
          </motion.button>
        ))}
      </div>
    </Scene>
  );
}

export default function Home() {
  useSeo({
    title: `${site.name} | ${site.role}`,
    description: site.description,
    path: '/',
    image: md.portrait,
  });
  return (
    <>
      <Hero />
      <Profile />
      <VideoSection />
      <AwardsStrip />
      <DivisionsSection />
      <FeaturedProjects />
      <TestimonialsSection />
      <GalleryPreview />
      <ClosingCTA kicker="Get in touch" title="Let’s build your future, together.">
        <Button to="/contact" variant="primary">
          Contact his office
        </Button>
        <Button href={waLink('Hello i5 team, I would like to know more.')} variant="ghost">
          WhatsApp
        </Button>
      </ClosingCTA>
    </>
  );
}
