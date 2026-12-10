import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Play } from 'lucide-react';
import { about, milestones, site, statements } from '../data/company';
import { buildersLeaders, leadershipPhotos, md } from '../data/leadership';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { Button, EASE, Img, Reveal, SectionHeading, SourceNote } from '../components/fx';
import { ClosingCTA, PageHero, Scene } from '../components/Blocks';

const STORY = { id: md.messageVideo, title: 'The Untold Success Story of Rtn. P. Prasad' };

/** Interactive timeline: an orange line draws itself as you scroll; each milestone lights up in view. */
function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative ml-3 md:ml-0">
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-char/10 md:left-1/2" />
      <motion.span aria-hidden className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-orange via-orange-2 to-orange md:left-1/2" style={{ scaleY: line }} />
      {milestones.map((m, i) => {
        const right = i % 2 === 1;
        return (
          <li key={`${m.year}-${m.title}`} className={`relative pb-14 pl-10 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
            <motion.span
              aria-hidden
              className={`absolute top-2 h-3 w-3 -translate-x-1/2 rotate-45 border border-orange bg-paper ${right ? 'left-0' : 'left-0 md:left-auto md:right-0 md:translate-x-1/2'}`}
              initial={{ scale: 0.4, backgroundColor: 'rgba(255,255,255,1)' }}
              whileInView={{ scale: 1, backgroundColor: 'rgba(255,140,22,1)' }}
              viewport={{ once: true, margin: '-40% 0px' }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            <motion.div initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 0.9, ease: EASE }}>
              <p className="gold-text font-display text-5xl font-semibold leading-none sm:text-6xl">{m.year}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-char">{m.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-char-2">{m.text}</p>
              <SourceNote href={m.source} className="mt-3 inline-block" />
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

export default function About() {
  useSeo({
    title: `About ${site.name} | Founder & Chairman, i5 Group of Companies`,
    description: `The profile of ${site.name}: his career, leadership milestones, vision for the i5 Group of Companies and the journey of i5 since 2010.`,
    path: '/about',
    image: md.portrait,
  });
  const { openVideo, openGallery } = useOverlays();

  return (
    <>
      <PageHero kicker="About" title={md.name} intro={`${md.title} · ${md.subtitle}`} image={{ src: md.portrait, alt: `Portrait of ${md.name}` }}>
        <div className="mt-9">
          <Button onClick={() => openVideo(STORY)} variant="primary" cursor="play">
            <Play className="h-4 w-4" fill="currentColor" aria-hidden /> Watch his story
          </Button>
        </div>
      </PageHero>

      <Scene id="profile">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading kicker="Profile" title="A results-driven entrepreneur." />
            <div className="space-y-5 text-[17px] leading-relaxed text-char-2">
              {md.bio.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={i === 0 ? 'text-char' : ''}>{p}</p>
                </Reveal>
              ))}
            </div>
            <SourceNote href={md.source} className="mt-6 inline-block" />
          </div>
          <Reveal delay={0.1}>
            <div className="hairline relative bg-paper-2 p-8 sm:p-10">
              <div aria-hidden className="hand-stripe absolute inset-x-0 top-0 h-1" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Leadership milestones</p>
              <ul className="mt-6 space-y-5">
                {md.milestones.map((m, i) => (
                  <li key={m} className="flex gap-4">
                    <span className="gold-text font-display text-2xl font-semibold leading-none">0{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-char">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Scene>

      <Scene tone="band" id="message">
        <SectionHeading tone="band" kicker="Message" title="In his own words." />
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <button
              type="button"
              data-cursor="play"
              onClick={() => openVideo(STORY)}
              className="group relative block aspect-video w-full overflow-hidden bg-char"
              aria-label={`Play: ${STORY.title}`}
            >
              <Img src={`https://i.ytimg.com/vi/${md.messageVideo}/sddefault.jpg`} fallback={`https://i.ytimg.com/vi/${md.messageVideo}/hqdefault.jpg`} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-char/25" />
              <span aria-hidden className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange text-char shadow-[0_0_80px_rgba(255,140,22,0.6)] transition group-hover:scale-110 group-hover:bg-orange-2">
                <Play className="ml-1 h-8 w-8" fill="currentColor" />
              </span>
            </button>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium italic leading-snug text-paper-2">“{md.vision}”</p>
            <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-paper-5">His vision · official MD profile</p>
            <p className="mt-8 text-[15px] leading-relaxed text-paper-4">
              Watch the documentary <em>{STORY.title}</em>, published on the official i5 Housing &amp; Properties YouTube channel.
            </p>
            <div className="mt-8">
              <Button href={`https://www.youtube.com/watch?v=${md.messageVideo}`} variant="dark" icon>
                Open on YouTube
              </Button>
            </div>
          </Reveal>
        </div>
      </Scene>

      <Scene tone="deep" id="timeline">
        <SectionHeading kicker="His journey" title="From 2010 to today." />
        <div className="mb-14 grid gap-6 text-[17px] leading-relaxed text-char-2 lg:grid-cols-2">
          <Reveal>
            <p className="text-char">{about.journey}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>{about.commitment}</p>
            <SourceNote href={about.source} className="mt-4 inline-block" />
          </Reveal>
        </div>
        <Timeline />
      </Scene>

      <Scene id="mission">
        <SectionHeading kicker="Vision · Mission · Values" title="What he stands for." />
        <div className="grid gap-px border border-char/10 bg-char/10 lg:grid-cols-2">
          <Reveal className="bg-paper-2 p-8 sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Vision</p>
            <p className="mt-4 font-display text-3xl font-medium leading-snug text-char">{statements.vision}</p>
          </Reveal>
          <Reveal delay={0.1} className="bg-paper-2 p-8 sm:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Mission</p>
            <p className="mt-4 font-display text-3xl font-medium leading-snug text-char">{statements.mission}</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statements.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="border-t-2 border-orange pt-5">
              <p className="font-display text-sm italic text-char-3">0{i + 1}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-char">{v.title}</h3>
              <p className="mt-2 text-[15px] text-char-2">{v.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-[12px] text-char-3">
          Official wording from the{' '}
          <a href={statements.source} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-orange-ink">
            i5 Housing &amp; Properties MD profile
          </a>
          .
        </p>
      </Scene>

      <Scene tone="deep" id="team">
        <SectionHeading kicker="The team" title="Leading i5 Builders with him." />
        <div className="grid gap-6 md:grid-cols-3">
          {buildersLeaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.08} className="hairline flex flex-col bg-paper p-8">
              <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full border border-orange/40 font-display text-xl italic text-orange-ink">
                {l.name.replace(/^(Mr|Ms)\.\s*/, '').charAt(0)}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-char">{l.name}</h3>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-ink">{l.role}</p>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-char-2">{l.text}</p>
              <SourceNote href={l.source} className="mt-5" />
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {leadershipPhotos.map((p, i) => (
            <button key={p.src} type="button" data-cursor="view" onClick={() => openGallery(leadershipPhotos, i)} className="group aspect-[4/3] overflow-hidden bg-paper-3" aria-label={`Open photo: ${p.alt}`}>
              <Img src={p.src} alt={p.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </Scene>

      <ClosingCTA kicker={site.tagline} title="See what he has built.">
        <Button to="/companies" variant="primary">
          His companies
        </Button>
        <Button to="/projects" variant="ghost">
          Projects
        </Button>
      </ClosingCTA>
    </>
  );
}
