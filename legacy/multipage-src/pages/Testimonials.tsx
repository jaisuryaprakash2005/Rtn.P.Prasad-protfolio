import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials, testimonialVideos } from '../data/testimonials';
import { SOURCES } from '../data/company';
import { useSeo } from '../hooks/useSeo';
import { EASE, SectionHeading, SourceNote } from '../components/fx';
import { PageHero, Scene, VideoCard } from '../components/Blocks';

export default function Testimonials() {
  useSeo({
    title: 'Testimonials | What Our Customers Say',
    description: 'Testimonials from i5 Housing & Properties and i5 Builders customers, plus customer videos from the official i5 YouTube channel.',
    path: '/testimonials',
  });
  const [tab, setTab] = useState<'housing' | 'builders'>('housing');
  const list = testimonials.filter((t) => t.division === tab);

  return (
    <>
      <PageHero kicker="Testimonials" title="Stories from our customers." intro="Every testimonial on this page is published on an official i5 website or the official i5 YouTube channel." />

      <Scene>
        <div className="mb-12 flex flex-wrap gap-2" role="tablist" aria-label="Company">
          {(
            [
              ['housing', 'i5 Housing & Properties'],
              ['builders', 'i5 Builders'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`relative rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition ${tab === id ? 'text-char' : 'text-char-2 hover:text-char'}`}
            >
              {tab === id && <motion.span layoutId="testi-tab" className="absolute inset-0 rounded-full bg-orange" />}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {list.map((t, i) => (
            <motion.figure
              key={`${tab}-${t.name}`}
              className="hairline mb-6 break-inside-avoid p-8"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
            >
              <Quote className="h-7 w-7 text-orange-ink" aria-hidden />
              <blockquote className="mt-4 font-display text-[1.45rem] leading-snug text-char">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange-ink">
                <span className="h-px w-8 bg-orange" />
                {t.name}
                {t.place && <span className="font-normal normal-case tracking-normal text-char-2">· {t.place}</span>}
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <SourceNote href={tab === 'housing' ? SOURCES.testimonials : SOURCES.builders} />
      </Scene>

      <Scene tone="deep" id="videos">
        <SectionHeading kicker="Video testimonials" title="Hear it from them." />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialVideos.map((v) => (
            <VideoCard key={v.id} id={v.id} title={v.title} meta="Customer video" />
          ))}
        </div>
        <SourceNote href={SOURCES.testimonials} className="mt-8 inline-block" />
      </Scene>
    </>
  );
}
