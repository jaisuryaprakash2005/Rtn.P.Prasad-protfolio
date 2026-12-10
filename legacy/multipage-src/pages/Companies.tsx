import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { divisions, type Division } from '../data/divisions';
import { projects } from '../data/projects';
import { waLink } from '../data/company';
import { useSeo } from '../hooks/useSeo';
import { useOverlays } from '../components/Overlays';
import { Button, EASE, Img, Reveal, RevealText, SourceNote } from '../components/fx';
import { PageHero, ProjectCard } from '../components/Blocks';
import { motion } from 'framer-motion';

/** Each division gets its own visual treatment: white, charcoal and warm paper for the flagship. */
const themes: Record<Division['id'], { section: string; title: string; text: string; kicker: string; card: string; muted: string }> = {
  housing: { section: 'bg-paper', title: 'text-char', text: 'text-char-2', kicker: 'text-orange-ink', card: 'border-char/15', muted: 'text-char-3' },
  builders: { section: 'bg-char', title: 'text-paper-2', text: 'text-paper-4', kicker: 'text-orange-2', card: 'border-paper-5/25', muted: 'text-paper-5' },
  'global-city': { section: 'bg-gradient-to-b from-paper-3 to-paper', title: 'text-char', text: 'text-char-2', kicker: 'text-orange-ink', card: 'border-char/25', muted: 'text-char-3' },
};

function DivisionSection({ d, index }: { d: Division; index: number }) {
  const t = themes[d.id];
  const { openGallery } = useOverlays();
  const light = d.id === 'builders';
  const related = projects.filter((p) => p.division === d.id && p.status !== 'completed').slice(0, 3);
  const allPhotos = [d.image, ...d.gallery];

  return (
    <section id={d.id} className={`relative scroll-mt-20 overflow-hidden py-24 sm:py-32 ${t.section}`}>
      <span aria-hidden className={`pointer-events-none absolute -right-6 top-10 select-none font-display text-[28vw] font-bold italic leading-none ${light ? 'text-paper-2/[0.04]' : 'text-orange-ink/[0.04]'}`}>
        0{index + 1}
      </span>
      <div className="gutter relative">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 inline-flex h-20 items-center bg-paper px-5 py-3">
              <img src={d.logo} alt={`${d.name} logo`} referrerPolicy="no-referrer" className="h-full w-auto object-contain" />
            </div>
            <p className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] ${t.kicker}`}>{d.tagline}</p>
            <RevealText as="h2" text={d.name} className={`font-display text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-[0.95] ${t.title}`} />
            <Reveal>
              <p className={`mt-6 max-w-2xl text-[17px] leading-relaxed ${t.text}`}>{d.summary}</p>
            </Reveal>
            <ul className="mt-7 flex flex-wrap gap-2">
              {d.facts.map((f) => (
                <li key={f} className={`border px-3.5 py-1.5 text-[12px] font-medium ${t.card} ${t.title}`}>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <button type="button" data-cursor="view" onClick={() => openGallery(allPhotos, 0)} className="group relative block aspect-[4/3] w-full overflow-hidden bg-paper-3" aria-label={`Open photos of ${d.name}`}>
              <Img src={d.image.src} alt={d.image.alt} className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
              <span aria-hidden className="absolute inset-3 border border-paper/30" />
            </button>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {d.gallery.slice(0, 3).map((g, i) => (
                <button key={g.src} type="button" data-cursor="view" onClick={() => openGallery(allPhotos, i + 1)} className="group aspect-square overflow-hidden bg-paper-3" aria-label={`Open photo: ${g.alt}`}>
                  <Img src={g.src} alt={g.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className={`mt-20 grid gap-px border ${t.card} ${light ? 'bg-paper-5/20' : 'bg-orange/10'} sm:grid-cols-2 lg:grid-cols-3`}>
          {d.services.map((s, i) => (
            <motion.div
              key={s.title}
              className={`p-7 ${light ? 'bg-char' : d.id === 'global-city' ? 'bg-paper-2' : 'bg-paper'}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
            >
              <span className={`font-display text-sm italic ${t.muted}`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={`mt-2 font-display text-2xl font-semibold ${t.title}`}>{s.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${t.text}`}>{s.text}</p>
            </motion.div>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        )}

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
          {d.links.map((l, i) => (
            <Button key={l.href} href={l.href} variant={i === 0 ? (light ? 'dark' : 'primary') : 'ghost'} icon className={light && i > 0 ? '!border-paper-5/40 !text-paper-2' : ''}>
              {l.label}
            </Button>
          ))}
          {d.contact && (
            <div className={`flex flex-wrap gap-x-6 gap-y-2 text-sm ${t.text}`}>
              {d.contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="inline-flex items-center gap-2 hover:underline">
                  <Phone className="h-4 w-4" aria-hidden /> {p.label}
                </a>
              ))}
              <a href={`mailto:${d.contact.email}`} className="inline-flex items-center gap-2 hover:underline">
                <Mail className="h-4 w-4" aria-hidden /> {d.contact.email}
              </a>
              <a href={waLink(`Hello ${d.name}, I would like to know more.`, d.contact.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          )}
        </div>
        <SourceNote href={d.source} className={`mt-8 inline-block ${light ? '!text-paper-5' : ''}`} />
      </div>
    </section>
  );
}

export default function Companies() {
  useSeo({
    title: 'His Companies | i5 Housing & Properties, i5 Builders, i5 Global City',
    description: 'Three companies, one group: i5 Housing & Properties (plots, villas, apartments, farmland), i5 Builders (construction and interiors) and the flagship i5 Global City in Maduranthakam.',
    path: '/companies',
  });
  return (
    <>
      <PageHero kicker="His companies" title="One group. Three companies." intro="From the first plot to the finished home: land, construction and a flagship plotted development, each run as its own company under i5 Groups.">
        <nav aria-label="Companies" className="mt-9 flex flex-wrap gap-3">
          {divisions.map((d) => (
            <Link key={d.id} to={`/companies#${d.id}`} className="rounded-full border border-char/30 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-char transition hover:border-orange hover:bg-orange/10">
              {d.name}
            </Link>
          ))}
        </nav>
      </PageHero>
      {divisions.map((d, i) => (
        <DivisionSection key={d.id} d={d} index={i} />
      ))}
    </>
  );
}
