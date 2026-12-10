import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryCategories, photos, videoCategories, videos, type GalleryCategory, type VideoCategory } from '../data/media';
import { SOURCES } from '../data/company';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { EASE, Img, SectionHeading, SourceNote } from '../components/fx';
import { PageHero, Scene, VideoCard } from '../components/Blocks';

function Tabs<T extends string>({ items, value, onChange, id }: { items: readonly (T | 'All')[]; value: T | 'All'; onChange: (v: T | 'All') => void; id: string }) {
  return (
    <div className="mb-10 flex flex-wrap gap-2" role="tablist">
      {items.map((c) => (
        <button
          key={c}
          type="button"
          role="tab"
          aria-selected={value === c}
          onClick={() => onChange(c)}
          className={`relative rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition ${value === c ? 'text-char' : 'text-char-2 hover:text-char'}`}
        >
          {value === c && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-orange" transition={{ duration: 0.4, ease: EASE }} />}
          <span className="relative">{c}</span>
        </button>
      ))}
    </div>
  );
}

export default function Media() {
  useSeo({
    title: 'Media | Gallery & Videos',
    description: 'Photos from awards, office openings, projects and construction, plus speeches, interviews and event videos from the i5 Group.',
    path: '/media',
  });
  const { openGallery } = useOverlays();
  const [pc, setPc] = useState<GalleryCategory | 'All'>('All');
  const [vc, setVc] = useState<VideoCategory | 'All'>('All');
  const shown = useMemo(() => (pc === 'All' ? photos : photos.filter((p) => p.category === pc)), [pc]);
  const vids = vc === 'All' ? videos : videos.filter((v) => v.category === vc);

  return (
    <>
      <PageHero kicker="Media" title="The gallery." intro="Awards nights, office openings, project sites and construction, alongside speeches, interviews and events from the official channel." />

      <Scene id="photos">
        <SectionHeading kicker={`${shown.length} photos`} title="Photographs." />
        <Tabs items={['All', ...galleryCategories] as const} value={pc} onChange={setPc} id="photo-tab" />
        <motion.div layout className="columns-2 gap-3 md:columns-3 xl:columns-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.button
                key={p.src}
                layout
                type="button"
                data-cursor="view"
                onClick={() => openGallery(shown, i)}
                className="group mb-3 block w-full break-inside-avoid overflow-hidden bg-paper-3"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                aria-label={`Open photo: ${p.alt}`}
              >
                <Img src={p.src} alt={p.alt} className="w-full object-cover transition duration-700 group-hover:scale-105" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <SourceNote href={SOURCES.gallery} className="mt-6 inline-block" />
      </Scene>

      <Scene tone="deep" id="videos">
        <SectionHeading kicker="Video library" title="Watch." />
        <Tabs items={['All', ...videoCategories] as const} value={vc} onChange={setVc} id="media-video-tab" />
        <motion.div layout className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {vids.map((v) => (
              <motion.div key={v.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                <VideoCard id={v.id} title={v.title} meta={v.category} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <SourceNote href={SOURCES.youtube} className="mt-8 inline-block" />
      </Scene>
    </>
  );
}
