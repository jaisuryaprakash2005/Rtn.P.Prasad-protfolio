import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { awards } from '../data/awards';
import { ytThumb } from '../data/media';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { Button, EASE, Img, RevealText, SourceNote, Tilt } from '../components/fx';
import { ClosingCTA, PageHero } from '../components/Blocks';

export default function Awards() {
  useSeo({
    title: 'Awards & Recognition',
    description: 'Times of India Trailblazers Tamil Nadu 2026, Trendsetters 2022 & 2024, Best Farmland Promoters 2022, Emerging Icon 2019, Times Business Awards 2026 and more.',
    path: '/awards',
  });
  const { openGallery, openVideo } = useOverlays();

  return (
    <>
      <PageHero kicker="Awards & recognition" title="Recognition, earned over the years." intro="Honours from The Times of India and other industry platforms, each linked to its official source." />

      <section className="bg-paper pb-24">
        {awards.map((a, i) => {
          const flip = i % 2 === 1;
          const cover = a.photos[0]?.src ?? (a.video ? ytThumb(a.video, 'sd') : undefined);
          return (
            <article key={a.id} className="gutter border-t border-char/10 py-16 sm:py-24">
              <div className={`grid items-center gap-12 overflow-x-clip lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <motion.div initial={{ opacity: 0, x: flip ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, ease: EASE }}>
                  <Tilt max={4} className="group">
                    <button
                      type="button"
                      data-cursor={a.photos.length ? 'view' : 'play'}
                      onClick={() => (a.photos.length ? openGallery(a.photos, 0) : a.video && openVideo({ id: a.video, title: `${a.title} ${a.year}` }))}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-paper-3"
                      aria-label={a.photos.length ? `Open ${a.photos.length} photos of ${a.title}` : `Play video: ${a.title}`}
                    >
                      {cover && <Img src={cover} fallback={a.video ? ytThumb(a.video, 'hq') : undefined} alt={a.photos[0]?.alt ?? ''} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/50 to-transparent" />
                      <span aria-hidden className="absolute inset-3 border border-char/25" />
                      {!a.photos.length && a.video && (
                        <span aria-hidden className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange text-char">
                          <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                        </span>
                      )}
                      {a.photos.length > 1 && <span className="absolute bottom-5 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-char">{a.photos.length} photos</span>}
                    </button>
                  </Tilt>
                </motion.div>
                <div>
                  <motion.p className="gold-text font-display text-[clamp(4rem,9vw,7.5rem)] font-semibold leading-none" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}>
                    {a.year}
                  </motion.p>
                  <RevealText as="h2" text={a.title} className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-tight text-char" />
                  <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-orange-ink">
                    {a.organisation} · {a.recipient}
                  </p>
                  <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-char-2">{a.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    {a.video && a.photos.length > 0 && (
                      <button type="button" onClick={() => openVideo({ id: a.video!, title: a.title })} className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange-ink hover:text-char">
                        <Play className="h-4 w-4" fill="currentColor" aria-hidden /> Watch
                      </button>
                    )}
                    <SourceNote href={a.source} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <ClosingCTA kicker="Built on trust" title="Find a project that feels like home.">
        <Button to="/projects" variant="primary">
          Explore projects
        </Button>
        <Button to="/contact" variant="ghost">
          Talk to us
        </Button>
      </ClosingCTA>
    </>
  );
}
