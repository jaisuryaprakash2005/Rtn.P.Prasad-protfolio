import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, MapPin } from 'lucide-react';
import { projectBySlug, projects } from '../data/projects';
import { waLink } from '../data/company';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { Button, Img, Reveal, SectionHeading } from '../components/fx';
import { PageHero, ProjectCard, Scene, StatusBadge } from '../components/Blocks';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const p = projectBySlug(slug);
  const { openGallery } = useOverlays();

  useSeo({
    title: p ? `${p.name}, ${p.location}` : 'Project not found',
    description: p?.overview ?? 'i5 project details.',
    path: `/projects/${slug}`,
    image: p?.image,
  });

  if (!p) return <NotFound />;

  const photos = [p.image, ...(p.gallery ?? [])].filter(Boolean).map((src, i) => ({ src: src!, alt: `${p.name}, photo ${i + 1}` }));
  const more = projects.filter((x) => x.slug !== p.slug && x.status === p.status).slice(0, 3);
  const mapSrc = p.map ? `https://maps.google.com/maps?q=${p.map.lat},${p.map.lng}&z=14&output=embed` : null;

  return (
    <>
      <PageHero kicker={`${p.categories.join(' · ')} · ${p.status}`} title={p.name} intro={p.overview} image={p.image ? { src: p.image, alt: `${p.name}, ${p.location}` } : undefined}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <StatusBadge status={p.status} />
          <span className="flex items-center gap-2 text-sm text-char-2">
            <MapPin className="h-4 w-4 text-orange-ink" aria-hidden /> {p.location}
          </span>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={waLink(`Hello i5 team, I am interested in ${p.name} (${p.location}). Please share details and site-visit slots.`)} variant="primary">
            Enquire on WhatsApp
          </Button>
          {p.brochure && (
            <Button href={p.brochure} variant="ghost">
              <Download className="h-4 w-4" aria-hidden /> Brochure
            </Button>
          )}
        </div>
      </PageHero>

      <Scene>
        <Link to="/projects" className="mb-12 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange-ink hover:text-char">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
        </Link>
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            {p.logo && (
              <div className="mb-10 inline-flex h-24 items-center bg-paper px-5 py-3">
                <img src={p.logo} alt={`${p.name} logo`} referrerPolicy="no-referrer" className="h-full w-auto object-contain" />
              </div>
            )}
            {p.highlights && p.highlights.length > 0 && (
              <Reveal>
                <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Project highlights</h2>
                <dl className="border-t border-char/15">
                  {p.highlights.map((h) => (
                    <div key={h.label} className="grid grid-cols-[140px_1fr] gap-4 border-b border-char/15 py-4 sm:grid-cols-[180px_1fr]">
                      <dt className="text-[12px] uppercase tracking-[0.16em] text-char-3">{h.label}</dt>
                      <dd className="font-display text-xl text-char">{h.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
            {p.amenities && p.amenities.length > 0 && (
              <Reveal delay={0.1} className="mt-12">
                <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Amenities</h2>
                <ul className="flex flex-wrap gap-2">
                  {p.amenities.map((a) => (
                    <li key={a} className="border border-char/20 px-3.5 py-2 text-[13px] text-char">
                      {a}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {p.officialUrl && (
              <a href={p.officialUrl} target="_blank" rel="noreferrer" className="mt-12 inline-flex items-center gap-2 text-[13px] text-char-2 underline-offset-4 hover:text-orange-ink hover:underline">
                <ExternalLink className="h-4 w-4" aria-hidden /> Official project page: prices, approvals and availability
              </a>
            )}
          </div>

          <div className="space-y-4">
            {photos.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {photos.map((ph, i) => (
                  <button
                    key={ph.src}
                    type="button"
                    data-cursor="view"
                    onClick={() => openGallery(photos, i)}
                    className={`group overflow-hidden bg-paper-3 ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}
                    aria-label={`Open ${ph.alt}`}
                  >
                    <Img src={ph.src} alt={ph.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </button>
                ))}
              </div>
            )}
            {mapSrc && (
              <div className="aspect-[16/10] overflow-hidden border border-char/15 bg-paper-3">
                <iframe title={`Map: ${p.map!.label}`} src={mapSrc} className="h-full w-full grayscale-[0.4] sepia-[0.25]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            )}
          </div>
        </div>
        <p className="mt-14 max-w-3xl text-[12px] leading-relaxed text-char-3">
          Information on this page is taken from the official i5 Housing &amp; Properties project page. Prices are not shown here because they change; please confirm prices, approvals and availability with the i5 team before booking.
        </p>
      </Scene>

      {more.length > 0 && (
        <Scene tone="deep">
          <SectionHeading kicker="More projects" title="You may also like." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x, i) => (
              <ProjectCard key={x.slug} project={x} index={i} />
            ))}
          </div>
        </Scene>
      )}
    </>
  );
}
