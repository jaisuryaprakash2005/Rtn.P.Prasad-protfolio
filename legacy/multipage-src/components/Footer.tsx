import { Link } from 'react-router-dom';
import { contact, site, socials, waLink } from '../data/company';
import { divisions } from '../data/divisions';
import { nav } from '../data/nav';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="relative bg-paper-2 pb-[max(2rem,env(safe-area-inset-bottom))] pt-20">
      <div aria-hidden className="hand-stripe absolute inset-x-0 top-0 h-1" />
      <div className="gutter grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Brand />
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-char-2">{site.role}</p>
          <p className="mt-5 max-w-sm font-display text-2xl italic text-orange-ink">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-char-2">{site.description}</p>
        </div>

        <div>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-char-3">Explore</h2>
          <ul className="space-y-2.5 text-sm">
            {[...nav.slice(1), { to: '/testimonials', label: 'Testimonials' }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-char-2 transition hover:text-orange-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-char-3">His companies</h2>
          <ul className="space-y-2.5 text-sm">
            {divisions.map((d) => (
              <li key={d.id}>
                <Link to={`/companies#${d.id}`} className="text-char-2 transition hover:text-orange-ink">
                  {d.name}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <a href="https://www.i5housing.com/" target="_blank" rel="noreferrer" className="text-char-2 transition hover:text-orange-ink">
                i5housing.com ↗
              </a>
            </li>
            <li>
              <a href="https://i5builders.in/" target="_blank" rel="noreferrer" className="text-char-2 transition hover:text-orange-ink">
                i5builders.in ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-char-3">Corporate office</h2>
          <address className="not-italic text-sm leading-relaxed text-char-2">
            {contact.offices[0].lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <div className="mt-4 space-y-1.5 text-sm">
            {contact.phones.map((p) => (
              <a key={p.href} href={p.href} className="block text-char transition hover:text-orange-ink">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${contact.email}`} className="block text-char transition hover:text-orange-ink">
              {contact.email}
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="block text-char transition hover:text-orange-ink">
              WhatsApp {contact.whatsapp.label}
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-char/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-char-2 transition hover:border-orange hover:text-orange-ink"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gutter mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-char/10 pt-6 text-[11px] leading-relaxed text-char-3">
        <p>
          © {new Date().getFullYear()} {site.legalName}. Approvals, plot sizes and availability are as listed on each project’s official page. Please verify before booking.
        </p>
        <p>Content sourced from i5housing.com, i5builders.in and the official i5 YouTube channel.</p>
      </div>
    </footer>
  );
}
