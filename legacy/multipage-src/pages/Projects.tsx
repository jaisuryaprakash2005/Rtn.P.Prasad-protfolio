import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { categories, completedArchive, completedPhotos, projects, type ProjectCategory, type ProjectStatus } from '../data/projects';
import { SOURCES } from '../data/company';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { EASE, Img, Reveal, SectionHeading, SourceNote } from '../components/fx';
import { PageHero, ProjectCard, Scene } from '../components/Blocks';

const statuses: { id: ProjectStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
];

function Pill({ active, onClick, children, layoutId }: { active: boolean; onClick: () => void; children: string; layoutId: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`relative rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition ${active ? 'text-char' : 'text-char-2 hover:text-char'}`}
    >
      {active && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-full bg-orange" transition={{ duration: 0.4, ease: EASE }} />}
      <span className="relative">{children}</span>
    </button>
  );
}

export default function Projects() {
  useSeo({
    title: 'Projects | Ongoing, Upcoming & Completed',
    description: 'Explore i5 projects across Chennai and Tamil Nadu: plots, villas, apartments, farm lands and commercial land, filtered by status and category.',
    path: '/projects',
  });
  const [params, setParams] = useSearchParams();
  const status = (params.get('status') as ProjectStatus | null) ?? 'all';
  const category = (params.get('category') as ProjectCategory | null) ?? 'all';
  const { openGallery } = useOverlays();

  const set = (key: 'status' | 'category', value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(
    () => projects.filter((p) => (status === 'all' || p.status === status) && (category === 'all' || p.categories.includes(category as ProjectCategory))),
    [status, category],
  );

  const archivePhotos = completedPhotos.map((src) => ({ src, alt: 'A completed i5 Housing & Properties project' }));

  return (
    <>
      <PageHero
        kicker="Projects"
        title="Every layout, every address."
        intro="Ongoing developments, confirmed upcoming launches and completed projects from i5 Housing & Properties and i5 Global City. Details are as listed on each project’s official page."
      />

      <section className="sticky top-[68px] z-30 border-y border-char/10 bg-paper/90 backdrop-blur-xl md:top-20">
        <div className="gutter flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by status">
            {statuses.map((s) => (
              <Pill key={s.id} active={status === s.id} onClick={() => set('status', s.id)} layoutId="status-pill">
                {s.label}
              </Pill>
            ))}
          </div>
          <span aria-hidden className="hidden h-6 w-px bg-orange/15 md:block" />
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by category">
            {(['all', ...categories] as const).map((c) => (
              <Pill key={c} active={category === c} onClick={() => set('category', c)} layoutId="cat-pill">
                {c === 'all' ? 'All types' : c}
              </Pill>
            ))}
          </div>
          <p className="ml-auto text-[12px] text-char-3" aria-live="polite">
            {list.length} project{list.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      <section className="gutter bg-paper py-14 sm:py-20">
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 8) * 0.04 }}>
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-char-2">No projects match these filters.</p>}
      </section>

      <Scene tone="deep" id="completed-archive">
        <SectionHeading kicker="Completed archive" title="Delivered across Chennai." />
        <Reveal>
          <ul className="grid gap-x-10 border-t border-char/15 sm:grid-cols-2 lg:grid-cols-3">
            {completedArchive.map((c) => (
              <li key={`${c.name}-${c.location}`} className="flex items-baseline justify-between gap-4 border-b border-char/15 py-4">
                <span className="font-display text-xl font-semibold text-char">{c.name}</span>
                {c.location && <span className="text-right text-[12px] text-char-2">{c.location}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-6 text-[13px] text-char-2">
          As listed on the official completed-projects page. <SourceNote href={SOURCES.completed} className="ml-2" />
        </p>
        <div className="rail mt-12 flex gap-3 overflow-x-auto pb-2">
          {archivePhotos.map((p, i) => (
            <button key={p.src} type="button" data-cursor="view" onClick={() => openGallery(archivePhotos, i)} className="group h-44 w-64 shrink-0 overflow-hidden bg-paper-3" aria-label={`Open completed project photo ${i + 1}`}>
              <Img src={p.src} alt={p.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </Scene>
    </>
  );
}
